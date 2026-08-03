/* ================================================
   ELA'S KITCHEN — JAVASCRIPT
   Features:
   - Navbar scroll effect & mobile menu
   - Testimonial slider with dots
   - Scroll reveal animations
   - Contact form handler
   - Back to top
   - Smooth scroll
================================================ */

'use strict';

// ===== CONFIG =====
const CONFIG = {
  phone: 'tel:08838449028',
  whatsapp: 'https://wa.me/918838449028?text=Hello%20Ela\'s%20Kitchen!%20I\'d%20like%20to%20enquire%20about%20a%20reservation.',
  maps: "https://maps.google.com/?q=Ela's+Kitchen+Senthamangalam+Tamil+Nadu+637409",
};

// ===== DOM HELPERS =====
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ===== NAVBAR =====
(function initNavbar() {
  const navbar = $('#navbar');
  const hamburger = $('#hamburger');
  const navLinks = $('#navLinks');

  // Scroll effect
  function onScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top
    const backTop = $('#backToTop');
    if (backTop) {
      if (window.scrollY > 400) {
        backTop.classList.add('visible');
      } else {
        backTop.classList.remove('visible');
      }
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // initial call

  // Mobile menu toggle
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen.toString());
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }
})();

// ===== BACK TO TOP =====
(function initBackToTop() {
  const btn = $('#backToTop');
  if (!btn) return;
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// ===== TESTIMONIAL SLIDER =====
(function initTestimonialSlider() {
  const track = $('#testimonialTrack');
  const prevBtn = $('#prevBtn');
  const nextBtn = $('#nextBtn');
  const dotsContainer = $('#sliderDots');

  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  let currentIndex = 0;
  let autoplayTimer;

  // Compute visible cards count based on screen size
  function getVisibleCount() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function getTotalPages() {
    return Math.ceil(cards.length / getVisibleCount());
  }

  // Build dots
  function buildDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    const total = getTotalPages();
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('div');
      dot.classList.add('slider-dot');
      dot.setAttribute('aria-label', `Page ${i + 1}`);
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToPage(i));
      dotsContainer.appendChild(dot);
    }
  }

  function updateDots() {
    if (!dotsContainer) return;
    const activePage = Math.floor(currentIndex / getVisibleCount());
    dotsContainer.querySelectorAll('.slider-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === activePage);
    });
  }

  function updateSlider(animate = true) {
    const visibleCount = getVisibleCount();
    const cardWidth = track.parentElement.offsetWidth;
    // Each card occupies (100% / visibleCount) minus gap adjustment
    const gap = 24;
    const totalCardWidth = (cardWidth - (visibleCount - 1) * gap) / visibleCount;
    const offset = currentIndex * (totalCardWidth + gap);

    if (!animate) {
      track.style.transition = 'none';
    } else {
      track.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    }
    track.style.transform = `translateX(-${offset}px)`;

    // Resize cards
    cards.forEach((card) => {
      card.style.minWidth = `${totalCardWidth}px`;
      card.style.maxWidth = `${totalCardWidth}px`;
    });

    updateDots();
  }

  function goToPage(page) {
    const visibleCount = getVisibleCount();
    const maxIndex = Math.max(0, cards.length - visibleCount);
    currentIndex = Math.min(page * visibleCount, maxIndex);
    updateSlider();
    resetAutoplay();
  }

  function next() {
    const visibleCount = getVisibleCount();
    const maxIndex = Math.max(0, cards.length - visibleCount);
    if (currentIndex >= maxIndex) {
      currentIndex = 0;
    } else {
      currentIndex = Math.min(currentIndex + 1, maxIndex);
    }
    updateSlider();
    resetAutoplay();
  }

  function prev() {
    const visibleCount = getVisibleCount();
    const maxIndex = Math.max(0, cards.length - visibleCount);
    if (currentIndex <= 0) {
      currentIndex = maxIndex;
    } else {
      currentIndex = Math.max(currentIndex - 1, 0);
    }
    updateSlider();
    resetAutoplay();
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = setInterval(next, 5000);
  }

  if (prevBtn) prevBtn.addEventListener('click', prev);
  if (nextBtn) nextBtn.addEventListener('click', next);

  // Touch/swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    const dx = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 50) {
      dx > 0 ? next() : prev();
    }
  });

  // Initialize
  buildDots();
  updateSlider(false);
  resetAutoplay();

  // Re-initialize on resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      buildDots();
      currentIndex = 0;
      updateSlider(false);
    }, 200);
  });
})();

