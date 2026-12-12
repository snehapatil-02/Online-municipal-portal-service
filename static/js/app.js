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

  // 7. Accessibility Font Resizer
  const btnFontDec = document.getElementById('btnFontDec');
  const btnFontReset = document.getElementById('btnFontReset');
  const btnFontInc = document.getElementById('btnFontInc');
  const resizerBtns = [btnFontDec, btnFontReset, btnFontInc];

  function setFontSize(size) {
    document.body.classList.remove('font-size-sm', 'font-size-lg');
    resizerBtns.forEach(btn => btn && btn.classList.remove('active'));
    if (size === 'sm') {
      document.body.classList.add('font-size-sm');
      if (btnFontDec) btnFontDec.classList.add('active');
    } else if (size === 'lg') {
      document.body.classList.add('font-size-lg');
      if (btnFontInc) btnFontInc.classList.add('active');
    } else {
      if (btnFontReset) btnFontReset.classList.add('active');
    }
    try {
      localStorage.setItem('shirpur_font_size', size);
    } catch (e) {}
  }

  if (btnFontDec) btnFontDec.addEventListener('click', () => setFontSize('sm'));
  if (btnFontReset) btnFontReset.addEventListener('click', () => setFontSize('md'));
  if (btnFontInc) btnFontInc.addEventListener('click', () => setFontSize('lg'));

  try {
    const savedFontSize = localStorage.getItem('shirpur_font_size');
    if (savedFontSize) setFontSize(savedFontSize);
  } catch (e) {}

  // 8. High Contrast Toggle
  const contrastToggle = document.getElementById('contrastToggle');
  function setContrastMode(enabled) {
    if (enabled) {
      document.body.classList.add('theme-high-contrast');
      if (contrastToggle) contrastToggle.classList.add('active');
    } else {
      document.body.classList.remove('theme-high-contrast');
      if (contrastToggle) contrastToggle.classList.remove('active');
    }
    try {
      localStorage.setItem('shirpur_high_contrast', enabled ? '1' : '0');
    } catch (e) {}
  }

  if (contrastToggle) {
    contrastToggle.addEventListener('click', function () {
      const isHigh = document.body.classList.contains('theme-high-contrast');
      setContrastMode(!isHigh);
    });
  }

  try {
    if (localStorage.getItem('shirpur_high_contrast') === '1') {
      setContrastMode(true);
    }
  } catch (e) {}

  // 9. Language Switcher Helper (Integrated with Multilingual Engine in translations.js)
  if (typeof window.setLanguage === 'function') {
    try {
      const savedLang = localStorage.getItem('shirpur_pref_lang') || localStorage.getItem('portal_lang') || 'en';
      window.setLanguage(savedLang);
    } catch (e) {}
  }

  // 10. Accessible Keyboard & Mouse Dropdown Navigation
  const navDropdowns = document.querySelectorAll('.has-dropdown');
  navDropdowns.forEach(dropdown => {
    const toggle = dropdown.querySelector('.dropdown-toggle');
    const menu = dropdown.querySelector('.dropdown-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', function (e) {
      e.preventDefault();
      const isOpen = dropdown.classList.contains('is-open');
      navDropdowns.forEach(other => {
        if (other !== dropdown) {
          other.classList.remove('is-open');
          const ot = other.querySelector('.dropdown-toggle');
          if (ot) ot.setAttribute('aria-expanded', 'false');
        }
      });
      dropdown.classList.toggle('is-open', !isOpen);
      toggle.setAttribute('aria-expanded', (!isOpen).toString());
    });

    toggle.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        dropdown.classList.add('is-open');
        toggle.setAttribute('aria-expanded', 'true');
        const firstLink = menu.querySelector('a');
        if (firstLink) firstLink.focus();
      } else if (e.key === 'Escape') {
        dropdown.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    const links = Array.from(menu.querySelectorAll('a'));
    links.forEach((link, idx) => {
      link.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          const nextLink = links[(idx + 1) % links.length];
          if (nextLink) nextLink.focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          const prevLink = links[(idx - 1 + links.length) % links.length];
          if (prevLink) prevLink.focus();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          dropdown.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
          toggle.focus();
        } else if (e.key === 'Tab' && idx === links.length - 1 && !e.shiftKey) {
          dropdown.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.has-dropdown')) {
      navDropdowns.forEach(dropdown => {
        dropdown.classList.remove('is-open');
        const toggle = dropdown.querySelector('.dropdown-toggle');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      });
    }
  });

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
      setTimeout(() => {
        const isExpanded = navMenu.classList.contains('active');
        menuToggle.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
      }, 10);
    });
  }

  // 11. Live IST (Asia/Kolkata) Date & Time Clock in Top Utility Bar
  const istClockEl = document.getElementById('liveIstClock');
  if (istClockEl) {
    const updateIstClock = function () {
      try {
        const now = new Date();
        const docLang = document.documentElement.getAttribute('lang');
        const lang = docLang === 'hi' ? 'hi-IN' : (docLang === 'mr' ? 'mr-IN' : 'en-IN');
        const formatted = new Intl.DateTimeFormat(lang, {
          timeZone: 'Asia/Kolkata',
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        }).format(now);
        istClockEl.textContent = formatted + ' IST';
      } catch (e) {
        istClockEl.textContent = new Date().toLocaleTimeString() + ' IST';
      }
    };
    updateIstClock();
    setInterval(updateIstClock, 1000);
    window.addEventListener('portalLanguageChanged', updateIstClock);
  }

  // 12. Live Shirpur City Weather Widget (Open-Meteo Keyless API)
  const weatherWidget = document.getElementById('shirpurWeatherWidget');
  if (weatherWidget) {
    const tempEl = document.getElementById('shirpurTemp');
    const humidityEl = document.getElementById('shirpurHumidity');
    const windEl = document.getElementById('shirpurWind');
    const condEl = document.getElementById('shirpurWeatherCondition');
    const iconEl = document.getElementById('shirpurWeatherIcon');
    const sourceEl = document.getElementById('shirpurWeatherSource');

    let latestWeatherCode = null;

    const getWeatherInfo = function (code) {
      if (code === 0) return { icon: '☀️', en: 'Clear Sky', hi: 'साफ आसमान', mr: 'स्वच्छ आकाश' };
      if (code >= 1 && code <= 3) return { icon: '⛅', en: 'Partly Cloudy', hi: 'आंशिक बादल', mr: 'अंशतः ढगाळ' };
      if (code === 45 || code === 48) return { icon: '🌫️', en: 'Fog / Mist', hi: 'कोहरा / धुंध', mr: 'धुके' };
      if (code >= 51 && code <= 67) return { icon: '🌧️', en: 'Light to Moderate Rain', hi: 'हल्की से मध्यम वर्षा', mr: 'हलका ते मध्यम पाऊस' };
      if (code >= 71 && code <= 77) return { icon: '❄️', en: 'Cold / Frosty', hi: 'ठंडा मौसम', mr: 'थंड हवामान' };
      if (code >= 80 && code <= 82) return { icon: '🌦️', en: 'Rain Showers', hi: 'तेज़ बौछारें', mr: 'पावसाच्या सरी' };
      if (code >= 95) return { icon: '⛈️', en: 'Thunderstorm', hi: 'गरज के साथ आंधी', mr: 'मेघगर्जनेसह पाऊस' };
      return { icon: '🌤️', en: 'Clear / Seasonal', hi: 'सामान्य मौसम', mr: 'स्वच्छ / हंगामी हवामान' };
    };

    const renderWeatherCondition = function () {
      if (!condEl) return;
      const docLang = document.documentElement.getAttribute('lang');
      const lang = (docLang === 'hi' || docLang === 'mr') ? docLang : 'en';
      if (latestWeatherCode === null) {
        condEl.textContent = lang === 'hi' ? 'सामान्य मौसम' : (lang === 'mr' ? 'स्वच्छ / हंगामी हवामान' : 'Clear / Seasonal');
        return;
      }
      const info = getWeatherInfo(latestWeatherCode);
      if (iconEl) iconEl.textContent = info.icon;
      condEl.textContent = info[lang] || info.en;
    };

    window.addEventListener('portalLanguageChanged', renderWeatherCondition);

    const weatherUrl =
      'https://api.open-meteo.com/v1/forecast?latitude=21.3489&longitude=74.8806' +
      '&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=Asia%2FKolkata';

    fetch(weatherUrl)
      .then(function (resp) {
        if (!resp.ok) throw new Error('Weather API unavailable');
        return resp.json();
      })
      .then(function (data) {
        if (!data || !data.current) throw new Error('Invalid weather payload');
        const cur = data.current;
        if (tempEl && typeof cur.temperature_2m === 'number') {
          tempEl.textContent = cur.temperature_2m.toFixed(1) + ' °C';
        }
        if (humidityEl && typeof cur.relative_humidity_2m === 'number') {
          humidityEl.textContent = Math.round(cur.relative_humidity_2m) + '%';
        }
        if (windEl && typeof cur.wind_speed_10m === 'number') {
          windEl.textContent = cur.wind_speed_10m.toFixed(1) + ' km/h';
        }
        if (typeof cur.weather_code === 'number') {
          latestWeatherCode = cur.weather_code;
          renderWeatherCondition();
        }
        if (sourceEl) {
          sourceEl.setAttribute('data-i18n', 'weather_live_badge');
        }
      })
      .catch(function () {
        // Clean offline fallback: preserve default seasonal values without showing any error
        renderWeatherCondition();
        if (sourceEl) {
          sourceEl.setAttribute('data-i18n', 'weather_desk_badge');
          const docLang = document.documentElement.getAttribute('lang');
          sourceEl.textContent = docLang === 'hi' ? 'स्थानीय डेटा' : (docLang === 'mr' ? 'स्थानिक माहिती' : 'LOCAL DESK');
        }
      });
  }
});

