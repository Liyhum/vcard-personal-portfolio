'use strict';

// 1. Background Monochrome Dust Particle Canvas
(function initBgCanvas() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const particles = Array.from({ length: 65 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.4 + 0.3,
    speed: Math.random() * 0.00014 + 0.00004,
    opacity: Math.random() * 0.4 + 0.15
  }));

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function paint() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.y -= p.speed;
      if (p.y < -0.01) p.y = 1.01;
      ctx.beginPath();
      ctx.arc(p.x * canvas.width, p.y * canvas.height, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
      ctx.fill();
    });
    requestAnimationFrame(paint);
  }
  paint();
})();

// 2. Interactive Galleries (Featured & Card Carousels)
document.querySelectorAll('[data-gallery]').forEach(gallery => {
  const slides = [...gallery.querySelectorAll('[data-gallery-slide], .featured-slide, .roblox-slide')];
  const dots = [...gallery.querySelectorAll('[data-gallery-dot]')];
  if (slides.length <= 1) return;

  let current = 0;
  let timer = null;

  const show = index => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === current);
      slide.setAttribute('aria-hidden', i === current ? 'false' : 'true');
    });
    dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
  };

  const startAuto = () => {
    window.clearInterval(timer);
    timer = window.setInterval(() => show(current + 1), 5000);
  };

  gallery.querySelector('[data-gallery-prev]')?.addEventListener('click', e => {
    e.preventDefault();
    show(current - 1);
    startAuto();
  });

  gallery.querySelector('[data-gallery-next]')?.addEventListener('click', e => {
    e.preventDefault();
    show(current + 1);
    startAuto();
  });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', e => {
      e.preventDefault();
      show(i);
      startAuto();
    });
  });

  show(0);
  startAuto();
});

// 3. Category Filter
document.querySelectorAll('[data-filter-btn]').forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filterBtn;
    document.querySelectorAll('[data-filter-btn]').forEach(b => b.classList.toggle('active', b === btn));

    document.querySelectorAll('[data-filter-item]').forEach(item => {
      const cat = item.dataset.category || '';
      const match = filter === 'all' || cat.includes(filter);
      item.classList.toggle('hidden', !match);
    });
  });
});

