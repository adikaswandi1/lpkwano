/* ============================================================
   LPK WANO – script.js
   Handles: Scroll animations, Sticky nav, Mobile menu,
            FAQ accordion, Active nav links
============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     1. STICKY NAVBAR — add .scrolled class on scroll
  ---------------------------------------------------------- */
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  /* ----------------------------------------------------------
     2. MOBILE HAMBURGER MENU
  ---------------------------------------------------------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  hamburger.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ----------------------------------------------------------
     3. ACTIVE NAV LINK — highlight current section link
  ---------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const allNavLinks = document.querySelectorAll('.nav-link');

  function updateActiveLink() {
    const scrollPos = window.scrollY + 120;
    sections.forEach(function (section) {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (scrollPos >= top && scrollPos < bottom) {
        allNavLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + section.id) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  /* ----------------------------------------------------------
     4. SCROLL ANIMATIONS — Intersection Observer
  ---------------------------------------------------------- */
  const animatedElements = document.querySelectorAll('[data-animate]');

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = parseInt(el.getAttribute('data-delay') || 0, 10);
          setTimeout(function () {
            el.classList.add('is-visible');
          }, delay);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  animatedElements.forEach(function (el) {
    observer.observe(el);
  });

  /* ----------------------------------------------------------
     5. FAQ ACCORDION
  ---------------------------------------------------------- */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', function () {
      const isOpen = item.classList.contains('open');

      // Close all open FAQ items
      faqItems.forEach(function (other) {
        other.classList.remove('open');
        other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        other.querySelector('.faq-answer').style.maxHeight = null;
      });

      // Toggle clicked item
      if (!isOpen) {
        item.classList.add('open');
        question.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ----------------------------------------------------------
     6. SMOOTH SCROLL — for older browser support as fallback
  ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

  /* ----------------------------------------------------------
     7. HERO CTA PULSE ANIMATION — gentle reminder effect
  ---------------------------------------------------------- */
  const heroCta = document.getElementById('hero-cta');
  if (heroCta) {
    setInterval(function () {
      heroCta.animate(
        [
          { boxShadow: '0 8px 30px rgba(200,16,46,0.25)' },
          { boxShadow: '0 8px 50px rgba(200,16,46,0.55)' },
          { boxShadow: '0 8px 30px rgba(200,16,46,0.25)' },
        ],
        { duration: 1800, iterations: 1 }
      );
    }, 4000);
  }

  /* ----------------------------------------------------------
     8. COUNTER ANIMATION — animate numbers in hero stats
  ---------------------------------------------------------- */
  function animateCounter(el, end, suffix) {
    const duration = 1600;
    const start = 0;
    const stepTime = 20;
    const steps = Math.floor(duration / stepTime);
    const increment = (end - start) / steps;
    let current = start;
    let count = 0;
    const timer = setInterval(function () {
      current += increment;
      count++;
      if (count >= steps || current >= end) {
        el.textContent = end + suffix;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current) + suffix;
      }
    }, stepTime);
  }

  const statsObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const statNumbers = document.querySelectorAll('.stat-number');
          animateCounter(statNumbers[0], 500, '+');
          animateCounter(statNumbers[1], 95, '%');
          animateCounter(statNumbers[2], 8, '+');
          statsObserver.disconnect();
        }
      });
    },
    { threshold: 0.5 }
  );

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);

})();
