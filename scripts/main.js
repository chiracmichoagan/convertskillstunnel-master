/**
 * CONVERTSKILLS - Main JavaScript
 * Gestion des formulaires, validation et interactions
 */

// =============================================================================
// Validation du formulaire
// =============================================================================

class FormValidator {
  constructor(formId) {
    this.form = document.getElementById(formId);
    if (!this.form) return;

    this.inputs = this.form.querySelectorAll('[data-validation]');
    this.init();
  }

  init() {
    // Validation en temps réel
    this.inputs.forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          this.validateField(input);
        }
      });
    });

    // Soumission du formulaire
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
  }

  validateField(input) {
    const type = input.dataset.validation;
    const value = input.value.trim();
    let isValid = true;
    let errorMessage = '';

    // Validation selon le type
    switch (type) {
      case 'name':
        isValid = value.length >= 2;
        errorMessage = 'Le prénom doit contenir au moins 2 caractères';
        break;

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        isValid = emailRegex.test(value);
        errorMessage = 'Veuillez entrer une adresse email valide';
        break;

      case 'company':
        isValid = value.length >= 2;
        errorMessage = 'Le nom de la société doit contenir au moins 2 caractères';
        break;

      default:
        isValid = value.length > 0;
        errorMessage = 'Ce champ est requis';
    }

    // Mise à jour de l'UI
    this.updateFieldUI(input, isValid, errorMessage);
    return isValid;
  }

  updateFieldUI(input, isValid, errorMessage) {
    const errorElement = input.parentElement.querySelector('.form__error');

    if (isValid) {
      input.classList.remove('is-invalid');
      input.classList.add('is-valid');
      if (errorElement) {
        errorElement.classList.remove('is-visible');
        errorElement.textContent = '';
      }
    } else {
      input.classList.remove('is-valid');
      input.classList.add('is-invalid');
      if (errorElement) {
        errorElement.classList.add('is-visible');
        errorElement.textContent = errorMessage;
      }
    }
  }

  validateForm() {
    let isFormValid = true;

    this.inputs.forEach(input => {
      const isFieldValid = this.validateField(input);
      if (!isFieldValid) {
        isFormValid = false;
      }
    });

    return isFormValid;
  }

  handleSubmit(e) {
    e.preventDefault();

    if (this.validateForm()) {
      // Récupération des données du formulaire
      const formData = new FormData(this.form);
      const data = Object.fromEntries(formData.entries());

      // Sauvegarde dans localStorage pour utilisation sur les pages suivantes
      localStorage.setItem('convertskills_lead', JSON.stringify(data));

      // Redirection vers la page de qualification
      window.location.href = 'qualification.html';
    } else {
      // Scroll vers le premier champ invalide
      const firstInvalid = this.form.querySelector('.is-invalid');
      if (firstInvalid) {
        firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstInvalid.focus();
      }
    }
  }
}

// =============================================================================
// Smooth Scroll pour les ancres
// =============================================================================

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');

      // Ignore les liens vides
      if (href === '#') return;

      e.preventDefault();

      const target = document.querySelector(href);
      if (target) {
        const offset = 80; // Offset pour le header si présent
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// =============================================================================
// Animation au scroll
// =============================================================================

function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in-up');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observer les cartes et éléments de liste
  const elements = document.querySelectorAll('.card, .feature-list__item, .stats__item');
  elements.forEach(el => observer.observe(el));
}

// =============================================================================
// Gestion du Local Storage pour pré-remplir les formulaires
// =============================================================================

function prefillForm() {
  const savedData = localStorage.getItem('convertskills_lead');
  if (!savedData) return;

  try {
    const data = JSON.parse(savedData);

    Object.keys(data).forEach(key => {
      const field = document.querySelector(`[name="${key}"]`);
      if (field) {
        field.value = data[key];
      }
    });
  } catch (e) {
    console.error('Erreur lors du chargement des données sauvegardées:', e);
  }
}

// =============================================================================
// Analytics et tracking (placeholder)
// =============================================================================

function trackEvent(eventName, eventData = {}) {
  // Placeholder pour intégration future avec Google Analytics, Plausible, etc.
  console.log('Event:', eventName, eventData);

  // Exemple d'intégration GA4:
  // if (typeof gtag !== 'undefined') {
  //   gtag('event', eventName, eventData);
  // }
}

// =============================================================================
// Bouton de scroll to top
// =============================================================================

function initScrollToTop() {
  const scrollBtn = document.createElement('button');
  scrollBtn.innerHTML = '↑';
  scrollBtn.className = 'scroll-to-top';
  scrollBtn.setAttribute('aria-label', 'Retour en haut');
  scrollBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 50px;
    height: 50px;
    background-color: var(--color-primary);
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 24px;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.3s, visibility 0.3s;
    z-index: 1000;
    box-shadow: var(--shadow-lg);
  `;

  document.body.appendChild(scrollBtn);

  // Afficher/masquer selon le scroll
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      scrollBtn.style.opacity = '1';
      scrollBtn.style.visibility = 'visible';
    } else {
      scrollBtn.style.opacity = '0';
      scrollBtn.style.visibility = 'hidden';
    }
  });

  // Click handler
  scrollBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// =============================================================================
// Initialisation au chargement de la page
// =============================================================================

document.addEventListener('DOMContentLoaded', () => {
  // Initialiser la validation du formulaire de capture
  if (document.getElementById('captureForm')) {
    new FormValidator('captureForm');
    trackEvent('page_view', { page: 'landing' });
  }

  // Initialiser la validation du formulaire de qualification
  if (document.getElementById('qualificationForm')) {
    new FormValidator('qualificationForm');
    prefillForm();
    trackEvent('page_view', { page: 'qualification' });
  }

  // Initialiser le smooth scroll
  initSmoothScroll();

  // Initialiser les animations au scroll
  initScrollAnimations();

  // Initialiser le bouton scroll to top
  initScrollToTop();

  // Tracking de l'engagement
  trackFormEngagement();
});

// =============================================================================
// Tracking de l'engagement avec le formulaire
// =============================================================================

function trackFormEngagement() {
  const form = document.querySelector('form');
  if (!form) return;

  let hasInteracted = false;

  form.addEventListener('focusin', () => {
    if (!hasInteracted) {
      trackEvent('form_start');
      hasInteracted = true;
    }
  }, { once: true });
}