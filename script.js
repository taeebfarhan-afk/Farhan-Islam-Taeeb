document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. Theme Management (Dark / Light Mode)
     ======================================================================== */
  const htmlElement = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('portfolio-theme');

  if (savedTheme === 'light' || savedTheme === 'dark') {
    htmlElement.setAttribute('data-theme', savedTheme);
  }

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('portfolio-theme', nextTheme);
  });

  /* ========================================================================
     2. Mobile Navigation & Header Scroll Effect
     ======================================================================== */
  const header = document.getElementById('header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  const closeMobileMenu = () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('click', (event) => {
    if (
      navMenu.classList.contains('open') &&
      !navMenu.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      closeMobileMenu();
    }
  });

  const handleHeaderScroll = () => {
    if (window.scrollY > 24) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  handleHeaderScroll();
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });

  /* ========================================================================
     3. Active Navigation Link Highlighting on Scroll
     ======================================================================== */
  const sections = document.querySelectorAll('section[id]');

  const highlightActiveNav = () => {
    const scrollPos = window.scrollY + 140;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightActiveNav, { passive: true });

  /* ========================================================================
     4. Scroll Reveal & Skill Progress Bar Animations
     ======================================================================== */
  const revealElements = document.querySelectorAll('.reveal');
  const progressBars = document.querySelectorAll('.progress-fill');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            const bar = entry.target.querySelector('.progress-fill');
            if (bar && bar.dataset.width) {
              bar.style.width = bar.dataset.width;
            }

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('visible'));
    progressBars.forEach((bar) => {
      bar.style.width = bar.dataset.width || '0%';
    });
  }

  /* ========================================================================
     5. Contact Form Frontend Validation
     ======================================================================== */
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const subjectError = document.getElementById('subject-error');
  const messageError = document.getElementById('message-error');
  const formStatus = document.getElementById('form-status');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setFieldError = (input, errorEl, message) => {
    if (message) {
      input.classList.add('invalid');
      errorEl.textContent = message;
      return false;
    }
    input.classList.remove('invalid');
    errorEl.textContent = '';
    return true;
  };

  const validateForm = () => {
    const isNameValid = setFieldError(
      nameInput,
      nameError,
      nameInput.value.trim().length < 2 ? 'Please enter your name (at least 2 characters).' : ''
    );

    const isEmailValid = setFieldError(
      emailInput,
      emailError,
      !emailRegex.test(emailInput.value.trim()) ? 'Please enter a valid email address.' : ''
    );

    const isSubjectValid = setFieldError(
      subjectInput,
      subjectError,
      subjectInput.value.trim().length < 3 ? 'Please enter a brief subject (at least 3 characters).' : ''
    );

    const isMessageValid = setFieldError(
      messageInput,
      messageError,
      messageInput.value.trim().length < 10 ? 'Please write a message of at least 10 characters.' : ''
    );

    return isNameValid && isEmailValid && isSubjectValid && isMessageValid;
  };

  [nameInput, emailInput, subjectInput, messageInput].forEach((field) => {
    field.addEventListener('input', () => {
      if (field.classList.contains('invalid')) {
        validateForm();
      }
    });
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.textContent = '';
    formStatus.className = 'form-status';

    if (!validateForm()) {
      return;
    }

    formStatus.textContent = `Thank you, ${nameInput.value.trim()}! Your message has been validated and prepared.`;
    formStatus.classList.add('success');
    contactForm.reset();
  });

  /* ========================================================================
     6. Dynamic Footer Year
     ======================================================================== */
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});
