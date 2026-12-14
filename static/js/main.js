(function () {
  'use strict';

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Sticky header shadow + active nav scrollspy + mobile drawer
  const header = document.getElementById('pgp-header');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('pgp-mobile-drawer');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  const navLinks = Array.from(document.querySelectorAll('.pgp-nav-link'));
  const mobileNavLinks = Array.from(document.querySelectorAll('.mobile-nav-link'));
  const sectionIds = ['top', 'about', 'services', 'products', 'gallery'];

  function updateHeaderAndScrollspy() {
    if (header) {
      if (window.scrollY > 20) {
        header.classList.add(
          'bg-white/95',
          'backdrop-blur-md',
          'shadow-[0_8px_28px_-10px_rgba(22,21,20,0.16)]',
          'border-b',
          'border-pgp-border'
        );
        header.classList.remove('bg-white', 'shadow-[0_6px_24px_-8px_rgba(0,0,0,0.25)]');
      } else {
        header.classList.remove(
          'bg-white/95',
          'backdrop-blur-md',
          'shadow-[0_8px_28px_-10px_rgba(22,21,20,0.16)]',
          'border-b',
          'border-pgp-border'
        );
        header.classList.add('bg-white', 'shadow-[0_6px_24px_-8px_rgba(0,0,0,0.25)]');
      }
    }

    const forcedPage = document.body && document.body.dataset ? document.body.dataset.activePage : '';
    let currentId = forcedPage || 'top';
    if (!forcedPage) {
      let bestTop = -Infinity;
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const top = el.getBoundingClientRect().top;
        if (top <= 160 && top > bestTop) {
          bestTop = top;
          currentId = id;
        }
      });
    }

    navLinks.forEach((link) => {
      const isCurrent = link.getAttribute('data-section') === currentId;
      if (isCurrent) {
        link.setAttribute('aria-current', 'page');
        link.classList.add('text-pgp-orange', 'font-medium');
      } else {
        link.removeAttribute('aria-current');
        link.classList.remove('text-pgp-orange', 'font-medium');
      }
    });

    mobileNavLinks.forEach((link) => {
      const isCurrent = link.getAttribute('data-section') === currentId;
      if (isCurrent) {
        link.classList.add('bg-[#9C2327]/10', 'text-pgp-orange', 'font-semibold');
        link.classList.remove('text-pgp-ink', 'hover:bg-pgp-soft');
      } else {
        link.classList.remove('bg-[#9C2327]/10', 'text-pgp-orange', 'font-semibold');
        link.classList.add('text-pgp-ink', 'hover:bg-pgp-soft');
      }
    });
  }

  window.addEventListener('scroll', updateHeaderAndScrollspy, { passive: true });
  updateHeaderAndScrollspy();

  function setMobileDrawerOpen(open) {
    if (!mobileDrawer || !mobileToggle) return;
    mobileDrawer.classList.toggle('hidden', !open);
    mobileToggle.setAttribute('aria-expanded', String(open));
    if (menuIconOpen) menuIconOpen.classList.toggle('hidden', open);
    if (menuIconClose) menuIconClose.classList.toggle('hidden', !open);
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      const isHidden = mobileDrawer && mobileDrawer.classList.contains('hidden');
      setMobileDrawerOpen(Boolean(isHidden));
    });
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileDrawerOpen(false));
  });

  // 2. Hero Video Playback Control
  const heroVideo = document.getElementById('hero-video');
  const heroFallbackImg = document.getElementById('hero-fallback-img');
  const heroVideoToggle = document.getElementById('hero-video-toggle');
  const heroPauseIcon = document.getElementById('hero-pause-icon');
  const heroPlayIcon = document.getElementById('hero-play-icon');
  const heroToggleLabel = document.getElementById('hero-toggle-label');

  function updateHeroToggleUI(playing) {
    if (!heroVideoToggle) return;
    heroVideoToggle.setAttribute('aria-pressed', String(!playing));
    if (heroPauseIcon) heroPauseIcon.classList.toggle('hidden', !playing);
    if (heroPlayIcon) heroPlayIcon.classList.toggle('hidden', playing);
    if (heroToggleLabel) heroToggleLabel.textContent = playing ? 'Pause Video' : 'Play Video';
  }

  if (heroVideo) {
    heroVideo.addEventListener('error', () => {
      heroVideo.classList.add('hidden');
      if (heroFallbackImg) heroFallbackImg.classList.remove('hidden');
      if (heroVideoToggle) heroVideoToggle.classList.add('hidden');
    });

    if (prefersReducedMotion) {
      heroVideo.pause();
      updateHeroToggleUI(false);
    } else {
      const p = heroVideo.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => updateHeroToggleUI(false));
      }
    }

    if (heroVideoToggle) {
      heroVideoToggle.addEventListener('click', () => {
        if (heroVideo.paused) {
          heroVideo
            .play()
            .then(() => updateHeroToggleUI(true))
            .catch(() => updateHeroToggleUI(false));
        } else {
          heroVideo.pause();
          updateHeroToggleUI(false);
        }
      });
    }
  }

  // 3. Helper: Pre-fill Contact Topic & Scroll
  const contactInput = document.getElementById('contact-company');
  const contactSection = document.getElementById('contact');
  const contactSuccess = document.getElementById('contact-success');

  function selectInquiryTopic(topic) {
    if (!contactSection) {
      window.location.href = '/?topic=' + encodeURIComponent(topic) + '#contact';
      return;
    }
    if (contactInput) {
      const current = contactInput.value.trim();
      if (!current || current.startsWith('Inquiry:')) {
        contactInput.value = 'Inquiry: ' + topic;
      }
    }
    if (contactSuccess) contactSuccess.classList.add('hidden');
    contactSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }

  if (contactInput && window.location.search) {
    const initialTopic = new URLSearchParams(window.location.search).get('topic');
    if (initialTopic) {
      contactInput.value = 'Inquiry: ' + initialTopic;
    }
  }

  document.querySelectorAll('[data-inquiry-topic]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const topic = btn.getAttribute('data-inquiry-topic');
      if (topic) selectInquiryTopic(topic);
    });
  });

  // 4. Desktop & Mobile AccordionGallery
  const desktopContainer = document.getElementById('accordion-desktop');
  const desktopPanels = Array.from(document.querySelectorAll('.accordion-panel'));
  const mobilePanels = Array.from(document.querySelectorAll('.accordion-mobile-item'));
  const expandRatio = 0.52;
  const panelCount = desktopPanels.length || 6;
  const activeFlex = (expandRatio * Math.max(1, panelCount - 1)).toFixed(4);
  const inactiveFlex = (1 - expandRatio).toFixed(4);
  let activeServiceIndex = 1;

  function renderDesktopAccordion() {
    desktopPanels.forEach((panel, idx) => {
      const isActive = idx === activeServiceIndex;
      const imgWrap = panel.querySelector('.accordion-panel-img');
      const scrim = panel.querySelector('.accordion-panel-scrim');
      const topBar = panel.querySelector('.accordion-top-bar');
      const collapsedBody = panel.querySelector('.accordion-collapsed-label');
      const expandedBody = panel.querySelector('.accordion-expanded-content');
      const indexBadge = panel.querySelector('.accordion-index');

      panel.style.flexGrow = isActive ? activeFlex : inactiveFlex;
      panel.classList.toggle('border-[#9C2327]/50', isActive);
      panel.classList.toggle('shadow-[0_24px_48px_-16px_rgba(35,34,34,0.38)]', isActive);
      panel.classList.toggle('border-pgp-border', !isActive);

      if (!isActive) {
        panel.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
      }

      if (imgWrap) {
        imgWrap.style.filter = isActive ? 'grayscale(0%)' : 'grayscale(100%)';
        if (!isActive) {
          imgWrap.style.transform = 'scale(1.02) translate3d(0px, 0px, 0)';
        } else {
          imgWrap.style.transform = 'scale(1.07) translate3d(0px, 0px, 0)';
        }
      }

      if (scrim) {
        scrim.style.background = isActive
          ? 'linear-gradient(to top, #232222f0 0%, #23222299 42%, #23222226 100%)'
          : '#2322229e';
      }

      if (topBar) {
        topBar.classList.toggle('opacity-100', isActive);
        topBar.classList.toggle('opacity-0', !isActive);
      }
      if (indexBadge) {
        indexBadge.classList.toggle('text-[#F2F1EF]', isActive);
        indexBadge.classList.toggle('text-white/75', !isActive);
      }
      if (collapsedBody) collapsedBody.classList.toggle('hidden', isActive);
      if (expandedBody) expandedBody.classList.toggle('hidden', !isActive);
    });
  }

  function renderMobileAccordion() {
    mobilePanels.forEach((item, idx) => {
      const isActive = idx === activeServiceIndex;
      const btn = item.querySelector('.accordion-mobile-trigger');
      const imgWrap = item.querySelector('.accordion-mobile-img');
      const scrim = item.querySelector('.accordion-mobile-scrim');
      const inner = item.querySelector('.accordion-mobile-inner');
      const desc = item.querySelector('.accordion-mobile-desc');
      const actionBar = item.querySelector('.accordion-mobile-action');

      item.classList.toggle('border-pgp-orange/60', isActive);
      item.classList.toggle('border-pgp-border', !isActive);
      if (btn) btn.setAttribute('aria-expanded', String(isActive));
      if (imgWrap) imgWrap.style.filter = isActive ? 'grayscale(0%)' : 'grayscale(100%)';
      if (scrim) {
        scrim.style.background = isActive
          ? 'linear-gradient(to top, #232222f2 0%, #232222a6 60%, #23222259 100%)'
          : '#232222ba';
      }
      if (inner) {
        inner.classList.toggle('min-h-[240px]', isActive);
        inner.classList.toggle('gap-2.5', isActive);
        inner.classList.toggle('min-h-[76px]', !isActive);
        inner.classList.toggle('justify-center', !isActive);
      }
      if (desc) desc.classList.toggle('hidden', !isActive);
      if (actionBar) actionBar.classList.toggle('hidden', !isActive);
    });
  }

  desktopPanels.forEach((panel, idx) => {
    panel.addEventListener('mouseenter', () => {
      activeServiceIndex = idx;
      renderDesktopAccordion();
      renderMobileAccordion();
    });
    panel.addEventListener('focus', () => {
      activeServiceIndex = idx;
      renderDesktopAccordion();
      renderMobileAccordion();
    });
    panel.addEventListener('click', () => {
      activeServiceIndex = idx;
      renderDesktopAccordion();
      renderMobileAccordion();
    });
    panel.addEventListener('mousemove', (e) => {
      if (prefersReducedMotion || idx !== activeServiceIndex) return;
      const rect = panel.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      const rotY = (nx * 8).toFixed(2);
      const rotX = (ny * -8).toFixed(2);
      const tx = (nx * -12).toFixed(1);
      const ty = (ny * -12).toFixed(1);
      panel.style.transform = `perspective(1200px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      const imgWrap = panel.querySelector('.accordion-panel-img');
      if (imgWrap) {
        imgWrap.style.transform = `scale(1.07) translate3d(${tx}px, ${ty}px, 0)`;
      }
    });
  });

  if (desktopContainer) {
    desktopContainer.addEventListener('mouseleave', () => {
      const panel = desktopPanels[activeServiceIndex];
      if (!panel) return;
      panel.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
      const imgWrap = panel.querySelector('.accordion-panel-img');
      if (imgWrap) {
        imgWrap.style.transform = 'scale(1.07) translate3d(0px, 0px, 0)';
      }
    });
  }

  mobilePanels.forEach((item, idx) => {
    const btn = item.querySelector('.accordion-mobile-trigger');
    if (btn) {
      btn.addEventListener('click', () => {
        activeServiceIndex = idx;
        renderDesktopAccordion();
        renderMobileAccordion();
      });
    }
  });

  renderDesktopAccordion();
  renderMobileAccordion();

  // 5. Products Filter, PET Sub-categories & Spec Modal
  const productFilters = Array.from(document.querySelectorAll('.product-filter-btn'));
  const petSubBar = document.getElementById('pet-subcategories-bar');
  const petSubFilters = Array.from(document.querySelectorAll('.pet-subfilter-btn'));
  const productCards = Array.from(document.querySelectorAll('.product-card'));
  const productsEmptyState = document.getElementById('products-empty-state');
  const bottleModal = document.getElementById('bottle-modal');
  const bottleModalClose = document.getElementById('bottle-modal-close');
  const bottleModalCancel = document.getElementById('bottle-modal-cancel');
  const bottleModalRequest = document.getElementById('bottle-modal-request');
  const bottleZoomStage = document.getElementById('bottle-zoom-stage');
  const bottleModalImg = document.getElementById('bottle-modal-img');
  const bottleZoomBadge = document.getElementById('bottle-zoom-badge');
  let activeModalTopic = '';
  let currentCategory = 'all';
  let currentSubcategory = 'all';
  let zoomScale = 1;
  let zoomOriginX = 50;
  let zoomOriginY = 50;

  function applyBottleZoom() {
    if (!bottleModalImg) return;
    bottleModalImg.style.transformOrigin = `${zoomOriginX.toFixed(1)}% ${zoomOriginY.toFixed(1)}%`;
    bottleModalImg.style.transform = `scale(${zoomScale.toFixed(2)})`;
    if (bottleZoomBadge) {
      bottleZoomBadge.textContent = `${Math.round(zoomScale * 100)}%`;
    }
    if (bottleZoomStage) {
      bottleZoomStage.classList.toggle('cursor-zoom-in', zoomScale <= 1);
      bottleZoomStage.classList.toggle('cursor-zoom-out', zoomScale > 1);
    }
  }

  function resetBottleZoom() {
    zoomScale = 1;
    zoomOriginX = 50;
    zoomOriginY = 50;
    applyBottleZoom();
  }

  function updateOriginFromPointer(clientX, clientY) {
    if (!bottleZoomStage) return;
    const rect = bottleZoomStage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    zoomOriginX = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    zoomOriginY = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
  }

  if (bottleZoomStage) {
    bottleZoomStage.addEventListener('click', (e) => {
      updateOriginFromPointer(e.clientX, e.clientY);
      zoomScale = zoomScale > 1 ? 1 : 2.25;
      if (zoomScale === 1) {
        zoomOriginX = 50;
        zoomOriginY = 50;
      }
      applyBottleZoom();
    });

    bottleZoomStage.addEventListener('mousemove', (e) => {
      if (zoomScale <= 1) return;
      updateOriginFromPointer(e.clientX, e.clientY);
      applyBottleZoom();
    });

    bottleZoomStage.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        updateOriginFromPointer(e.clientX, e.clientY);
        const delta = e.deltaY < 0 ? 0.35 : -0.35;
        zoomScale = Math.max(1, Math.min(3.5, zoomScale + delta));
        if (zoomScale === 1) {
          zoomOriginX = 50;
          zoomOriginY = 50;
        }
        applyBottleZoom();
      },
      { passive: false }
    );
  }

  function applyProductFilter(cat, sub, updateUrl) {
    currentCategory = cat || 'all';
    currentSubcategory =
      currentCategory === 'hdpe' || currentCategory === 'jar' ? 'all' : sub || 'all';

    productFilters.forEach((b) => {
      const selected = b.getAttribute('data-category') === currentCategory;
      b.setAttribute('aria-pressed', String(selected));
      b.classList.toggle('bg-pgp-dark', selected);
      b.classList.toggle('text-white', selected);
      b.classList.toggle('border', !selected);
      b.classList.toggle('border-pgp-border', !selected);
      b.classList.toggle('bg-white', !selected);
      b.classList.toggle('text-pgp-ink', !selected);
    });

    if (petSubBar) {
      const showSubBar = currentCategory === 'pet';
      petSubBar.classList.toggle('hidden', !showSubBar);
      if (showSubBar && petSubBar.classList.contains('reveal-up')) {
        petSubBar.classList.remove('is-visible');
        window.requestAnimationFrame(() => petSubBar.classList.add('is-visible'));
      }
    }

    petSubFilters.forEach((b) => {
      const selected = b.getAttribute('data-subcategory') === currentSubcategory;
      b.setAttribute('aria-pressed', String(selected));
      b.classList.toggle('bg-pgp-orange', selected);
      b.classList.toggle('text-white', selected);
      b.classList.toggle('border', !selected);
      b.classList.toggle('border-pgp-border', !selected);
      b.classList.toggle('bg-pgp-soft', !selected);
      b.classList.toggle('text-pgp-ink', !selected);
    });

    let visibleCount = 0;
    productCards.forEach((card) => {
      const cardCat = card.getAttribute('data-category');
      const cardSubs = (card.getAttribute('data-subcategories') || '').split(/\s+/).filter(Boolean);
      const matchesCat = currentCategory === 'all' || cardCat === currentCategory;
      const matchesSub =
        currentSubcategory === 'all' || (cardCat === 'pet' && cardSubs.includes(currentSubcategory));
      const hide = !(matchesCat && matchesSub);
      card.classList.toggle('hidden', hide);
      if (!hide) {
        visibleCount += 1;
        if (updateUrl && card.classList.contains('reveal-up')) {
          card.classList.remove('is-visible');
          window.requestAnimationFrame(() => card.classList.add('is-visible'));
        }
      }
    });

    if (productsEmptyState) {
      productsEmptyState.classList.toggle('hidden', visibleCount > 0);
    }

    if (updateUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      if (currentCategory === 'all') {
        url.searchParams.delete('category');
      } else {
        url.searchParams.set('category', currentCategory);
      }
      if (currentSubcategory === 'all') {
        url.searchParams.delete('sub');
      } else {
        url.searchParams.set('sub', currentSubcategory);
      }
      window.history.replaceState({}, '', url.toString());
    }
  }

  productFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-category') || 'all';
      applyProductFilter(cat, 'all', true);
    });
  });

  petSubFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const sub = btn.getAttribute('data-subcategory') || 'all';
      const targetCat = sub === 'all' ? currentCategory : 'pet';
      applyProductFilter(targetCat, sub, true);
    });
  });

  if (productFilters.length) {
    const params = new URLSearchParams(window.location.search);
    const sectionEl = document.querySelector('[data-initial-category]');
    const urlCat = params.get('category') || (sectionEl ? sectionEl.getAttribute('data-initial-category') : 'all');
    const urlSub = params.get('sub') || (sectionEl ? sectionEl.getAttribute('data-initial-subcategory') : 'all');
    const normalizedSub = (urlSub || 'all').toLowerCase();
    const normalizedCat = normalizedSub !== 'all' && (!urlCat || urlCat === 'all') ? 'pet' : (urlCat || 'all').toLowerCase();
    applyProductFilter(normalizedCat, normalizedSub, false);
  }

  function openBottleModal(card) {
    if (!bottleModal) return;
    const name = card.getAttribute('data-name') || '';
    const categoryLabel = card.getAttribute('data-category-label') || '';
    const img = card.getAttribute('data-img') || '';
    const summary = card.getAttribute('data-summary') || '';
    const capacities = card.getAttribute('data-capacities') || '';
    const neckFinish = card.getAttribute('data-neck-finish') || '';
    const resinGrade = card.getAttribute('data-resin-grade') || '';
    const leadTime = card.getAttribute('data-lead-time') || '';

    const setEl = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    setEl('bottle-modal-category', categoryLabel);
    setEl('bottle-modal-title', name);
    setEl('bottle-modal-summary', summary);
    setEl('bottle-modal-capacities', capacities || 'Standard');
    setEl('bottle-modal-neck', neckFinish || 'Custom');
    setEl('bottle-modal-resin', resinGrade || 'Food-Grade');
    setEl('bottle-modal-lead', leadTime || '5–7 Days');

    if (bottleModalImg) {
      bottleModalImg.src = img;
      bottleModalImg.alt = name;
    }
    resetBottleZoom();

    activeModalTopic = `${name} (${categoryLabel})`;
    bottleModal.classList.remove('hidden');
  }

  function closeBottleModal() {
    resetBottleZoom();
    if (bottleModal) bottleModal.classList.add('hidden');
  }

  productCards.forEach((card) => {
    const trigger = card.querySelector('.product-card-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => openBottleModal(card));
    }
  });

  if (bottleModalClose) bottleModalClose.addEventListener('click', closeBottleModal);
  if (bottleModalCancel) bottleModalCancel.addEventListener('click', closeBottleModal);
  if (bottleModal) {
    bottleModal.addEventListener('click', (e) => {
      if (e.target === bottleModal) closeBottleModal();
    });
  }
  if (bottleModalRequest) {
    bottleModalRequest.addEventListener('click', () => {
      closeBottleModal();
      if (activeModalTopic) selectInquiryTopic(activeModalTopic);
    });
  }

  // 6. Gallery Lightbox
  const galleryTriggers = Array.from(document.querySelectorAll('.gallery-card-trigger'));
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxClose = document.getElementById('gallery-lightbox-close');
  const lightboxPrev = document.getElementById('gallery-lightbox-prev');
  const lightboxNext = document.getElementById('gallery-lightbox-next');
  const lightboxCounter = document.getElementById('gallery-lightbox-counter');
  const lightboxTitle = document.getElementById('gallery-lightbox-title');
  const lightboxCaption = document.getElementById('gallery-lightbox-caption');
  const lightboxImg = document.getElementById('gallery-lightbox-img');
  let galleryIdx = -1;

  function renderLightbox() {
    if (!lightbox || galleryIdx < 0 || !galleryTriggers[galleryIdx]) return;
    const item = galleryTriggers[galleryIdx];
    const total = String(galleryTriggers.length).padStart(2, '0');
    const current = String(galleryIdx + 1).padStart(2, '0');

    if (lightboxCounter) lightboxCounter.textContent = `${current} / ${total}`;
    if (lightboxTitle) lightboxTitle.textContent = item.getAttribute('data-title') || '';
    if (lightboxCaption) lightboxCaption.textContent = item.getAttribute('data-caption') || '';
    if (lightboxImg) {
      lightboxImg.src = item.getAttribute('data-img') || '';
      lightboxImg.alt = item.getAttribute('data-alt') || '';
    }
    lightbox.classList.remove('hidden');
  }

  function closeLightbox() {
    galleryIdx = -1;
    if (lightbox) lightbox.classList.add('hidden');
  }

  galleryTriggers.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      galleryIdx = idx;
      renderLightbox();
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => {
      galleryIdx = (galleryIdx - 1 + galleryTriggers.length) % galleryTriggers.length;
      renderLightbox();
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => {
      galleryIdx = (galleryIdx + 1) % galleryTriggers.length;
      renderLightbox();
    });
  }
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeBottleModal();
    }
  });

  // 7. Testimonials Smooth Auto-Sliding Track
  const testimonialViewport = document.getElementById('testimonial-viewport');
  const testimonialTrack = document.getElementById('testimonial-track');
  const originalTestimonials = Array.from(document.querySelectorAll('.testimonial-card'));
  const testimonialPrev = document.getElementById('testimonial-prev');
  const testimonialNext = document.getElementById('testimonial-next');
  const testimonialCounter = document.getElementById('testimonial-counter');
  const testimonialCount = originalTestimonials.length;
  let testimonialIndex = 0;
  let testimonialTimer = null;
  let testimonialPaused = false;
  let isTransitioning = false;

  if (testimonialTrack && testimonialCount > 0) {
    // Append clones of first 3 cards for seamless infinite forward glide
    const cloneCount = Math.min(3, testimonialCount);
    for (let i = 0; i < cloneCount; i += 1) {
      const clone = originalTestimonials[i].cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      testimonialTrack.appendChild(clone);
    }

    const getStepWidth = () => {
      const first = originalTestimonials[0];
      const second = testimonialTrack.children[1];
      if (!first) return 0;
      if (second) {
        return second.offsetLeft - first.offsetLeft;
      }
      return first.offsetWidth + 24;
    };

    const updateCounter = () => {
      if (!testimonialCounter) return;
      const displayIdx = ((testimonialIndex % testimonialCount) + testimonialCount) % testimonialCount;
      testimonialCounter.textContent = `${String(displayIdx + 1).padStart(2, '0')} / ${String(testimonialCount).padStart(2, '0')}`;
    };

    const setTrackOffset = (animate) => {
      const step = getStepWidth();
      testimonialTrack.style.transition =
        animate && !prefersReducedMotion
          ? 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)'
          : 'none';
      testimonialTrack.style.transform = `translate3d(-${testimonialIndex * step}px, 0, 0)`;
      updateCounter();
    };

    const slideNext = () => {
      if (isTransitioning) return;
      testimonialIndex += 1;
      isTransitioning = true;
      setTrackOffset(true);

      if (testimonialIndex >= testimonialCount) {
        window.setTimeout(() => {
          testimonialIndex = 0;
          setTrackOffset(false);
          isTransitioning = false;
        }, prefersReducedMotion ? 20 : 720);
      } else {
        window.setTimeout(() => {
          isTransitioning = false;
        }, prefersReducedMotion ? 20 : 720);
      }
    };

    const slidePrev = () => {
      if (isTransitioning) return;
      if (testimonialIndex <= 0) {
        testimonialIndex = testimonialCount;
        setTrackOffset(false);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            testimonialIndex = testimonialCount - 1;
            isTransitioning = true;
            setTrackOffset(true);
            window.setTimeout(() => {
              isTransitioning = false;
            }, prefersReducedMotion ? 20 : 720);
          });
        });
      } else {
        testimonialIndex -= 1;
        isTransitioning = true;
        setTrackOffset(true);
        window.setTimeout(() => {
          isTransitioning = false;
        }, prefersReducedMotion ? 20 : 720);
      }
    };

    const startAutoSlide = () => {
      if (prefersReducedMotion || testimonialTimer) return;
      testimonialTimer = window.setInterval(() => {
        if (!testimonialPaused) slideNext();
      }, 3200);
    };

    if (testimonialPrev) {
      testimonialPrev.addEventListener('click', slidePrev);
    }
    if (testimonialNext) {
      testimonialNext.addEventListener('click', slideNext);
    }

    [testimonialViewport, testimonialPrev, testimonialNext].forEach((el) => {
      if (!el) return;
      el.addEventListener('mouseenter', () => {
        testimonialPaused = true;
      });
      el.addEventListener('mouseleave', () => {
        testimonialPaused = false;
      });
      el.addEventListener('focusin', () => {
        testimonialPaused = true;
      });
      el.addEventListener('focusout', () => {
        testimonialPaused = false;
      });
    });

    window.addEventListener('resize', () => setTrackOffset(false));
    setTrackOffset(false);
    startAutoSlide();
  }

  // 7b. Home Section Scroll-Reveal Animations
  const revealNodes = Array.from(document.querySelectorAll('.reveal-up'));
  if (revealNodes.length) {
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      revealNodes.forEach((node) => node.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      revealNodes.forEach((node) => revealObserver.observe(node));
    }
  }

  // 8. Contact Quote Form -> Django POST /api/quote/
  const quoteForm = document.getElementById('quote-form');
  const contactError = document.getElementById('contact-error');
  const nameInput = document.getElementById('contact-name');
  const phoneInput = document.getElementById('contact-phone');
  const emailInput = document.getElementById('contact-email');
  const submitBtn = document.getElementById('contact-submit');

  function showFormError(msg) {
    if (!contactError) return;
    if (msg) {
      contactError.textContent = msg;
      contactError.classList.remove('hidden');
    } else {
      contactError.textContent = '';
      contactError.classList.add('hidden');
    }
  }

  [nameInput, phoneInput, emailInput, contactInput].forEach((el) => {
    if (!el) return;
    el.addEventListener('input', () => {
      if (contactSuccess) contactSuccess.classList.add('hidden');
      showFormError('');
    });
  });

  if (quoteForm) {
    quoteForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = (nameInput ? nameInput.value : '').trim();
      const phone = (phoneInput ? phoneInput.value : '').trim();
      const email = (emailInput ? emailInput.value : '').trim();
      const companyVolume = (contactInput ? contactInput.value : '').trim();

      if (name.length < 2) {
        showFormError('Please enter your name so our sales desk can address you.');
        return;
      }
      if (phone.replace(/\D/g, '').length < 7) {
        showFormError('Please enter a valid phone or WhatsApp number.');
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFormError('Please enter a valid email address.');
        return;
      }

      showFormError('');
      if (submitBtn) submitBtn.disabled = true;

      const csrfInput = quoteForm.querySelector('input[name="csrfmiddlewaretoken"]');
      const csrfToken = csrfInput ? csrfInput.value : '';

      try {
        const res = await fetch('/api/quote/', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': csrfToken,
          },
          body: JSON.stringify({
            name,
            phone,
            email,
            company_volume: companyVolume,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          showFormError(data.error || 'Could not submit inquiry. Please try again.');
        } else {
          quoteForm.reset();
          if (contactSuccess) contactSuccess.classList.remove('hidden');
        }
      } catch (_err) {
        showFormError('Network error submitting your request. Please try again.');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  // 9. Product Detail Page: Hover Magnifier Lens + Click-to-Zoom Lightbox
  const pdStage = document.getElementById('pd-image-stage');
  const pdLens = document.getElementById('pd-zoom-lens');
  const pdFlyout = document.getElementById('pd-zoom-flyout');
  const pdFlyoutBg = document.getElementById('pd-zoom-flyout-bg');
  const pdOpenIcon = document.getElementById('pd-open-lightbox-icon');
  const pdOpenBtn = document.getElementById('pd-open-lightbox-btn');
  const pdLightbox = document.getElementById('pd-lightbox');
  const pdLbClose = document.getElementById('pd-lb-close');
  const pdLbStage = document.getElementById('pd-lb-stage');
  const pdLbImg = document.getElementById('pd-lb-img');
  const pdLbBadge = document.getElementById('pd-lb-badge');

  let pdScale = 1;
  let pdOriginX = 50;
  let pdOriginY = 50;

  function applyPdLbZoom() {
    if (!pdLbImg) return;
    pdLbImg.style.transformOrigin = `${pdOriginX.toFixed(1)}% ${pdOriginY.toFixed(1)}%`;
    pdLbImg.style.transform = `scale(${pdScale.toFixed(2)})`;
    if (pdLbBadge) {
      pdLbBadge.textContent = `${Math.round(pdScale * 100)}%`;
    }
    if (pdLbStage) {
      pdLbStage.classList.toggle('cursor-zoom-in', pdScale <= 1);
      pdLbStage.classList.toggle('cursor-zoom-out', pdScale > 1);
      pdLbStage.style.touchAction = pdScale > 1 ? 'none' : 'manipulation';
    }
  }

  function resetPdLbZoom() {
    pdScale = 1;
    pdOriginX = 50;
    pdOriginY = 50;
    applyPdLbZoom();
  }

  function hideHoverMagnifier() {
    if (pdLens) pdLens.classList.add('hidden');
    if (pdFlyout) pdFlyout.classList.add('hidden');
  }

  function openPdLightbox() {
    if (!pdLightbox) return;
    hideHoverMagnifier();
    resetPdLbZoom();
    pdLightbox.classList.remove('hidden');
  }

  function closePdLightbox() {
    if (!pdLightbox) return;
    resetPdLbZoom();
    pdLightbox.classList.add('hidden');
  }

  if (pdStage) {
    const updateHoverMagnifier = (clientX, clientY) => {
      if (window.innerWidth < 1024 || !pdLens || !pdFlyout || !pdFlyoutBg) return;
      const rect = pdStage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const lw = pdLens.offsetWidth || 170;
      const lh = pdLens.offsetHeight || 130;
      const relX = clientX - rect.left;
      const relY = clientY - rect.top;

      const lx = Math.max(0, Math.min(rect.width - lw, relX - lw / 2));
      const ly = Math.max(0, Math.min(rect.height - lh, relY - lh / 2));

      pdLens.style.left = `${lx.toFixed(1)}px`;
      pdLens.style.top = `${ly.toFixed(1)}px`;

      const pctX = (lx / Math.max(1, rect.width - lw)) * 100;
      const pctY = (ly / Math.max(1, rect.height - lh)) * 100;
      pdFlyoutBg.style.backgroundPosition = `${pctX.toFixed(2)}% ${pctY.toFixed(2)}%`;
    };

    pdStage.addEventListener('mouseenter', (e) => {
      if (window.innerWidth < 1024) return;
      if (pdLens) pdLens.classList.remove('hidden');
      if (pdFlyout) pdFlyout.classList.remove('hidden');
      updateHoverMagnifier(e.clientX, e.clientY);
    });

    pdStage.addEventListener('mousemove', (e) => {
      updateHoverMagnifier(e.clientX, e.clientY);
    });

    pdStage.addEventListener('mouseleave', hideHoverMagnifier);

    pdStage.addEventListener('click', openPdLightbox);
    pdStage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPdLightbox();
      }
    });
  }

  if (pdOpenIcon) {
    pdOpenIcon.addEventListener('click', (e) => {
      e.stopPropagation();
      openPdLightbox();
    });
  }
  if (pdOpenBtn) {
    pdOpenBtn.addEventListener('click', openPdLightbox);
  }
  if (pdLbClose) {
    pdLbClose.addEventListener('click', closePdLightbox);
  }
  if (pdLightbox) {
    pdLightbox.addEventListener('click', (e) => {
      if (e.target === pdLightbox) closePdLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePdLightbox();
  });

  if (pdLbStage) {
    let pinchStartDist = 0;
    let pinchStartScale = 1;
    let touchMoved = false;

    const getTouchDistance = (t1, t2) =>
      Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

    const updatePdOrigin = (clientX, clientY) => {
      const rect = pdLbStage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pdOriginX = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
      pdOriginY = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    };

    pdLbStage.addEventListener('click', (e) => {
      if (touchMoved) {
        touchMoved = false;
        return;
      }
      updatePdOrigin(e.clientX, e.clientY);
      pdScale = pdScale > 1 ? 1 : 2.5;
      if (pdScale === 1) {
        pdOriginX = 50;
        pdOriginY = 50;
      }
      applyPdLbZoom();
    });

    pdLbStage.addEventListener('mousemove', (e) => {
      if (pdScale <= 1) return;
      updatePdOrigin(e.clientX, e.clientY);
      applyPdLbZoom();
    });

    pdLbStage.addEventListener(
      'touchstart',
      (e) => {
        touchMoved = false;
        if (e.touches.length === 2) {
          pinchStartDist = getTouchDistance(e.touches[0], e.touches[1]);
          pinchStartScale = pdScale;
          const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
          const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
          updatePdOrigin(midX, midY);
        } else if (e.touches.length === 1 && pdScale > 1) {
          updatePdOrigin(e.touches[0].clientX, e.touches[0].clientY);
          applyPdLbZoom();
        }
      },
      { passive: true }
    );

    pdLbStage.addEventListener(
      'touchmove',
      (e) => {
        if (e.touches.length === 2 && pinchStartDist > 0) {
          e.preventDefault();
          touchMoved = true;
          const dist = getTouchDistance(e.touches[0], e.touches[1]);
          pdScale = Math.max(1, Math.min(3.5, pinchStartScale * (dist / pinchStartDist)));
          const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
          const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
          updatePdOrigin(midX, midY);
          applyPdLbZoom();
        } else if (e.touches.length === 1 && pdScale > 1) {
          e.preventDefault();
          touchMoved = true;
          updatePdOrigin(e.touches[0].clientX, e.touches[0].clientY);
          applyPdLbZoom();
        }
      },
      { passive: false }
    );

    pdLbStage.addEventListener('touchend', (e) => {
      if (e.touches.length < 2) pinchStartDist = 0;
    });

    pdLbStage.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        updatePdOrigin(e.clientX, e.clientY);
        const delta = e.deltaY < 0 ? 0.35 : -0.35;
        pdScale = Math.max(1, Math.min(3.5, pdScale + delta));
        if (pdScale === 1) {
          pdOriginX = 50;
          pdOriginY = 50;
        }
        applyPdLbZoom();
      },
      { passive: false }
    );
  }

  // 10. Smooth Page Transition on Internal Link Navigation
  window.addEventListener('pageshow', () => {
    document.body.classList.remove('page-leaving');
  });

  if (!prefersReducedMotion) {
    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!link) return;
      if (link.hasAttribute('download')) return;
      const targetAttr = (link.getAttribute('target') || '').toLowerCase();
      if (targetAttr && targetAttr !== '_self') return;

      const rawHref = link.getAttribute('href') || '';
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:') || rawHref.startsWith('javascript:')) {
        return;
      }

      let dest;
      try {
        dest = new URL(link.href, window.location.href);
      } catch (err) {
        return;
      }
      if (dest.origin !== window.location.origin) return;
      if (dest.pathname === window.location.pathname && dest.search === window.location.search && dest.hash) {
        return;
      }

      e.preventDefault();
      document.body.classList.add('page-leaving');
      window.setTimeout(() => {
        window.location.href = dest.href;
      }, 145);
    });
  }
})();
