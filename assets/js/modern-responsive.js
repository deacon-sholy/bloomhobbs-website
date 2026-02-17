// ===================================
// MODERN RESPONSIVE ENHANCEMENTS
// ===================================

(function() {
  'use strict';

  // === DEVICE DETECTION ===
  const isMobile = () => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  };

  const isTablet = () => {
    return /iPad|Android(?!.*Mobile)/i.test(navigator.userAgent);
  };

  const deviceType = () => {
    if (isTablet()) return 'tablet';
    if (isMobile()) return 'mobile';
    return 'desktop';
  };

  // Add device class to body
  document.addEventListener('DOMContentLoaded', function() {
    document.body.classList.add(`device-${deviceType()}`);

    // === SMOOTH SCROLL LINKS ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          // Close mobile menu if open
          const navbarCollapse = document.querySelector('.navbar-collapse');
          if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            const navbarToggler = document.querySelector('.navbar-toggler');
            navbarToggler.click();
          }
        }
      });
    });

    // === SCROLL TO TOP BUTTON ===
    const scrollTopButton = document.querySelector('.scroll-top');
    if (scrollTopButton) {
      window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
          scrollTopButton.style.display = 'flex';
        } else {
          scrollTopButton.style.display = 'none';
        }
      });

      scrollTopButton.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }

    // === NAVBAR ACTIVE STATE ===
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
          link.classList.add('active');
        }
      });
    });

    // === FORM VALIDATION ===
    const form = document.getElementById('contactForm');
    if (form) {
      form.addEventListener('submit', function(e) {
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
          if (!field.value.trim()) {
            isValid = false;
            field.classList.add('is-invalid');
          } else {
            field.classList.remove('is-invalid');
          }
        });

        // Email validation
        const emailField = form.querySelector('input[type="email"]');
        if (emailField && !isValidEmail(emailField.value)) {
          isValid = false;
          emailField.classList.add('is-invalid');
        }

        if (isValid) {
          // Form is valid, the parent HTML will handle the modal
        }
      });
    }

    // === EMAIL VALIDATION ===
    function isValidEmail(email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    }

    // === LAZY LOADING IMAGES ===
    if ('IntersectionObserver' in window) {
      const images = document.querySelectorAll('img[loading="lazy"]');
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            imageObserver.unobserve(img);
          }
        });
      });

      images.forEach(img => imageObserver.observe(img));
    }

    // === RESIZE OBSERVER FOR RESPONSIVE BEHAVIOR ===
    if ('ResizeObserver' in window) {
      const observerElement = document.body;
      const resizeObserver = new ResizeObserver(() => {
        const width = window.innerWidth;
        if (width < 576) {
          document.body.classList.add('mobile-view');
        } else {
          document.body.classList.remove('mobile-view');
        }
      });
      resizeObserver.observe(observerElement);
    }

    // === ACCESSIBILITY IMPROVEMENTS ===
    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
          document.querySelector('.navbar-toggler').click();
        }
      }
    });

    // === TOUCH DEVICE OPTIMIZATIONS ===
    if (isMobile()) {
      // Prevent double-tap zoom on buttons
      const buttons = document.querySelectorAll('button, a.button, [role="button"]');
      buttons.forEach(button => {
        button.addEventListener('touchstart', function() {
          this.style.opacity = '0.9';
        });
        button.addEventListener('touchend', function() {
          this.style.opacity = '1';
        });
      });
    }

    // === VIEWPORT FIX FOR MOBILE ===
    let lastWidth = window.innerWidth;
    window.addEventListener('orientationchange', () => {
      const newWidth = window.innerWidth;
      if (lastWidth !== newWidth) {
        lastWidth = newWidth;
        // Trigger layout recalculation
        document.body.style.height = window.innerHeight + 'px';
        setTimeout(() => {
          document.body.style.height = 'auto';
        }, 100);
      }
    });

    // === PERFORMANCE: DEBOUNCE SCROLL ===
    let scrollTimer;
    window.addEventListener('scroll', () => {
      clearTimeout(scrollTimer);
      document.body.classList.add('scrolling');
      scrollTimer = setTimeout(() => {
        document.body.classList.remove('scrolling');
      }, 150);
    });

    // === PRELOAD IMAGES ===
    const criticalImages = document.querySelectorAll('img:not([loading="lazy"])');
    criticalImages.forEach(img => {
      const newImg = new Image();
      newImg.src = img.src;
    });

    // === POINTER DEVICE CHECK ===
    if (matchMedia('(pointer: coarse)').matches) {
      document.body.classList.add('touch-device');
    } else {
      document.body.classList.add('pointer-device');
    }

    // === DARK MODE SUPPORT ===
    if (matchMedia('(prefers-color-scheme: dark)').matches) {
      document.body.classList.add('dark-mode');
    }

    // === REDUCED MOTION SUPPORT ===
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.body.classList.add('reduce-motion');
      // Disable animations
      document.querySelectorAll('.wow').forEach(el => {
        el.classList.remove('wow', 'fadeInUp', 'fadeIn');
      });
    }

  }); // End DOMContentLoaded

  // === PERFORMANCE MONITORING ===
  if (window.PerformanceObserver) {
    try {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          console.log('Resource loaded:', entry.name, entry.duration + 'ms');
        }
      });
      observer.observe({ entryTypes: ['resource'] });
    } catch (e) {
      // PerformanceObserver not supported
    }
  }

})();
