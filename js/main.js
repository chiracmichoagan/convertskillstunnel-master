/**
 * CONVERTSKILLS - Script principal
 * Gestion de la navigation, animations et interactions
 */

document.addEventListener('DOMContentLoaded', function() {

  /**
   * Gestion du scroll pour les animations
   */
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observer les sections pour animations
  document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
  });

  /**
   * Smooth scroll pour les liens d'ancrage
   */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  /**
   * Gestion des boutons CTA avec effet de chargement
   */
  document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
      // Animation de clic
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
    });
  });

  /**
   * Gestion du formulaire de capture (page 1)
   */
  if (document.querySelector('#captureForm')) {
    FormValidator.init('#captureForm', (form) => {
      handleFormSubmit(form, 'qualification.html');
    });
  }

  /**
   * Gestion du formulaire de qualification (page 2)
   */
  if (document.querySelector('#qualificationForm')) {
    FormValidator.init('#qualificationForm', (form) => {
      handleFormSubmit(form, 'reservation.html');
    });
  }

  /**
   * Gestion du formulaire de réservation (page 3)
   */
  if (document.querySelector('#reservationForm')) {
    // Calendly sera intégré ici
    console.log('Calendrier de réservation prêt');
  }

  /**
   * Gérer la soumission de formulaire
   * @param {HTMLFormElement} form - Le formulaire soumis
   * @param {string} nextPage - URL de la page suivante
   */
  function handleFormSubmit(form, nextPage) {
    const button = form.querySelector('button[type="submit"]');
    const originalText = button.textContent;

    // Désactiver le bouton et afficher un loader
    button.disabled = true;
    button.textContent = 'Envoi en cours...';

    // Récupérer les données du formulaire
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Stocker les données dans sessionStorage
    const existingData = JSON.parse(sessionStorage.getItem('convertskills_data') || '{}');
    sessionStorage.setItem('convertskills_data', JSON.stringify({
      ...existingData,
      ...data,
      timestamp: new Date().toISOString()
    }));

    // Simuler un appel API (à remplacer par votre vraie intégration)
    setTimeout(() => {
      // Rediriger vers la page suivante
      window.location.href = nextPage;
    }, 1000);
  }

  /**
   * Afficher les données stockées sur la page de confirmation
   */
  if (window.location.pathname.includes('confirmation.html')) {
    const storedData = JSON.parse(sessionStorage.getItem('convertskills_data') || '{}');

    // Personnaliser le message de confirmation
    const nameElement = document.querySelector('[data-user-name]');
    if (nameElement && storedData.prenom) {
      nameElement.textContent = storedData.prenom;
    }

    const emailElement = document.querySelector('[data-user-email]');
    if (emailElement && storedData.email) {
      emailElement.textContent = storedData.email;
    }
  }

  /**
   * Gestion du mini-diagnostic sur la page de confirmation
   */
  if (document.querySelector('#diagnosticForm')) {
    const diagnosticForm = document.querySelector('#diagnosticForm');
    diagnosticForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(diagnosticForm);
      const data = Object.fromEntries(formData.entries());

      // Stocker les réponses du diagnostic
      const existingData = JSON.parse(sessionStorage.getItem('convertskills_data') || '{}');
      sessionStorage.setItem('convertskills_data', JSON.stringify({
        ...existingData,
        diagnostic: data,
        diagnosticTimestamp: new Date().toISOString()
      }));

      // Afficher un message de confirmation
      const alert = document.createElement('div');
      alert.className = 'alert alert--success';
      alert.textContent = 'Merci ! Vos réponses ont été enregistrées et nous aideront à personnaliser votre audit.';

      diagnosticForm.insertAdjacentElement('afterend', alert);
      diagnosticForm.style.display = 'none';
    });
  }

  /**
   * Tracking des événements (à intégrer avec votre solution analytics)
   */
  function trackEvent(category, action, label) {
    // Intégration Google Analytics / Plausible / Matomo
    if (typeof gtag !== 'undefined') {
      gtag('event', action, {
        'event_category': category,
        'event_label': label
      });
    }

    console.log('Event:', category, action, label);
  }

  // Tracker les clics sur les CTA
  document.querySelectorAll('.btn--primary, .btn--accent').forEach(button => {
    button.addEventListener('click', () => {
      trackEvent('CTA', 'click', button.textContent.trim());
    });
  });

  /**
   * Gestion de la barre de progression
   */
  function updateProgress() {
    const currentPage = window.location.pathname.split('/').pop();
    const progressSteps = {
      'index.html': 1,
      '': 1,
      'qualification.html': 2,
      'reservation.html': 3,
      'confirmation.html': 4
    };

    const currentStep = progressSteps[currentPage] || 1;

    document.querySelectorAll('.progress__step').forEach((step, index) => {
      const stepNumber = index + 1;

      if (stepNumber < currentStep) {
        step.classList.add('progress__step--completed');
        step.classList.remove('progress__step--active');
      } else if (stepNumber === currentStep) {
        step.classList.add('progress__step--active');
        step.classList.remove('progress__step--completed');
      } else {
        step.classList.remove('progress__step--active', 'progress__step--completed');
      }
    });
  }

  // Mettre à jour la progression au chargement
  if (document.querySelector('.progress')) {
    updateProgress();
  }

  /**
   * Protection contre le spam (honeypot)
   */
  document.querySelectorAll('form').forEach(form => {
    // Ajouter un champ honeypot invisible
    const honeypot = document.createElement('input');
    honeypot.type = 'text';
    honeypot.name = 'website';
    honeypot.style.display = 'none';
    honeypot.tabIndex = -1;
    honeypot.autocomplete = 'off';
    form.appendChild(honeypot);

    // Vérifier le honeypot à la soumission
    form.addEventListener('submit', (e) => {
      if (honeypot.value !== '') {
        e.preventDefault();
        console.warn('Spam détecté');
        return false;
      }
    });
  });

  /**
   * Gestion du mode sombre (optionnel)
   */
  const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
  if (prefersDarkScheme.matches) {
    document.body.classList.add('dark-mode');
  }

  /**
   * Lazy loading des images
   */
  if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
      img.src = img.dataset.src;
    });
  } else {
    // Fallback pour les navigateurs plus anciens
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
  }

});

/**
 * Gestion des erreurs globales
 */
window.addEventListener('error', (e) => {
  console.error('Erreur détectée:', e.message);
  // Envoyer à votre service de monitoring
});

/**
 * Performance monitoring
 */
window.addEventListener('load', () => {
  if ('performance' in window) {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log('Temps de chargement:', pageLoadTime + 'ms');
  }
});