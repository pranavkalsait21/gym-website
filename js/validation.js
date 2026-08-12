/* validation.js - Form Validations, Modals & Toast System */

// Global toast alert functions exposed to the window
window.showToast = function (message, type = 'success') {
  let container = document.getElementById('toast-container');
  
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  
  const toast = document.createElement('div');
  toast.className = `toast toast-enter ${type === 'error' ? 'toast-error' : ''}`;
  
  // Icon/Prefix
  const icon = type === 'error' ? '⚠️' : '✓';
  
  toast.innerHTML = `
    <div style="display: flex; align-items: center; gap: 10px;">
      <span style="font-weight: 800; color: ${type === 'error' ? '#FF5A5F' : 'var(--accent)'};">${icon}</span>
      <span class="toast-message">${message}</span>
    </div>
    <span class="toast-close">&times;</span>
  `;
  
  container.appendChild(toast);
  
  // Close handler
  const closeBtn = toast.querySelector('.toast-close');
  const dismissToast = () => {
    toast.classList.remove('toast-enter');
    toast.classList.add('toast-exit');
    setTimeout(() => {
      toast.remove();
    }, 400);
  };
  
  closeBtn.addEventListener('click', dismissToast);
  
  // Auto dismiss after 4 seconds
  setTimeout(dismissToast, 4000);
};

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // Modal Controller
  // ==========================================
  const modalTriggers = document.querySelectorAll('[data-open-modal]');
  const modals = document.querySelectorAll('.modal');
  
  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = trigger.getAttribute('data-open-modal');
      const targetModal = document.getElementById(modalId);
      
      if (targetModal) {
        // Clear previous input states/errors on open
        const form = targetModal.querySelector('form');
        if (form) {
          form.reset();
          clearErrors(form);
        }
        
        targetModal.classList.add('active');
        document.body.classList.add('no-scroll');
      }
    });
  });
  
  modals.forEach(modal => {
    const closeBtn = modal.querySelector('.modal-close');
    
    const closeModal = () => {
      modal.classList.remove('active');
      document.body.classList.remove('no-scroll');
    };
    
    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }
    
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  });

  // ==========================================
  // Form Validations Rules
  // ==========================================
  
  // Validation helpers
  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };
  
  const isValidPhone = (phone) => {
    // Validates standard 10+ digits, allowing optional + country prefix and symbols
    return /^\+?[0-9\s\-()]{10,20}$/.test(phone);
  };
  
  const showError = (input, message) => {
    input.classList.add('error');
    const group = input.closest('.form-group');
    if (group) {
      let errorSpan = group.querySelector('.error-message');
      if (!errorSpan) {
        errorSpan = document.createElement('span');
        errorSpan.className = 'error-message';
        group.appendChild(errorSpan);
      }
      errorSpan.textContent = message;
      errorSpan.style.display = 'block';
    }
  };
  
  const clearError = (input) => {
    input.classList.remove('error');
    const group = input.closest('.form-group');
    if (group) {
      const errorSpan = group.querySelector('.error-message');
      if (errorSpan) {
        errorSpan.style.display = 'none';
      }
    }
  };
  
  const clearErrors = (form) => {
    const inputs = form.querySelectorAll('.form-control');
    inputs.forEach(input => clearError(input));
  };
  
  // Form submissions
  const formsToValidate = [
    {
      id: 'membership-form',
      successMessage: 'Welcome to Spartans Fitness! Your membership application was submitted. We will email/call you shortly.',
      validation: (form) => {
        let valid = true;
        const name = form.querySelector('[name="name"]');
        const email = form.querySelector('[name="email"]');
        const phone = form.querySelector('[name="phone"]');
        const program = form.querySelector('[name="program"]');
        
        if (name && (!name.value.trim() || name.value.trim().length < 2)) {
          showError(name, 'Please enter your full name (minimum 2 characters).');
          valid = false;
        } else if (name) {
          clearError(name);
        }
        
        if (email && !isValidEmail(email.value.trim())) {
          showError(email, 'Please enter a valid email address.');
          valid = false;
        } else if (email) {
          clearError(email);
        }
        
        if (phone && !isValidPhone(phone.value.trim())) {
          showError(phone, 'Please enter a valid phone number (minimum 10 digits).');
          valid = false;
        } else if (phone) {
          clearError(phone);
        }
        
        if (program && !program.value) {
          showError(program, 'Please select a training program.');
          valid = false;
        } else if (program) {
          clearError(program);
        }
        
        return valid;
      }
    },
    {
      id: 'contact-form',
      successMessage: 'Message Sent! Thank you for contacting Spartans Fitness. We will respond within 24 hours.',
      validation: (form) => {
        let valid = true;
        const name = form.querySelector('[name="name"]');
        const email = form.querySelector('[name="email"]');
        const subject = form.querySelector('[name="subject"]');
        const message = form.querySelector('[name="message"]');
        
        if (name && (!name.value.trim() || name.value.trim().length < 2)) {
          showError(name, 'Please enter your name.');
          valid = false;
        } else if (name) {
          clearError(name);
        }
        
        if (email && !isValidEmail(email.value.trim())) {
          showError(email, 'Please enter a valid email address.');
          valid = false;
        } else if (email) {
          clearError(email);
        }
        
        if (subject && !subject.value.trim()) {
          showError(subject, 'Please enter a subject.');
          valid = false;
        } else if (subject) {
          clearError(subject);
        }
        
        if (message && (!message.value.trim() || message.value.trim().length < 10)) {
          showError(message, 'Please write a message of at least 10 characters.');
          valid = false;
        } else if (message) {
          clearError(message);
        }
        
        return valid;
      }
    },
    {
      id: 'trial-form',
      successMessage: 'Pass Claimed! Your free trial pass is registered. Check your email inbox for your entry voucher!',
      validation: (form) => {
        let valid = true;
        const name = form.querySelector('[name="name"]');
        const email = form.querySelector('[name="email"]');
        const phone = form.querySelector('[name="phone"]');
        
        if (name && (!name.value.trim() || name.value.trim().length < 2)) {
          showError(name, 'Name is required.');
          valid = false;
        } else if (name) {
          clearError(name);
        }
        
        if (email && !isValidEmail(email.value.trim())) {
          showError(email, 'Please enter a valid email.');
          valid = false;
        } else if (email) {
          clearError(email);
        }
        
        if (phone && !isValidPhone(phone.value.trim())) {
          showError(phone, 'Please enter a valid phone number.');
          valid = false;
        } else if (phone) {
          clearError(phone);
        }
        
        return valid;
      }
    },
    {
      id: 'newsletter-form',
      successMessage: 'Subscribed! You are now subscribed to the Spartans Fitness newsletter.',
      validation: (form) => {
        let valid = true;
        const email = form.querySelector('[name="email"]');
        
        if (email && !isValidEmail(email.value.trim())) {
          showError(email, 'Valid email required.');
          valid = false;
        } else if (email) {
          clearError(email);
        }
        
        return valid;
      }
    }
  ];

  formsToValidate.forEach(config => {
    const form = document.getElementById(config.id);
    if (form) {
      // Live validation on blur
      const inputs = form.querySelectorAll('.form-control');
      inputs.forEach(input => {
        input.addEventListener('blur', () => {
          config.validation(form);
        });
        input.addEventListener('input', () => {
          clearError(input);
        });
      });
      
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const isValid = config.validation(form);
        
        if (isValid) {
          showToast(config.successMessage, 'success');
          form.reset();
          clearErrors(form);
          
          // Close parent modal if form is in a modal
          const modal = form.closest('.modal');
          if (modal) {
            setTimeout(() => {
              modal.classList.remove('active');
              document.body.classList.remove('no-scroll');
            }, 1000);
          }
        } else {
          showToast('Please correct the highlighted fields in the form.', 'error');
          // Focus first error element
          const firstError = form.querySelector('.form-control.error');
          if (firstError) {
            firstError.focus();
          }
        }
      });
    }
  });
});