// 4. Interactive 3D Card Tilt & Parallax Glare Engine
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.project-card, .featured-card').forEach(card => {
    const visual = card.querySelector('.card-visual, .featured-gallery');
    if (!visual) return;

    let glare = visual.querySelector('.card-glare');
    if (!glare) {
      glare = document.createElement('div');
      glare.className = 'card-glare';
      visual.appendChild(glare);
    }

    let bounds = null;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    let rafId = null, isHovering = false;

    const animate = () => {
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;

      const rotX = cy * -15;
      const rotY = cx * 15;
      const shadowX = -cx * 24;
      const shadowY = -cy * 24 + 16;

      visual.style.transform = `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
      visual.style.boxShadow = `${shadowX.toFixed(1)}px ${shadowY.toFixed(1)}px 36px rgba(0,0,0,0.6), 0 0 24px rgba(255,255,255,0.06)`;

      const px = (cx + 0.5) * 100;
      const py = (cy + 0.5) * 100;
      glare.style.background = `radial-gradient(circle at ${px.toFixed(1)}% ${py.toFixed(1)}%, rgba(255,255,255,0.26), rgba(255,255,255,0.06) 32%, transparent 65%)`;

      if (isHovering || Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
        rafId = requestAnimationFrame(animate);
      } else {
        visual.style.transform = '';
        visual.style.boxShadow = '';
        glare.style.opacity = '0';
        rafId = null;
      }
    };

    card.addEventListener('pointerenter', () => {
      isHovering = true;
      bounds = card.getBoundingClientRect();
      glare.style.opacity = '1';
      if (!rafId) rafId = requestAnimationFrame(animate);
    });

    card.addEventListener('pointermove', e => {
      if (!bounds) bounds = card.getBoundingClientRect();
      tx = (e.clientX - bounds.left) / bounds.width - 0.5;
      ty = (e.clientY - bounds.top) / bounds.height - 0.5;
      if (!rafId) rafId = requestAnimationFrame(animate);
    });

    card.addEventListener('pointerleave', () => {
      isHovering = false;
      tx = 0;
      ty = 0;
      bounds = null;
      if (!rafId) rafId = requestAnimationFrame(animate);
    });
  });
}

// 5. One-Click Copy Email Functionality
const copyBtn = document.getElementById('copyEmailBtn');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const email = 'natureforget@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      const originalText = copyBtn.innerHTML;
      copyBtn.innerHTML = 'Email Copied to Clipboard <span>✓</span>';
      setTimeout(() => {
        copyBtn.innerHTML = originalText;
      }, 3000);
    } catch (err) {
      window.location.href = `mailto:${email}`;
    }
  });
}

// 6. Active Nav Link Tracking on Scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  let currentSection = '';
  const scrollY = window.pageYOffset;

  sections.forEach(sec => {
    const secTop = sec.offsetTop - 180;
    const secHeight = sec.offsetHeight;
    if (scrollY >= secTop && scrollY < secTop + secHeight) {
      currentSection = sec.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
  });
});

// 7. Image Zoom Lightbox (Click any project screenshot to inspect & zoom)
(function initImageLightbox() {
  const modal = document.createElement('div');
  modal.className = 'lightbox-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.innerHTML = `
    <div class="lightbox-bar">
      <div class="lightbox-caption" id="lbCaption">Image Preview</div>
      <div class="lightbox-controls">
        <button type="button" class="lb-btn" id="lbZoomOut" title="Zoom Out (-)">−</button>
        <button type="button" class="lb-btn" id="lbZoomReset" title="Reset Zoom (0)">100%</button>
        <button type="button" class="lb-btn" id="lbZoomIn" title="Zoom In (+)">+</button>
        <button type="button" class="lb-btn" id="lbClose" title="Close (ESC)">✕</button>
      </div>
    </div>
    <div class="lightbox-stage" id="lbStage">
      <button type="button" class="lb-nav lb-prev" id="lbPrev" aria-label="Previous image">←</button>
      <img class="lightbox-img" id="lbImg" alt="">
      <button type="button" class="lb-nav lb-next" id="lbNext" aria-label="Next image">→</button>
    </div>
  `;
  document.body.appendChild(modal);

  const imgEl = modal.querySelector('#lbImg');
  const captionEl = modal.querySelector('#lbCaption');
  const resetBtn = modal.querySelector('#lbZoomReset');
  const prevBtn = modal.querySelector('#lbPrev');
  const nextBtn = modal.querySelector('#lbNext');
  const stage = modal.querySelector('#lbStage');

  let items = [];
  let idx = 0;
  let scale = 1;
  let panX = 0;
  let panY = 0;
  let dragging = false;
  let startX = 0;
  let startY = 0;

  function applyTransform() {
    imgEl.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
    imgEl.classList.toggle('zoomed', scale > 1);
    resetBtn.textContent = `${Math.round(scale * 100)}%`;
  }

  function resetZoom() {
    scale = 1;
    panX = 0;
    panY = 0;
    applyTransform();
  }

  function setZoom(nextScale) {
    scale = Math.min(4, Math.max(1, Number(nextScale.toFixed(2))));
    if (scale === 1) {
      panX = 0;
      panY = 0;
    }
    applyTransform();
  }

  function showSlide(newIndex) {
    if (!items.length) return;
    idx = (newIndex + items.length) % items.length;
    const item = items[idx];
    imgEl.src = item.src;
    imgEl.alt = item.alt;
    const countSuffix = items.length > 1 ? ` (${idx + 1} / ${items.length})` : '';
    captionEl.textContent = (item.alt || 'Screenshot') + countSuffix;
    prevBtn.style.display = items.length > 1 ? 'grid' : 'none';
    nextBtn.style.display = items.length > 1 ? 'grid' : 'none';
    resetZoom();
  }

  function close() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    resetZoom();
  }

  // Attach zoom hint & click trigger to every visual card
  document.querySelectorAll('.card-visual, .featured-gallery').forEach(visual => {
    if (!visual.querySelector('.zoom-hint')) {
      const hint = document.createElement('span');
      hint.className = 'zoom-hint';
      hint.textContent = '⤢ Zoom';
      visual.appendChild(hint);
    }

    visual.addEventListener('click', e => {
      if (e.target.closest('button, a')) return;
      const imgs = [...visual.querySelectorAll('img')];
      if (!imgs.length) return;
      items = imgs.map(im => ({ src: im.getAttribute('src'), alt: im.getAttribute('alt') || '' }));
      const activeIdx = imgs.findIndex(im => im.classList.contains('active'));
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
      showSlide(activeIdx >= 0 ? activeIdx : 0);
    });
  });

  modal.querySelector('#lbClose').addEventListener('click', close);
  modal.querySelector('#lbZoomIn').addEventListener('click', () => setZoom(scale + 0.5));
  modal.querySelector('#lbZoomOut').addEventListener('click', () => setZoom(scale - 0.5));
  resetBtn.addEventListener('click', resetZoom);
  prevBtn.addEventListener('click', () => showSlide(idx - 1));
  nextBtn.addEventListener('click', () => showSlide(idx + 1));

  stage.addEventListener('click', e => {
    if (e.target === stage) close();
  });

  imgEl.addEventListener('dblclick', () => {
    if (scale > 1) resetZoom();
    else setZoom(2.2);
  });

  stage.addEventListener('wheel', e => {
    if (!modal.classList.contains('open')) return;
    e.preventDefault();
    setZoom(scale + (e.deltaY < 0 ? 0.25 : -0.25));
  }, { passive: false });

  imgEl.addEventListener('pointerdown', e => {
    if (scale <= 1) return;
    dragging = true;
    startX = e.clientX - panX;
    startY = e.clientY - panY;
    imgEl.classList.add('dragging');
    imgEl.setPointerCapture(e.pointerId);
  });

  imgEl.addEventListener('pointermove', e => {
    if (!dragging) return;
    panX = e.clientX - startX;
    panY = e.clientY - startY;
    applyTransform();
  });

  const stopDrag = () => {
    dragging = false;
    imgEl.classList.remove('dragging');
  };
  imgEl.addEventListener('pointerup', stopDrag);
  imgEl.addEventListener('pointercancel', stopDrag);

  window.addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === '+' || e.key === '=') setZoom(scale + 0.5);
    else if (e.key === '-') setZoom(scale - 0.5);
    else if (e.key === '0') resetZoom();
    else if (e.key === 'ArrowLeft') showSlide(idx - 1);
    else if (e.key === 'ArrowRight') showSlide(idx + 1);
  });
})();
