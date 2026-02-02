// ===== BACK TO TOP BUTTON =====
const backToTop = document.getElementById('backToTop');

if (backToTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== MOBILE MENU =====
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');
const navCta = document.querySelector('.nav-cta');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
    navCta.classList.toggle('active');
    document.body.classList.toggle('menu-open');
  });

  // Close menu when clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
      navCta.classList.remove('active');
      document.body.classList.remove('menu-open');
    });
  });
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const animateOnScroll = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
      observer.unobserve(entry.target);
    }
  });
};

const scrollObserver = new IntersectionObserver(animateOnScroll, observerOptions);

// Elements to animate
const animatedElements = document.querySelectorAll(
  '.feature-card, .workflow-step, .pricing-card, .compliance-box, ' +
  '.contact-card, .about-stat, .value-card, .team-card, ' +
  '.section-header, .hero-content, .hero-visual'
);

animatedElements.forEach(el => {
  el.classList.add('animate-on-scroll');
  scrollObserver.observe(el);
});

// ===== FORM VALIDATION =====
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  const showError = (input, message) => {
    const formGroup = input.closest('.form-group');
    formGroup.classList.add('error');

    let errorEl = formGroup.querySelector('.error-message');
    if (!errorEl) {
      errorEl = document.createElement('span');
      errorEl.className = 'error-message';
      formGroup.appendChild(errorEl);
    }
    errorEl.textContent = message;
  };

  const clearError = (input) => {
    const formGroup = input.closest('.form-group');
    formGroup.classList.remove('error');
    const errorEl = formGroup.querySelector('.error-message');
    if (errorEl) {
      errorEl.remove();
    }
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateForm = () => {
    let isValid = true;

    const firstname = contactForm.querySelector('#firstname');
    const lastname = contactForm.querySelector('#lastname');
    const email = contactForm.querySelector('#email');
    const subject = contactForm.querySelector('#subject');
    const message = contactForm.querySelector('#message');

    // Clear all errors first
    [firstname, lastname, email, subject, message].forEach(clearError);

    // Validate firstname
    if (!firstname.value.trim()) {
      showError(firstname, 'Le prénom est requis');
      isValid = false;
    }

    // Validate lastname
    if (!lastname.value.trim()) {
      showError(lastname, 'Le nom est requis');
      isValid = false;
    }

    // Validate email
    if (!email.value.trim()) {
      showError(email, 'L\'email est requis');
      isValid = false;
    } else if (!validateEmail(email.value)) {
      showError(email, 'Veuillez entrer un email valide');
      isValid = false;
    }

    // Validate subject
    if (!subject.value) {
      showError(subject, 'Veuillez sélectionner un sujet');
      isValid = false;
    }

    // Validate message
    if (!message.value.trim()) {
      showError(message, 'Le message est requis');
      isValid = false;
    } else if (message.value.trim().length < 10) {
      showError(message, 'Le message doit contenir au moins 10 caractères');
      isValid = false;
    }

    return isValid;
  };

  // Real-time validation on blur
  contactForm.querySelectorAll('input, select, textarea').forEach(input => {
    input.addEventListener('blur', () => {
      if (input.value.trim()) {
        clearError(input);
      }
    });

    input.addEventListener('input', () => {
      if (input.closest('.form-group').classList.contains('error')) {
        clearError(input);
      }
    });
  });

  // Form submission
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (validateForm()) {
      // Show success message
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;

      submitBtn.textContent = 'Message envoyé !';
      submitBtn.classList.add('success');
      submitBtn.disabled = true;

      // In a real app, you would send the form data here
      // For now, we'll just reset after a delay
      setTimeout(() => {
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.classList.remove('success');
        submitBtn.disabled = false;
      }, 3000);
    }
  });
}
