/* diet.js - Personalized Diet Planner Logic */

document.addEventListener('DOMContentLoaded', () => {
  const dietForm = document.getElementById('diet-form');
  const dietResults = document.getElementById('diet-results-box');
  const dietPlaceholder = document.getElementById('diet-placeholder-box');

  if (dietForm) {
    dietForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const goal = document.getElementById('diet-goal').value;
      const preference = document.getElementById('diet-pref').value;
      const activity = document.getElementById('diet-activity').value;
      const weight = parseFloat(document.getElementById('diet-weight').value);

      if (isNaN(weight) || weight <= 0) {
        showToast('Please enter a valid weight.', 'error');
        return;
      }

      // Calculate BMR estimate (rough Mifflin-St Jeor base)
      const bmr = Math.round(weight * 22);

      // Activity multiplier
      let multiplier = 1.2;
      if (activity === 'mod') multiplier = 1.45;
      if (activity === 'high') multiplier = 1.7;

      const tdee = Math.round(bmr * multiplier);

      // Goal modification
      let targetCalories = tdee;
      let goalText = '';
      let macros = { carbs: 45, protein: 25, fat: 30 }; // default

      if (goal === 'muscle') {
        targetCalories = tdee + 400;
        goalText = 'Muscle Gain / Bulking';
        macros = { carbs: 50, protein: 25, fat: 25 };
      } else if (goal === 'fat') {
        targetCalories = tdee - 500;
        goalText = 'Fat Loss / Cutting';
        macros = { carbs: 35, protein: 40, fat: 25 };
      } else {
        goalText = 'Maintenance & Endurance';
        macros = { carbs: 45, protein: 25, fat: 30 };
      }

      // Macro grams
      const carbGrams = Math.round((targetCalories * (macros.carbs / 100)) / 4);
      const proteinGrams = Math.round((targetCalories * (macros.protein / 100)) / 4);
      const fatGrams = Math.round((targetCalories * (macros.fat / 100)) / 9);

      // Meal database
      const mealDatabase = {
        veg: {
          muscle: {
            breakfast: 'Oats with soy milk, almonds, sliced banana, and a scoop of plant-based protein.',
            lunch: 'Tofu/Paneer bhurji (200g) served with a large bowl of brown rice, black beans, and steamed broccoli.',
            snack: 'High-protein Greek yogurt with mixed berries and 2 tablespoons of pumpkin seeds.',
            dinner: 'Lentil soup (dal) with sweet potato mash, sautéed spinach, and 150g grilled tempeh.'
          },
          fat: {
            breakfast: 'Scrambled tofu with spinach, bell peppers, mushrooms, and a cup of unsweetened green tea.',
            lunch: 'Quinoa and chickpea salad with cucumbers, tomatoes, low-fat paneer (100g), and a splash of olive oil.',
            snack: 'Pea protein shake blended with water, half a cup of strawberries, and 1 tbsp chia seeds.',
            dinner: 'Sautéed cauliflower rice with grilled tempeh, asparagus, and a side of green garden salad.'
          },
          maintain: {
            breakfast: 'Two slices of whole wheat toast topped with mashed avocado, boiled sprouts, and a fruit bowl.',
            lunch: 'Chickpea curry (chole) with a cup of basmati rice, cucumber raita, and mixed vegetables.',
            snack: 'A handful of walnuts, almonds, and dried cranberries.',
            dinner: 'Whole wheat pasta tossed in basil pesto, cherry tomatoes, and 150g of grilled paneer cubes.'
          }
        },
        nonveg: {
          muscle: {
            breakfast: '4 whole scrambled eggs, 2 slices of whole wheat toast with peanut butter, and a large banana.',
            lunch: 'Grilled chicken breast (200g) served with jasmine rice, steamed broccoli, and drizzled olive oil.',
            snack: 'Whey protein shake blended with whole milk, an apple, and 15 raw almonds.',
            dinner: 'Baked salmon fillet (180g) served with sweet potato mash and grilled asparagus.'
          },
          fat: {
            breakfast: '3 egg white omelet with fresh spinach, onions, turkey bacon, and a cup of black coffee.',
            lunch: 'Shredded chicken breast salad (150g) with mixed greens, cucumbers, olives, and a light vinaigrette.',
            snack: '2 hard-boiled eggs or 50g of lean beef jerky with a handful of walnuts.',
            dinner: 'Grilled white fish (cod or tilapia) served with steamed broccoli, zucchini, and cauliflower puree.'
          },
          maintain: {
            breakfast: '2 poached eggs on toasted sourdough bread with sliced avocado and mixed berries on the side.',
            lunch: 'Turkey breast wrap in a whole wheat tortilla with lettuce, tomato, cucumber, and a spread of hummus.',
            snack: 'Low-fat cottage cheese (paneer) or unsweetened Greek yogurt with honey and sliced almonds.',
            dinner: 'Lean sirloin steak or grilled chicken thighs (150g) served with roasted baby potatoes and green beans.'
          }
        },
        vegan: {
          muscle: {
            breakfast: 'Soy milk oatmeal topped with ground hemp seeds, a scoop of vegan protein powder, and peanut butter.',
            lunch: 'Grilled tempeh (200g) with brown rice, black beans, steamed broccoli, and nutritional yeast.',
            snack: 'Roasted edamame (1 cup) with a handful of pumpkin seeds.',
            dinner: 'Lentil spaghetti topped with vegan meatballs (made of pea protein) and low-sodium marinara.'
          },
          fat: {
            breakfast: 'Chia seed pudding made with unsweetened almond milk and a green smoothie (spinach, celery, ginger).',
            lunch: 'Air-fried tofu cubes stir-fried with broccoli, mushrooms, sesame oil, and served over cauliflower rice.',
            snack: 'Vegan pea-protein shake with water, half an avocado, and baby spinach.',
            dinner: 'Seitan steak (150g) served with steamed asparagus, green beans, and a side salad.'
          },
          maintain: {
            breakfast: 'Toasted whole-grain bagel with almond butter, hemp seeds, and a glass of fresh orange juice.',
            lunch: 'Roasted sweet potato, chickpea, and kale Buddha bowl with a lemon-tahini dressing.',
            snack: 'Celery sticks with peanut butter or carrots dipped in spicy garlic hummus.',
            dinner: 'Black bean quinoa burger patty (no bun) with a large side of roasted Brussels sprouts and squash.'
          }
        }
      };

      const selectedPlan = mealDatabase[preference][goal];

      // Trainer recommendation
      let recommendedTrainer = '';
      let trainerId = '';
      if (goal === 'muscle') {
        recommendedTrainer = 'Vikram Rathore (Head Strength Coach) or Rohan Mehta (Powerlifting Specialist)';
        trainerId = 'vikram-rohan';
      } else if (goal === 'fat') {
        recommendedTrainer = 'Anjali Sharma (HI Specialist / HIIT Coach)';
        trainerId = 'anjali';
      } else {
        recommendedTrainer = 'Kavita Rao (Mobility & Yoga Coach)';
        trainerId = 'kavita';
      }

      // Display results
      document.getElementById('diet-res-goal').textContent = goalText;
      document.getElementById('diet-res-calories').textContent = `${targetCalories} kcal / day`;
      
      // Update Macros Progress Bars
      const carbBar = document.getElementById('diet-bar-carbs');
      const protBar = document.getElementById('diet-bar-protein');
      const fatBar = document.getElementById('diet-bar-fat');

      if (carbBar) {
        carbBar.style.width = `${macros.carbs}%`;
        carbBar.textContent = `${macros.carbs}% (${carbGrams}g)`;
      }
      if (protBar) {
        protBar.style.width = `${macros.protein}%`;
        protBar.textContent = `${macros.protein}% (${proteinGrams}g)`;
      }
      if (fatBar) {
        fatBar.style.width = `${macros.fat}%`;
        fatBar.textContent = `${macros.fat}% (${fatGrams}g)`;
      }

      // Meals
      document.getElementById('diet-meal-breakfast').textContent = selectedPlan.breakfast;
      document.getElementById('diet-meal-lunch').textContent = selectedPlan.lunch;
      document.getElementById('diet-meal-snack').textContent = selectedPlan.snack;
      document.getElementById('diet-meal-dinner').textContent = selectedPlan.dinner;

      // Recommended coach text
      document.getElementById('diet-res-trainer').textContent = recommendedTrainer;

      // Swap placeholder and results
      if (dietPlaceholder) dietPlaceholder.style.display = 'none';
      if (dietResults) {
        dietResults.style.display = 'block';
        dietResults.style.animation = 'none';
        setTimeout(() => {
          dietResults.style.animation = 'fadeInUp 0.5s ease-out forwards';
        }, 10);
      }

      showToast('Diet Plan Generated!', 'success');
    });
  }
});
