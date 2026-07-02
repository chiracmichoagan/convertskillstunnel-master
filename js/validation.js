/**
 * CONVERTSKILLS - Validation de formulaires
 * Validation côté client pour tous les formulaires du tunnel
 */

const FormValidator = {
  /**
   * Expressions régulières pour validation
   */
  patterns: {
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    phone: /^(\+33|0)[1-9](\d{2}){4}$/,
    name: /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/,
    company: /^[a-zA-Z0-9À-ÿ\s&.,'()-]{2,100}$/
  },

  /**
   * Messages d'erreur personnalisés
   */
  messages: {
    required: 'Ce champ est obligatoire',
    email: 'Veuillez entrer une adresse email valide',
    phone: 'Veuillez entrer un numéro de téléphone valide',
    name: 'Veuillez entrer un nom valide (2-50 caractères)',
    company: 'Veuillez entrer un nom de société valide',
    minLength: (min) => `Minimum ${min} caractères requis`,
    maxLength: (max) => `Maximum ${max} caractères autorisés`
  },

  /**
   * Valider un champ individuel
   * @param {HTMLElement} field - Le champ à valider
   * @returns {boolean} - True si valide, false sinon
   */
  validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    const fieldType = field.getAttribute('data-validation');
    const required = field.hasAttribute('required');
    const minLength = field.getAttribute('minlength');
    const maxLength = field.getAttribute('maxlength');

    // Réinitialiser l'état d'erreur
    this.clearError(field);

    // Vérifier si requis et vide
    if (required && !value) {
      this.showError(field, this.messages.required);
      return false;
    }

    // Si vide et non requis, valide
    if (!value) {
      return true;
    }

    // Vérifier la longueur minimale
    if (minLength && value.length < parseInt(minLength)) {
      this.showError(field, this.messages.minLength(minLength));
      return false;
    }

    // Vérifier la longueur maximale
    if (maxLength && value.length > parseInt(maxLength)) {
      this.showError(field, this.messages.maxLength(maxLength));
      return false;
    }

    // Validation spécifique selon le type
    if (fieldType && this.patterns[fieldType]) {
      if (!this.patterns[fieldType].test(value)) {
        this.showError(field, this.messages[fieldType]);
        return false;
      }
    }

    return true;
  },

  /**
   * Valider un formulaire complet
   * @param {HTMLFormElement} form - Le formulaire à valider
   * @returns {boolean} - True si tout est valide, false sinon
   */
  validateForm(form) {
    const fields = form.querySelectorAll('input:not([type="hidden"]), select, textarea');
    let isValid = true;

    fields.forEach(field => {
      if (!this.validateField(field)) {
        isValid = false;
      }
    });

    return isValid;
  },

  /**
   * Afficher un message d'erreur
   * @param {HTMLElement} field - Le champ en erreur
   * @param {string} message - Le message d'erreur
   */
  showError(field, message) {
    const formGroup = field.closest('.form__group');
    if (!formGroup) return;

    // Ajouter la classe d'erreur
    formGroup.classList.add('form__group--error');

    // Afficher le message
    let errorElement = formGroup.querySelector('.form__error');
    if (errorElement) {
      errorElement.textContent = message;
    }

    // Ajouter l'attribut aria pour l'accessibilité
    field.setAttribute('aria-invalid', 'true');
  },

  /**
   * Effacer l'erreur d'un champ
   * @param {HTMLElement} field - Le champ à réinitialiser
   */
  clearError(field) {
    const formGroup = field.closest('.form__group');
    if (!formGroup) return;

    formGroup.classList.remove('form__group--error');
    field.removeAttribute('aria-invalid');
  },

  /**
   * Initialiser la validation en temps réel
   * @param {HTMLFormElement} form - Le formulaire à observer
   */
  initRealTimeValidation(form) {
    const fields = form.querySelectorAll('input:not([type="hidden"]), select, textarea');

    fields.forEach(field => {
      // Validation au blur (perte de focus)
      field.addEventListener('blur', () => {
        this.validateField(field);
      });

      // Effacer l'erreur lors de la saisie
      field.addEventListener('input', () => {
        const formGroup = field.closest('.form__group');
        if (formGroup && formGroup.classList.contains('form__group--error')) {
          this.clearError(field);
        }
      });
    });
  },

  /**
   * Initialiser la validation pour un formulaire
   * @param {string} formSelector - Sélecteur CSS du formulaire
   * @param {Function} onSuccess - Callback en cas de succès
   */
  init(formSelector, onSuccess) {
    const form = document.querySelector(formSelector);
    if (!form) return;

    // Validation en temps réel
    this.initRealTimeValidation(form);

    // Validation à la soumission
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      if (this.validateForm(form)) {
        if (typeof onSuccess === 'function') {
          onSuccess(form);
        }
      } else {
        // Scroller vers la première erreur
        const firstError = form.querySelector('.form__group--error');
        if (firstError) {
          firstError.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
          });
        }
      }
    });
  }
};

// Export pour utilisation
if (typeof module !== 'undefined' && module.exports) {
  module.exports = FormValidator;
}