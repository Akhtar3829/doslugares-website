/**
 * DOS LUGARES — COCINA PERUANA & MEXICANA (BOGOTÁ)
 * Master Client-Side Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileDrawer();
  initScrollReveal();
  initGallery();
  initMenuFilters();
  initReservationForm();
  initContactForm();
  initReviewFilters();
  initCinematicScrollVideo();
});

/* ===================================================================
   1. NAVIGATION & SCROLL
   =================================================================== */
function initNavbar() {
  const header = document.querySelector('.main-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

function initMobileDrawer() {
  const toggleBtn = document.querySelector('.menu-toggle');
  const drawer = document.querySelector('.mobile-nav-drawer');
  if (!toggleBtn || !drawer) return;

  const toggle = () => {
    const isOpen = drawer.classList.contains('open');
    if (isOpen) {
      closeDrawer();
    } else {
      openDrawer();
    }
  };

  const openDrawer = () => {
    drawer.classList.add('open');
    toggleBtn.classList.add('is-active');
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('open');
    toggleBtn.classList.remove('is-active');
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', toggle);

  // Close when clicking any nav link
  drawer.querySelectorAll('.mobile-nav-link, .btn').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });
}

/* ===================================================================
   2. SCROLL REVEAL ANIMATIONS
   =================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-fade-up');
  if (!revealElements.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('visible'));
  }
}

/* ===================================================================
   3. GALLERY & LIGHTBOX
   =================================================================== */
function initGallery() {
  const galleryGrid = document.querySelector('.gallery-grid');
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const lightbox = document.getElementById('lightboxModal');
  if (!galleryGrid) return;

  let galleryItems = Array.from(document.querySelectorAll('.gallery-card'));
  let activeIndex = 0;

  // Filtering
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      galleryItems.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = '';
          setTimeout(() => card.classList.add('visible'), 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  if (!lightbox) return;

  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const lightboxCaption = lightbox.querySelector('.lightbox-caption');
  const btnClose = lightbox.querySelector('.lightbox-btn-close');
  const btnPrev = lightbox.querySelector('.lightbox-arrow.prev');
  const btnNext = lightbox.querySelector('.lightbox-arrow.next');

  function openLightbox(index) {
    // Get only currently visible items
    const visibleCards = galleryItems.filter(c => c.style.display !== 'none');
    if (!visibleCards.length) return;

    activeIndex = (index + visibleCards.length) % visibleCards.length;
    const card = visibleCards[activeIndex];
    const img = card.querySelector('img');
    const title = card.querySelector('.gallery-card-title')?.textContent || '';
    const category = card.querySelector('.gallery-card-category')?.textContent || '';

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || title;
    lightboxCaption.innerHTML = `<strong>${title}</strong> &mdash; <span>${category}</span>`;

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  galleryItems.forEach((card) => {
    card.addEventListener('click', () => {
      const visibleCards = galleryItems.filter(c => c.style.display !== 'none');
      const idx = visibleCards.indexOf(card);
      openLightbox(idx >= 0 ? idx : 0);
    });
  });

  if (btnClose) btnClose.addEventListener('click', closeLightbox);
  if (btnPrev) btnPrev.addEventListener('click', () => openLightbox(activeIndex - 1));
  if (btnNext) btnNext.addEventListener('click', () => openLightbox(activeIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(activeIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(activeIndex + 1);
  });
}

/* ===================================================================
   4. MENU FILTERS & CATEGORY NAVIGATION
   =================================================================== */
function initMenuFilters() {
  const filterBtns = document.querySelectorAll('.menu-filter-btn');
  const sections = document.querySelectorAll('.menu-category-section');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetCat = btn.getAttribute('data-target');

      if (targetCat === 'all') {
        sections.forEach(s => s.style.display = '');
      } else {
        sections.forEach(s => {
          if (s.id === targetCat) {
            s.style.display = '';
            s.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            s.style.display = 'none';
          }
        });
      }
    });
  });
}

