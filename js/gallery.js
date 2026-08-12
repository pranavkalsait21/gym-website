/* gallery.js - Interactive Filterable Media Gallery & Lightbox Overlay */

document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  // 1. Gallery Filtering System
  if (filterBtns.length > 0 && galleryItems.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Toggle active button styling
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        galleryItems.forEach(item => {
          // Add transition effect
          item.style.opacity = '0';
          item.style.transform = 'scale(0.85)';
          
          setTimeout(() => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
              item.style.display = 'block';
              setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
              }, 50);
            } else {
              item.style.display = 'none';
            }
          }, 300);
        });
      });
    });
  }

  // 2. Custom Lightbox Overlay Logic
  const lightbox = document.getElementById('lightbox-overlay');
  const lightboxImg = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  
  let currentItemsArray = [];
  let currentActiveIndex = 0;
  
  if (lightbox && galleryItems.length > 0) {
    // Open Lightbox
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        // Get all visible gallery items for pagination
        currentItemsArray = Array.from(galleryItems).filter(el => {
          return window.getComputedStyle(el).display !== 'none';
        });
        
        currentActiveIndex = currentItemsArray.indexOf(item);
        openLightboxAt(currentActiveIndex);
      });
    });
    
    function openLightboxAt(index) {
      if (index < 0 || index >= currentItemsArray.length) return;
      
      const activeItem = currentItemsArray[index];
      const img = activeItem.querySelector('img');
      const title = activeItem.querySelector('.gallery-hover-title')?.textContent || '';
      const tag = activeItem.querySelector('.gallery-hover-tag')?.textContent || '';
      
      if (img && lightboxImg) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || 'Spartans Fitness Image';
      }
      
      if (lightboxCaption) {
        lightboxCaption.textContent = tag ? `${tag} — ${title}` : title;
      }
      
      lightbox.classList.add('active');
      document.body.classList.add('no-scroll');
    }
    
    // Pagination Controls
    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        currentActiveIndex = (currentActiveIndex - 1 + currentItemsArray.length) % currentItemsArray.length;
        openLightboxAt(currentActiveIndex);
      });
    }
    
    if (lightboxNext) {
      lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        currentActiveIndex = (currentActiveIndex + 1) % currentItemsArray.length;
        openLightboxAt(currentActiveIndex);
      });
    }
    
    // Close Lightbox Actions
    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.classList.remove('no-scroll');
    };
    
    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }
    
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
    
    // Keyboard Accessibility (Esc, Left, Right)
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        currentActiveIndex = (currentActiveIndex - 1 + currentItemsArray.length) % currentItemsArray.length;
        openLightboxAt(currentActiveIndex);
      } else if (e.key === 'ArrowRight') {
        currentActiveIndex = (currentActiveIndex + 1) % currentItemsArray.length;
        openLightboxAt(currentActiveIndex);
      }
    });
  }
});
