/* ========== script.js ========== */
(function() {
  // Theme switcher
  const themeStyle = document.getElementById('theme-style');
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle && themeStyle) {
    const currentTheme = localStorage.getItem('nexusai-theme') || 'light';
    if (currentTheme === 'dark') {
      themeStyle.href = 'theme-dark.css';
    }
    themeToggle.addEventListener('click', () => {
      if (themeStyle.href.includes('theme-light.css')) {
        themeStyle.href = 'theme-dark.css';
        localStorage.setItem('nexusai-theme', 'dark');
      } else {
        themeStyle.href = 'theme-light.css';
        localStorage.setItem('nexusai-theme', 'light');
      }
    });
  }

  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    // Back to top button
    const backBtn = document.getElementById('backToTop');
    if (backBtn) {
      backBtn.classList.toggle('visible', window.scrollY > 400);
    }
  });

  // Hamburger menu
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // Scroll reveal
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
  revealElements.forEach(el => observer.observe(el));

  // Counter animation
  const statNumbers = document.querySelectorAll('.stat-number');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'));
        if (target && !el.classList.contains('counted')) {
          el.classList.add('counted');
          let count = 0;
          const increment = target / 40;
          const timer = setInterval(() => {
            count += increment;
            if (count >= target) {
              el.textContent = target;
              clearInterval(timer);
            } else {
              el.textContent = Math.floor(count);
            }
          }, 20);
        }
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  statNumbers.forEach(el => counterObserver.observe(el));

  // Testimonial slider
  const track = document.getElementById('testimonialTrack');
  const prev = document.getElementById('testimonialPrev');
  const next = document.getElementById('testimonialNext');
  if (track && prev && next) {
    let index = 0;
    const cards = track.children;
    const total = cards.length;
    function updateSlide() {
      track.style.transform = `translateX(-${index * 100}%)`;
    }
    prev.addEventListener('click', () => {
      index = (index - 1 + total) % total;
      updateSlide();
    });
    next.addEventListener('click', () => {
      index = (index + 1) % total;
      updateSlide();
    });
  }

  // FAQ accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      item.classList.toggle('active');
      // Close others
      faqItems.forEach(other => {
        if (other !== item) other.classList.remove('active');
      });
    });
  });

  // Pricing toggle
  const pricingBtns = document.querySelectorAll('.pricing-toggle-btn');
  const pricingPrices = document.querySelectorAll('.pricing-price');
  if (pricingBtns.length && pricingPrices.length) {
    pricingBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        pricingBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const period = btn.dataset.period;
        pricingPrices.forEach(price => {
          const monthly = price.dataset.monthly;
          const yearly = price.dataset.yearly;
          if (period === 'yearly' && yearly) {
            price.innerHTML = yearly + '<span>/yr</span>';
          } else if (period === 'monthly' && monthly) {
            price.innerHTML = monthly + '<span>/mo</span>';
          }
        });
      });
    });
  }

  // Products filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');
  if (filterBtns.length && productCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        productCards.forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // Product modals
  const modalTriggers = document.querySelectorAll('.open-modal');
  const modals = document.querySelectorAll('.product-modal');
  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const modalId = trigger.dataset.modal;
      const modal = document.getElementById(modalId);
      if (modal) modal.classList.add('active');
    });
  });
  modals.forEach(modal => {
    modal.querySelector('.product-modal__close').addEventListener('click', () => {
      modal.classList.remove('active');
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('active');
    });
  });

  // Contact form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      if (name && email) {
        alert(`Thank you, ${name}! We'll get back to you at ${email}.`);
        contactForm.reset();
      } else {
        alert('Please fill in all required fields.');
      }
    });
  }

  // Newsletter
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      if (emailInput.value.trim()) {
        alert('Subscribed! Welcome aboard.');
        emailInput.value = '';
      }
    });
  }

  // Back to top button
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Hero canvas particles
  const canvas = document.getElementById('heroCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;
    function resizeCanvas() {
      const hero = document.getElementById('hero');
      if (hero) {
        canvas.width = hero.offsetWidth;
        canvas.height = hero.offsetHeight;
      }
    }
    function createParticles() {
      const count = Math.min(Math.floor((canvas.width * canvas.height) / 16000), 80);
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          radius: Math.random() * 2 + 1,
          opacity: Math.random() * 0.4 + 0.1,
        });
      }
    }
    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -20) p.x = canvas.width + 20;
        if (p.x > canvas.width + 20) p.x = -20;
        if (p.y < -20) p.y = canvas.height + 20;
        if (p.y > canvas.height + 20) p.y = -20;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(94,234,212,${p.opacity})`;
        ctx.fill();
      });
      // connect lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(96,165,250,${0.15 * (1 - dist / 140)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animationId = requestAnimationFrame(drawParticles);
    }
    window.addEventListener('resize', () => {
      resizeCanvas();
      createParticles();
    });
    resizeCanvas();
    createParticles();
    drawParticles();
  }
})();