/* ===================================================================
   5. RESERVATION FORM & WHATSAPP INTEGRATION
   =================================================================== */
function initReservationForm() {
  const form = document.getElementById('reservationForm');
  const modal = document.getElementById('reservationModal');
  if (!form) return;

  // Set min date to today
  const dateInput = form.querySelector('#resDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    if (!dateInput.value) {
      dateInput.value = today;
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('#resName')?.value || 'Invitado';
    const phone = form.querySelector('#resPhone')?.value || '';
    const date = form.querySelector('#resDate')?.value || '';
    const time = form.querySelector('#resTime')?.value || '';
    const guests = form.querySelector('#resGuests')?.value || '2';
    const area = form.querySelector('#resArea')?.value || 'Salón Principal';
    const occasion = form.querySelector('#resOccasion')?.value || 'Cena';
    const notes = form.querySelector('#resNotes')?.value || 'Ninguna';

    // Format WhatsApp message
    const waText = encodeURIComponent(
      `¡Hola Dos Lugares! Quisiera reservar una mesa:\n\n` +
      `👤 Nombre: ${name}\n` +
      `📅 Fecha: ${date}\n` +
      `⏰ Hora: ${time}\n` +
      `👥 Comensales: ${guests} persona(s)\n` +
      `📍 Zona preferida: ${area}\n` +
      `🥂 Ocasión: ${occasion}\n` +
      `📝 Notas: ${notes}\n\n` +
      `¡Muchas gracias! Quedo atento a la confirmación.`
    );

    const waUrl = `https://wa.me/573180574078?text=${waText}`;

    // Show summary in modal if available
    if (modal) {
      const summaryBox = modal.querySelector('#resModalSummary');
      const waActionBtn = modal.querySelector('#resModalWaBtn');

      if (summaryBox) {
        summaryBox.innerHTML = `
          <p><strong>Nombre:</strong> ${name}</p>
          <p><strong>Fecha & Hora:</strong> ${date} a las ${time}</p>
          <p><strong>Personas:</strong> ${guests}</p>
          <p><strong>Zona:</strong> ${area}</p>
          <p><strong>Ocasión:</strong> ${occasion}</p>
          ${notes && notes !== 'Ninguna' ? `<p><strong>Notas:</strong> ${notes}</p>` : ''}
        `;
      }

      if (waActionBtn) {
        waActionBtn.href = waUrl;
      }

      modal.classList.add('active');

      const closeBtn = modal.querySelector('.modal-close');
      if (closeBtn) {
        closeBtn.onclick = () => modal.classList.remove('active');
      }
      modal.onclick = (event) => {
        if (event.target === modal) modal.classList.remove('active');
      };
    } else {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  });
}

/* ===================================================================
   6. CONTACT FORM
   =================================================================== */
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.querySelector('#contactName')?.value || '';
    const email = contactForm.querySelector('#contactEmail')?.value || '';
    const message = contactForm.querySelector('#contactMessage')?.value || '';

    const text = encodeURIComponent(
      `¡Hola Dos Lugares! Mensaje desde la página web:\n\n` +
      `👤 Nombre: ${name}\n` +
      `📧 Email: ${email}\n` +
      `💬 Mensaje: ${message}`
    );

    window.open(`https://wa.me/573180574078?text=${text}`, '_blank', 'noopener,noreferrer');
  });
}

/* ===================================================================
   7. REVIEW FILTERS
   =================================================================== */
