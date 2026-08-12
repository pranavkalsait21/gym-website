# Titan Fitness Club - Agency Blueprint Guide

This premium, conversion-focused gym website blueprint is engineered for gym owners, fitness studios, personal trainers, and CrossFit boxes. It can be sold to clients for ₹15,000–₹50,000 depending on personalization tiers.

---

## 1. File Structure Architecture

Your compiled website has the following structured file layout:
- **`index.html`** - Homepage (Hero slider, statistics, spotlight trainers, testimonials, contact).
- **`about.html`** - Philosophy statement, statistics counters, core values grid, and facility details.
- **`programs.html`** - Exercise classes details, custom BMI calculator tool.
- **`membership.html`** - Pricing cards, detailed responsive feature comparison grids.
- **`trainers.html`** - Coaching profiles with specific expertise badges and book assessment triggers.
- **`gallery.html`** - Filterable facility media gallery and pure JS keyboard-accessible lightbox overlay.
- **`schedule.html`** - Timetable schedules categorized by weekdays (Mon - Sat).
- **`faq.html`** - Accordion-style general FAQ blocks, custom questions contact form.
- **`contact.html`** - Physical coordinates, contact cards,validated send-message form, and custom SVG map indicator.
- **`blog.html`** - Muted grid of articles with reading time estimates.
- **`privacy.html` / `terms.html`** - Client compliance policy standards.
- **`404.html`** - Redirect helper for invalid pages.
- **`css/`**
  - `style.css` - CSS Custom Properties, layout resets, component designs, widgets.
  - `responsive.css` - Media query breakpoints (`576px`, `768px`, `992px`, `1200px`, `1400px`).
  - `animations.css` - Custom scroll reveal hooks, zoom triggers, hover lift, button ripples.
- **`js/`**
  - `theme.js` - Switcher hook for dark/light themes and `localStorage` caching.
  - `main.js` - Nav stickiness, mobile menu drawers, intersection scroll animation observer, counters.
  - `bmi.js` - BMI math and gym class recommendation selectors.
  - `gallery.js` - Interactive filtering logic and full lightbox controls (prev/next/esc/close).
  - `validation.js` - Form check interceptors, modal dialogues handlers, custom toast indicators.
- **`images/`**
  - `hero.png` - High-quality generated gym interiors.
  - `trainer_male.png` / `trainer_female.png` - Portraits of coaches Vikram Rathore & Anjali Sharma.
  - `workout.png` - High-energy training snapshots.

---

## 2. Client Customization Checklist

When white-labeling this blueprint for a gym client, follow these modification steps:

### Phase A: Styling & Colors
- Open [style.css](file:///c:/Users/Pranav/Desktop/challenge/css/style.css)
- Locate the `:root` and `.light-theme` selector blocks and adjust the hex variables to match your client's branding guidelines:
  - `--bg-primary` (Deep background layout color)
  - `--bg-secondary` (Card/Container background)
  - `--accent` (Vibrant accent brand color - default neon green `#00FF88`)
- Change the Google Fonts imports in the header of `style.css` if alternate typographic faces are requested.

### Phase B: Branding Elements
- **Logo & Title**: Edit the text inside the `.logo` anchor in the sticky headers of all HTML pages.
- **Favicon Monogram**: Customize the `<div class="logo-icon">T</div>` indicator in navbar and footers to match the client's business name initials.
- **Hero Graphics**: Overwrite the background photo files in `images/` or change the URL paths in `style.css`.

### Phase C: Content & Contacts
- **Trainers & Bios**: Update coaching names, social handles, and headshot assets in [trainers.html](file:///c:/Users/Pranav/Desktop/challenge/trainers.html).
- **Pricing & Tiers**: Modify numeric subscription values and tier details inside the pricing grids on [membership.html](file:///c:/Users/Pranav/Desktop/challenge/membership.html).
- **Business Details**: Update physical coordinates, telephone lines, and email addresses in all footers and on [contact.html](file:///c:/Users/Pranav/Desktop/challenge/contact.html).
- **WhatsApp Direct Line**: Locate the floating `.whatsapp-widget` anchor link in HTML files and replace the default mobile prefix `919876543210` with your client's active WhatsApp Business number.

---

## 3. QA Verification Checklist

Before final handoff to your client, verify the following checklist:

1. **Broken Links**: Run lint testing on all anchors. Verify internal files navigate seamlessly (no dead ends, no empty `#` tags).
2. **Form Checks**: Submit incomplete or blank entries on all forms. Check that input fields highlight red, error indicators show appropriate warnings, and validation alerts block submissions.
3. **Toast Notifications**: Complete valid entries and check that top-right floating green toast banners display success details.
4. **Theme Persistence**: Toggle dark and light modes, reload browser pages, and verify the client state persists in `localStorage` caches.
5. **Interactive Controls**: Run calculations on the BMI widget; verify results correspond to height/weight math. Open the gallery, click filter tabs, open the lightbox, and check keyboard arrow navigations.
6. **Mobile Layouts**: Toggle chrome responsive viewers from 320px width up to 1440px width. Verify that grid blocks stack cleanly, text font-sizes shrink, and mobile hamburger menus click open.
