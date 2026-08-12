/* theme.js - Light/Dark Theme Toggle Manager */

(function () {
  // Check localStorage and system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  
  // Set default theme class on documentElement
  if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
    document.documentElement.classList.add('light-theme');
  } else {
    document.documentElement.classList.remove('light-theme');
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  const themeToggleButtons = document.querySelectorAll('.theme-toggle-btn');
  
  themeToggleButtons.forEach(btn => {
    // Set appropriate starting icon based on active theme
    updateIcon(btn);
    
    btn.addEventListener('click', () => {
      const isLight = document.documentElement.classList.contains('light-theme');
      
      if (isLight) {
        document.documentElement.classList.remove('light-theme');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.add('light-theme');
        localStorage.setItem('theme', 'light');
      }
      
      // Update icon for all toggle buttons
      themeToggleButtons.forEach(b => updateIcon(b));
    });
  });
  
  function updateIcon(button) {
    const isLight = document.documentElement.classList.contains('light-theme');
    // We will render simple ASCII text/symbols in the button or standard icons if they are embedded
    // Sun and Moon icons: ☀️ (sun) and 🌙 (moon)
    if (isLight) {
      button.innerHTML = '🌙'; // Click to change to dark
      button.setAttribute('aria-label', 'Switch to Dark Mode');
    } else {
      button.innerHTML = '☀️'; // Click to change to light
      button.setAttribute('aria-label', 'Switch to Light Mode');
    }
  }
});