function initReviewFilters() {
  const filterBtns = document.querySelectorAll('.review-filter-btn');
  const reviewCards = document.querySelectorAll('.review-card');
  if (!filterBtns.length || !reviewCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      reviewCards.forEach(card => {
        const cat = card.getAttribute('data-category') || 'all';
        if (filter === 'all' || cat.includes(filter)) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ===================================================================
   8. CINEMATIC SCROLL-CONTROLLED VIDEO PLAYBACK ENGINE
   =================================================================== */
function initCinematicScrollVideo() {
  const track = document.getElementById('cinematic-section');
  const video = document.getElementById('cinemaVideo');
  if (!track || !video) return;

  const timelineFill = document.getElementById('cinemaTimelineFill');
  const timeDisplay = document.getElementById('cinemaTimeDisplay');
  const scrollPrompt = document.getElementById('cinemaScrollPrompt');
  const playToggleBtn = document.getElementById('cinemaPlayToggle');

  const phases = [
    document.getElementById('cinemaPhase1'),
    document.getElementById('cinemaPhase2'),
    document.getElementById('cinemaPhase3'),
    document.getElementById('cinemaPhase4'),
    document.getElementById('cinemaPhase5')
  ];

  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let duration = 10.0;
  let targetProgress = 0;
  let smoothedProgress = 0;
  let isTicking = false;
  let isPlayingAuto = false;

  // Video initial configuration
  video.muted = true;
  video.playsInline = true;
  video.pause();

  function updateVideoDuration() {
    if (video.duration && !isNaN(video.duration) && video.duration > 0) {
      duration = video.duration;
    }
  }

  video.addEventListener('loadedmetadata', () => {
    updateVideoDuration();
    if (video.currentTime === 0) {
      video.currentTime = 0.001;
    }
  });

  video.addEventListener('canplay', () => {
    updateVideoDuration();
  });

  // Calculate scroll progress from container rect
  function calculateProgress() {
    const rect = track.getBoundingClientRect();
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const scrollDistance = -rect.top;
    const scrollRange = track.offsetHeight - viewportHeight;

    if (scrollRange <= 0) return 0;
    const rawProgress = scrollDistance / scrollRange;
    return Math.max(0, Math.min(1, rawProgress));
  }

  // Smooth weight calculator with custom fade intervals
  function getPhaseWeight(p, start, end, fadeIn, fadeOut) {
    if (p < start || p > end) return 0;
    if (p >= start && p < start + fadeIn) {
      return (p - start) / fadeIn;
    }
    if (p > end - fadeOut && p <= end) {
      return (end - p) / fadeOut;
    }
    return 1;
  }

  // Frame rendering and animation updates
  function renderFrame() {
    // Smooth lerp to prevent jitter and scroll jerk
    const delta = targetProgress - smoothedProgress;
    if (Math.abs(delta) > 0.0004) {
      smoothedProgress += delta * 0.22;
    } else {
      smoothedProgress = targetProgress;
    }

    // Synchronize video time
    const targetTime = smoothedProgress * duration;
    if (!video.seeking && Math.abs(video.currentTime - targetTime) > 0.025) {
      video.currentTime = targetTime;
    }

    // Update timeline indicator
    if (timelineFill) {
      timelineFill.style.width = (smoothedProgress * 100) + '%';
    }
    if (timeDisplay) {
      timeDisplay.textContent = targetTime.toFixed(1) + 's / ' + duration.toFixed(1) + 's';
    }

    // Scroll prompt fade out
    if (scrollPrompt) {
      scrollPrompt.style.opacity = smoothedProgress > 0.02 ? '0' : '1';
    }

    // Animate Phase Overlays
    // Phase 1: 0% - 20%
    const w1 = getPhaseWeight(smoothedProgress, 0.00, 0.20, 0.03, 0.035);
    updatePhase(phases[0], w1, false);

    // Phase 2: 20% - 40%
    const w2 = getPhaseWeight(smoothedProgress, 0.20, 0.40, 0.035, 0.035);
    updatePhase(phases[1], w2, false);

    // Phase 3: 40% - 60%
    const w3 = getPhaseWeight(smoothedProgress, 0.40, 0.60, 0.035, 0.035);
    updatePhase(phases[2], w3, false);

    // Phase 4: 60% - 80%
    const w4 = getPhaseWeight(smoothedProgress, 0.60, 0.80, 0.035, 0.035);
    updatePhase(phases[3], w4, false);

    // Phase 5: 80% - 100% (Grand Finale, stays visible)
    const w5 = getPhaseWeight(smoothedProgress, 0.80, 1.00, 0.04, 0.00);
    updatePhase(phases[4], w5, true);

    // Continue loop if still interpolating or auto-playing
    if (Math.abs(targetProgress - smoothedProgress) > 0.0004 || isPlayingAuto) {
      requestAnimationFrame(renderFrame);
    } else {
      isTicking = false;
    }
  }

  function updatePhase(phaseEl, weight, isCenter) {
    if (!phaseEl) return;
    if (weight <= 0.001) {
      phaseEl.classList.remove('is-active');
      phaseEl.style.opacity = '0';
      return;
    }

    phaseEl.classList.add('is-active');
    phaseEl.style.opacity = weight.toString();

    if (isCenter) {
      const card = phaseEl.querySelector('.cinema-center-card');
      if (card) {
        card.style.opacity = weight.toString();
        card.style.transform = isReducedMotion
          ? 'none'
          : `translateY(${(1 - weight) * 22}px) scale(${0.96 + weight * 0.04})`;
      }
    } else {
      const leftEl = phaseEl.querySelector('.cinema-text-left');
      const rightEl = phaseEl.querySelector('.cinema-text-right');
      if (leftEl) {
        leftEl.style.opacity = weight.toString();
        leftEl.style.transform = isReducedMotion ? 'none' : `translateX(${(1 - weight) * -28}px)`;
      }
      if (rightEl) {
        rightEl.style.opacity = weight.toString();
        rightEl.style.transform = isReducedMotion ? 'none' : `translateX(${(1 - weight) * 28}px)`;
      }
    }
  }

  function onScroll() {
    if (isPlayingAuto) return;
    targetProgress = calculateProgress();
    if (!isTicking) {
      isTicking = true;
      requestAnimationFrame(renderFrame);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    updateVideoDuration();
    onScroll();
  }, { passive: true });

  // Optional Play / Pause toggle for accessibility and mobile
  if (playToggleBtn) {
    playToggleBtn.addEventListener('click', () => {
      if (isPlayingAuto) {
        isPlayingAuto = false;
        video.pause();
        playToggleBtn.innerHTML = `
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          <span>Play</span>
        `;
      } else {
        isPlayingAuto = true;
        playToggleBtn.innerHTML = `
          <svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
          <span>Pausa</span>
        `;
        // Scroll into view if above
        const rect = track.getBoundingClientRect();
        if (rect.top > 0) {
          window.scrollTo({ top: track.offsetTop, behavior: 'smooth' });
        }
        autoPlaySequence();
      }
    });
  }

  function autoPlaySequence() {
    if (!isPlayingAuto) return;
    const speed = 0.0012; // smooth advance
    targetProgress += speed;
    if (targetProgress >= 1.0) {
      targetProgress = 1.0;
      isPlayingAuto = false;
      if (playToggleBtn) {
        playToggleBtn.innerHTML = `
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          <span>Play</span>
        `;
      }
    }
    // Sync page scroll position to follow along smoothly
    const scrollRange = track.offsetHeight - (window.innerHeight || document.documentElement.clientHeight);
    if (scrollRange > 0 && targetProgress < 1.0) {
      const desiredScrollY = track.offsetTop + (targetProgress * scrollRange);
      window.scrollTo(0, desiredScrollY);
    }
    if (!isTicking) {
      isTicking = true;
      requestAnimationFrame(renderFrame);
    }
    if (isPlayingAuto) {
      requestAnimationFrame(autoPlaySequence);
    }
  }

  // Initial trigger
  targetProgress = calculateProgress();
  smoothedProgress = targetProgress;
  renderFrame();
}
