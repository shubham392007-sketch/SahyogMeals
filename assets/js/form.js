/* ===== FORM HANDLER ===== */
class FormHandler {
  constructor(formId) {
    this.form = document.getElementById(formId);
    if (!this.form) return;

    this.formId = formId;
    this.successMessage = null;
    this.init();
  }

  init() {
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    
    // Clear errors on input
    this.form.querySelectorAll('input, textarea, select').forEach(field => {
      field.addEventListener('input', () => this.clearError(field));
    });
  }

  handleSubmit(e) {
    e.preventDefault();
    
    if (this.validate()) {
      this.submit();
    }
  }

  validate() {
    let isValid = true;
    const formData = new FormData(this.form);

    // Reset all errors
    this.form.querySelectorAll('.form-error').forEach(el => el.remove());

    // Check required fields
    this.form.querySelectorAll('[required]').forEach(field => {
      const value = formData.get(field.name);
      
      if (!value || value.trim() === '') {
        this.showError(field, 'This field is required');
        isValid = false;
      }
    });

    // Email validation
    const emailFields = this.form.querySelectorAll('[type="email"]');
    emailFields.forEach(field => {
      const value = field.value.trim();
      if (value && !this.isValidEmail(value)) {
        this.showError(field, 'Please enter a valid email address');
        isValid = false;
      }
    });

    // Phone validation (if exists)
    const phoneFields = this.form.querySelectorAll('[type="tel"]');
    phoneFields.forEach(field => {
      const value = field.value.trim();
      if (value && !this.isValidPhone(value)) {
        this.showError(field, 'Please enter a valid phone number');
        isValid = false;
      }
    });

    // Message min length
    const textareas = this.form.querySelectorAll('textarea');
    textareas.forEach(field => {
      const value = field.value.trim();
      if (value && value.length < 10) {
        this.showError(field, 'Message must be at least 10 characters long');
        isValid = false;
      }
    });

    return isValid;
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  isValidPhone(phone) {
    const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  }

  showError(field, message) {
    const errorEl = document.createElement('div');
    errorEl.className = 'form-error';
    errorEl.textContent = message;
    field.parentElement.appendChild(errorEl);
    field.classList.add('input-error');
    field.style.borderColor = '#dc2626';
  }

  clearError(field) {
    const errorEl = field.parentElement.querySelector('.form-error');
    if (errorEl) {
      errorEl.remove();
    }
    field.classList.remove('input-error');
    field.style.borderColor = '';
  }

  submit() {
    const button = this.form.querySelector('button[type="submit"]');
    const buttonText = button.textContent;

    // Show loading state
    button.disabled = true;
    button.innerHTML = '<span class="spinner" style="display: inline-block; margin-right: 8px;"></span>Sending...';

    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
      this.showSuccess();
      button.disabled = false;
      button.textContent = buttonText;
      this.form.reset();
    }, 1000);
  }

  showSuccess() {
    const successDiv = document.createElement('div');
    successDiv.className = 'form-success fade-in';
    successDiv.innerHTML = `
      <strong>✓ Success!</strong> 
      <p>${this.getSuccessMessage()}</p>
    `;

    this.form.insertBefore(successDiv, this.form.firstChild);

    // Auto-remove success message after 5 seconds
    setTimeout(() => {
      successDiv.style.transition = 'opacity 0.3s ease';
      successDiv.style.opacity = '0';
      setTimeout(() => successDiv.remove(), 300);
    }, 5000);

    // Scroll to message
    successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  getSuccessMessage() {
    switch (this.formId) {
      case 'restaurant-form':
        return 'Thank you for registering as a restaurant partner! Our team will contact you shortly with next steps.';
      case 'ngo-form':
        return 'Thank you for applying as an NGO partner! We will verify your organization and get back to you soon.';
      case 'contact-form':
        return 'Thank you for your message! We will get back to you within 24 hours.';
      default:
        return 'Form submitted successfully!';
    }
  }
}

/* ===== INITIALIZE ALL FORMS ===== */
document.addEventListener('DOMContentLoaded', () => {
  const formIds = ['restaurant-form', 'ngo-form', 'contact-form'];
  formIds.forEach(id => {
    new FormHandler(id);
  });
});

/* ===== EXPORT FOR USE ===== */
window.FormHandler = FormHandler;