// ===== SCROLL REVEAL ANIMATIONS =====
(function initScrollReveal() {
  const revealEls = $$('.feature-card, .menu-card, .menu-cta-card, .about-images, .about-content, .testimonial-card, .gallery-item, .location-info, .location-map, .contact-quick, .contact-form, .events-content, .events-images');

  // Add reveal class dynamically
  revealEls.forEach((el) => el.classList.add('reveal'));

  if (!('IntersectionObserver' in window)) {
    // Fallback: show all
    revealEls.forEach((el) => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  revealEls.forEach((el) => observer.observe(el));
})();

// ===== CONTACT FORM =====
(function initContactForm() {
  const form = $('#contactForm');
  const successMsg = $('#formSuccess');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = $('#name').value.trim();
    const phone = $('#phone').value.trim();
    const enquiryType = $('#enquiry-type')?.value || 'General Enquiry';
    const message = $('#message').value.trim();

    // Simple validation
    const errors = [];
    if (!name) errors.push('#name');
    if (!phone) errors.push('#phone');
    if (!message) errors.push('#message');

    if (errors.length) {
      errors.forEach((sel) => {
        const el = $(sel);
        if (el) {
          el.style.borderColor = '#e74c3c';
          el.focus();
        }
      });
      return;
    }

    // Build WhatsApp message
    const enquiryLabels = {
      reservation: 'Table Reservation',
      party: 'Party Hall Booking',
      catering: 'Catering Services',
      preorder: 'Pre-Order Food',
      other: 'General Enquiry'
    };
    const enquiryLabel = enquiryLabels[enquiryType] || enquiryType;

    const waText = encodeURIComponent(
      `Hello Ela's Kitchen! 🍃\n\n` +
      `*Name:* ${name}\n` +
      `*Phone:* ${phone}\n` +
      `*Enquiry Type:* ${enquiryLabel}\n` +
      `*Message:* ${message}`
    );
    const waUrl = `https://wa.me/918838449028?text=${waText}`;

    // Show feedback
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = '⏳ Opening WhatsApp...';

    if (successMsg) {
      successMsg.classList.add('show');
    }

    setTimeout(() => {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = '📩 Send via WhatsApp';
      setTimeout(() => {
        if (successMsg) successMsg.classList.remove('show');
      }, 4000);
    }, 600);
  });

  // Clear error styling on input
  form.querySelectorAll('input, textarea, select').forEach((el) => {
    el.addEventListener('input', () => {
      el.style.borderColor = '';
    });
    el.addEventListener('change', () => {
      el.style.borderColor = '';
    });
  });
})();

// ===== SMOOTH SCROLL FOR ANCHORS =====
(function initSmoothScroll() {
  $$('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
      const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

// ===== GALLERY LIGHTBOX (Simple) =====
(function initGalleryLightbox() {
  const items = $$('.gallery-item');

  // Create lightbox overlay
  const overlay = document.createElement('div');
  overlay.id = 'galleryLightbox';
  overlay.style.cssText = `
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.92);
    z-index: 9999;
    align-items: center;
    justify-content: center;
    padding: 20px;
    cursor: zoom-out;
    backdrop-filter: blur(8px);
  `;

  const img = document.createElement('img');
  img.style.cssText = `
    max-width: 90vw;
    max-height: 85vh;
    object-fit: contain;
    border-radius: 12px;
    box-shadow: 0 30px 80px rgba(0,0,0,0.5);
    cursor: default;
    animation: fadeIn 0.3s ease;
  `;

  const closeBtn = document.createElement('button');
  closeBtn.innerHTML = '✕';
  closeBtn.setAttribute('aria-label', 'Close lightbox');
  closeBtn.style.cssText = `
    position: absolute;
    top: 20px;
    right: 20px;
    width: 44px;
    height: 44px;
    background: rgba(255,255,255,0.15);
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 1.1rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s;
    font-family: inherit;
  `;

  closeBtn.addEventListener('mouseenter', () => { closeBtn.style.background = 'rgba(255,255,255,0.3)'; });
  closeBtn.addEventListener('mouseleave', () => { closeBtn.style.background = 'rgba(255,255,255,0.15)'; });

  overlay.appendChild(img);
  overlay.appendChild(closeBtn);
  document.body.appendChild(overlay);

  function closeLightbox() {
    overlay.style.display = 'none';
    document.body.style.overflow = '';
  }

  function openLightbox(src, alt) {
    img.src = src;
    img.alt = alt || 'Gallery image';
    overlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  items.forEach((item) => {
    item.style.cursor = 'zoom-in';
    item.addEventListener('click', () => {
      const src = item.querySelector('img')?.src;
      const alt = item.querySelector('img')?.alt;
      if (src) openLightbox(src, alt);
    });
  });

  overlay.addEventListener('click', (e) => {
    if (e.target !== img) closeLightbox();
  });

  closeBtn.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
})();

// ===== ACTIVE NAV LINK HIGHLIGHT on SCROLL =====
(function initActiveNavLink() {
  const sections = $$('section[id]');
  const navLinksList = $$('.nav-link');

  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinksList.forEach((link) => {
            const isActive = link.getAttribute('href') === `#${id}`;
            link.style.color = isActive ? 'var(--accent)' : '';
          });
        }
      });
    },
    {
      rootMargin: '-30% 0px -60% 0px',
    }
  );

  sections.forEach((sec) => observer.observe(sec));
})();

// ===== FLOATING BUTTONS HIDE ON FOOTER =====
(function initFloatingBtns() {
  const floatBtns = $('#floatingBtns');
  const footer = $('#footer');
  if (!floatBtns || !footer) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        floatBtns.style.opacity = entry.isIntersecting ? '0' : '1';
        floatBtns.style.pointerEvents = entry.isIntersecting ? 'none' : 'all';
      });
    },
    { threshold: 0.1 }
  );

  observer.observe(footer);
})();

// ===== PERFORMANCE: Lazy Loading Polyfill =====
(function initLazyLoad() {
  if ('loading' in HTMLImageElement.prototype) return;
  const lazyImgs = $$('img[loading="lazy"]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        io.unobserve(img);
      }
    });
  });
  lazyImgs.forEach((img) => io.observe(img));
})();

// ===== CONSOLE BRANDING =====
console.log('%c🍃 Ela\'s Kitchen — A Family Restaurant', 'color: #1F3D2B; font-size: 18px; font-weight: bold;');
console.log('%c"Where Families Gather & Flavors Come Alive" | Senthamangalam, Tamil Nadu', 'color: #E6A817; font-size: 12px;');
