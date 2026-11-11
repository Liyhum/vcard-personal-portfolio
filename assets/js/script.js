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
