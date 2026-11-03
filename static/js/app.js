/**
 * Shirpur-Varwade Municipal Council: Frontend Application Script
 */

document.addEventListener('DOMContentLoaded', function () {
  // 1. Mobile Menu Toggler
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
      navMenu.classList.toggle('active');
    });
  }

  // 2. Alert Dismissal
  const alertCloses = document.querySelectorAll('.alert-close');
  alertCloses.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const alert = btn.closest('.alert');
      if (alert) {
        alert.style.opacity = '0';
        alert.style.transition = 'opacity 0.25s ease';
        setTimeout(() => alert.remove(), 250);
      }
    });
  });

  // 3. FAQ Accordion Toggle
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(function (q) {
    q.addEventListener('click', function () {
      const item = q.closest('.faq-item');
      if (item) {
        item.classList.toggle('active');
      }
    });
  });

  // 4. Modal Helpers
  window.openModal = function (modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeModal = function (modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  };

  // Close modal when clicking outside dialog
  const modals = document.querySelectorAll('.modal-overlay');
  modals.forEach(function (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });
  });

  // 5. Department filter dynamic staff dropdown in Admin Assignment
  const deptSelect = document.getElementById('assignDeptSelect');
  const staffSelect = document.getElementById('assignStaffSelect');
  if (deptSelect && staffSelect) {
    deptSelect.addEventListener('change', function () {
      const selectedDept = deptSelect.value;
      const options = staffSelect.querySelectorAll('option[data-dept]');
      let visibleCount = 0;
      options.forEach(opt => {
        if (!selectedDept || opt.getAttribute('data-dept') === selectedDept) {
          opt.style.display = '';
          visibleCount++;
        } else {
          opt.style.display = 'none';
        }
      });
      staffSelect.value = "";
    });
  }

  // 6. Hero Carousel Controller
  let currentHeroSlide = 0;
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroDots = document.querySelectorAll('.hero-dot');
  const heroBgLayers = document.querySelectorAll('.hero-bg-layer');

  window.setHeroSlide = function (index) {
    if (!heroSlides.length) return;
    if (index >= heroSlides.length) index = 0;
    if (index < 0) index = heroSlides.length - 1;
    currentHeroSlide = index;

    heroSlides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentHeroSlide);
    });

    heroDots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentHeroSlide);
    });

    if (heroBgLayers.length) {
      heroBgLayers.forEach((layer, i) => {
        layer.classList.toggle('active', i === currentHeroSlide);
      });
    }
  };

  window.slideHero = function (direction) {
    setHeroSlide(currentHeroSlide + direction);
  };

  // Auto-rotate hero slides every 6.5 seconds
  if (heroSlides.length > 1) {
    setInterval(function () {
      setHeroSlide(currentHeroSlide + 1);
    }, 6500);
  }
});
