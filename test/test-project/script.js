/* ============================================================
   सूर्यपुरा ग्राम विकास पोर्टल — script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navbar scroll effect ── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 300);
  });

  /* ── Back to top ── */
  document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ── Hamburger menu ── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const [s1, s2, s3] = hamburger.querySelectorAll('span');
    const isOpen = navLinks.classList.contains('open');
    s1.style.transform = isOpen ? 'translateY(7px) rotate(45deg)' : '';
    s2.style.opacity   = isOpen ? '0' : '1';
    s3.style.transform = isOpen ? 'translateY(-7px) rotate(-45deg)' : '';
  });
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* ── Active nav highlight ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinkEls.forEach(l => l.classList.remove('active'));
          const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );
  sections.forEach(s => observer.observe(s));

  /* ── Hero particles ── */
  const container = document.getElementById('heroParticles');
  const colors = ['#f59e0b', '#22c55e', '#6366f1', '#0ea5e9', '#ef4444'];
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 8 + 3;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration:${Math.random() * 12 + 8}s;
      animation-delay:${Math.random() * 10}s;
    `;
    container.appendChild(p);
  }

  /* ── Counter animation ── */
  const countUp = (el) => {
    const target = +el.dataset.target;
    const duration = 2000;
    const start = performance.now();
    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(ease * target).toLocaleString('hi-IN');
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.counter, .qstat-num').forEach(countUp);
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.stats-section, .hero').forEach(el => countObserver.observe(el));

  /* ── Progress bar animation ── */
  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.progress-fill').forEach(fill => {
          setTimeout(() => {
            fill.style.width = fill.style.getPropertyValue('--w');
          }, 200);
        });
        progressObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('.schemes-section').forEach(el => progressObserver.observe(el));

  /* ── Scroll reveal for cards ── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${i * 0.08}s`;
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  const revealStyle = document.createElement('style');
  revealStyle.textContent = `
    .scheme-card, .stat-item, .social-post-card, .mob-feature, .contact-item, .timeline-item {
      opacity: 0; transform: translateY(28px);
      transition: opacity 0.55s ease, transform 0.55s ease;
    }
    .scheme-card.revealed, .stat-item.revealed, .social-post-card.revealed,
    .mob-feature.revealed, .contact-item.revealed, .timeline-item.revealed {
      opacity: 1; transform: translateY(0);
    }
  `;
  document.head.appendChild(revealStyle);

  document.querySelectorAll('.scheme-card, .stat-item, .social-post-card, .mob-feature, .contact-item, .timeline-item')
    .forEach(el => revealObserver.observe(el));

  /* ── Social media post like interaction ── */
  document.querySelectorAll('.post-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      const span = this.querySelector('span');
      const txt = this.textContent.trim();
      if (txt.startsWith('❤️')) {
        const current = parseFloat(span.textContent) || parseInt(span.textContent);
        span.textContent = (isNaN(current) ? 0 : current) + 1;
        this.style.color = '#ef4444';
        this.style.transform = 'scale(1.25)';
        setTimeout(() => (this.style.transform = ''), 300);
      }
    });
  });

  /* ── Contact form ── */
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('submitFormBtn');
    btn.textContent = '⏳ भेजा जा रहा है...';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = '✅ भेज दिया गया!';
      successMsg.classList.add('show');
      form.reset();
      setTimeout(() => {
        btn.textContent = '📤 भेजें';
        btn.disabled = false;
        successMsg.classList.remove('show');
      }, 4000);
    }, 1500);
  });

  /* ── Login button modal-style interaction ── */
  document.getElementById('loginBtn').addEventListener('click', () => {
    showToast('🔐 पोर्टल लॉगिन जल्द आएगा! | Coming Soon');
  });

  /* ── Floating chat ── */
  document.getElementById('chatBubble').addEventListener('click', () => {
    showToast('💬 हमारे ऑपरेटर से जुड़ रहे हैं... | Connecting you...');
  });

  /* ── Toast notification ── */
  function showToast(msg) {
    let toast = document.getElementById('toastMsg');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toastMsg';
      toast.style.cssText = `
        position:fixed; bottom:90px; left:50%; transform:translateX(-50%);
        background:#1e293b; color:white; padding:12px 24px;
        border-radius:50px; font-size:14px; font-weight:600;
        box-shadow:0 8px 32px rgba(0,0,0,0.3); z-index:9999;
        border:1px solid rgba(255,255,255,0.1);
        animation:toastIn 0.3s ease;
        font-family:'Baloo 2','Noto Sans Devanagari',sans-serif;
        white-space:nowrap;
      `;
      document.body.appendChild(toast);
      const ks = document.createElement('style');
      ks.textContent = `@keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(12px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}`;
      document.head.appendChild(ks);
    }
    toast.textContent = msg;
    toast.style.display = 'block';
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => (toast.style.display = 'none'), 3000);
  }

  /* ── Phone mockup tilt on mouse move ── */
  const phoneMockup = document.getElementById('phoneMockup');
  if (phoneMockup) {
    phoneMockup.addEventListener('mousemove', (e) => {
      const rect = phoneMockup.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      phoneMockup.querySelector('.phone-frame').style.transform =
        `perspective(600px) rotateY(${x * 16}deg) rotateX(${-y * 10}deg)`;
    });
    phoneMockup.addEventListener('mouseleave', () => {
      phoneMockup.querySelector('.phone-frame').style.transform =
        'perspective(600px) rotateY(0deg) rotateX(0deg)';
    });
    phoneMockup.querySelector('.phone-frame').style.transition = 'transform 0.2s ease';
  }

  /* ── Navbar smooth active on click ── */
  navLinkEls.forEach(link => {
    link.addEventListener('click', () => {
      navLinkEls.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  /* ── Hero image parallax ── */
  const heroImg = document.getElementById('heroImg');
  if (heroImg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      heroImg.style.transform = `translateY(${scrolled * 0.1}px)`;
    });
  }

  console.log('🌅 सूर्यपुरा ग्राम विकास पोर्टल — Loaded Successfully');
});
