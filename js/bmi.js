/* bmi.js - BMI Calculator Component Logic & Training Recommendations */

document.addEventListener('DOMContentLoaded', () => {
  const bmiForm = document.getElementById('bmi-form');
  const bmiWeightInput = document.getElementById('bmi-weight');
  const bmiHeightInput = document.getElementById('bmi-height');
  const bmiResultVal = document.getElementById('bmi-result-value');
  const bmiStatusVal = document.getElementById('bmi-result-status');
  const bmiAdviceVal = document.getElementById('bmi-result-advice');
  const bmiResultContainer = document.getElementById('bmi-results-box');

  if (bmiForm) {
    bmiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const weight = parseFloat(bmiWeightInput.value);
      const heightCm = parseFloat(bmiHeightInput.value);
      
      if (isNaN(weight) || weight <= 0 || isNaN(heightCm) || heightCm <= 0) {
        showToast('Please enter valid positive numbers for height and weight.', 'error');
        return;
      }
      
      // Calculate BMI: Weight (kg) / Height (m)^2
      const heightM = heightCm / 100;
      const bmi = (weight / (heightM * heightM)).toFixed(1);
      
      let status = '';
      let advice = '';
      let colorClass = '';
      
      if (bmi < 18.5) {
        status = 'Underweight';
        advice = 'Focus on caloric surplus and progressive overload muscle gaining programs. We highly recommend our **Strength & Muscle Gain** or **Personal Coaching** programs.';
        colorClass = '#3498db'; // blue
      } else if (bmi >= 18.5 && bmi < 25) {
        status = 'Normal Weight';
        advice = 'Excellent shape! Maintain your physical capacity with high-performance workouts. We recommend trying **CrossFit Training** or **Powerlifting** for advanced conditioning.';
        colorClass = '#00FF88'; // green
      } else if (bmi >= 25 && bmi < 30) {
        status = 'Overweight';
        advice = 'Focus on aerobic endurance, cardio workouts, and metabolic scaling. We recommend starting with **Cardio Blast** or **MMA Training** to trim body fat.';
        colorClass = '#f39c12'; // orange
      } else {
        status = 'Obese';
        advice = 'A structured physical regimen and energy balance tracking will yield quick gains. We recommend starting with **Nutrition & Diet Coaching** combined with low-impact cardiovascular training.';
        colorClass = '#e74c3c'; // red
      }
      
      // Update UI elements
      if (bmiResultVal) {
        bmiResultVal.textContent = bmi;
        bmiResultVal.style.color = colorClass;
      }
      
      if (bmiStatusVal) {
        bmiStatusVal.textContent = status;
        bmiStatusVal.style.color = colorClass;
      }
      
      if (bmiAdviceVal) {
        // Format bold text
        bmiAdviceVal.innerHTML = advice.replace(/\*\*(.*?)\*\*/g, '<strong style="color: var(--accent)">$1</strong>');
      }
      
      if (bmiResultContainer) {
        bmiResultContainer.style.display = 'flex';
        // Add animated pulse/fade entrance
        bmiResultContainer.style.animation = 'none';
        setTimeout(() => {
          bmiResultContainer.style.animation = 'fadeInUp 0.5s ease-out forwards';
        }, 10);
      }
      
      showToast('BMI Calculation Complete!', 'success');
    });
  }
});
