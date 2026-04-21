/* ===== SCROLL REVEAL ANIMATIONS ===== */
class ScrollReveal {
  constructor() {
    this.observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px'
    };
    this.observer = new IntersectionObserver(this.handleIntersection.bind(this), this.observerOptions);
  }

  handleIntersection(entries) {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.style.animationPlayState = 'running';
        }, delay);
      }
    });
  }

  observe() {
    document.querySelectorAll('[data-animate]').forEach((el) => {
      const animation = el.dataset.animate;
      el.classList.add(animation);
      el.style.animationPlayState = 'paused';
      el.style.animationFillMode = 'forwards';
      this.observer.observe(el);
    });
  }

  unobserve(element) {
    this.observer.unobserve(element);
  }

  observeAll() {
    this.observe();
  }
}

/* ===== PARALLAX SCROLL EFFECT ===== */
class ParallaxScroll {
  constructor() {
    this.elements = document.querySelectorAll('[data-parallax]');
    this.handleScroll = this.handleScroll.bind(this);
    this.isActive = this.elements.length > 0;
    
    if (this.isActive) {
      window.addEventListener('scroll', this.handleScroll);
    }
  }

  handleScroll() {
    this.elements.forEach(el => {
      const scrollY = window.scrollY;
      const speed = parseFloat(el.dataset.parallax) || 0.5;
      const yPos = scrollY * speed;
      el.style.transform = `translateY(${yPos}px)`;
    });
  }

  destroy() {
    if (this.isActive) {
      window.removeEventListener('scroll', this.handleScroll);
    }
  }
}

/* ===== STAGGER ANIMATION FOR LISTS ===== */
const staggerElements = document.querySelectorAll('[data-stagger]');
staggerElements.forEach((container) => {
  const children = container.querySelectorAll(':scope > *');
  const staggerDelay = parseFloat(container.dataset.stagger) || 0.1;
  
  children.forEach((child, index) => {
    child.style.setProperty('--stagger-delay', `${index * staggerDelay}s`);
    child.style.animation = `fadeInUp 0.6s ease-out forwards var(--stagger-delay)`;
  });
});

/* ===== FADE IN ON SCROLL ===== */
const fadeInElements = document.querySelectorAll('.fade-in-scroll');
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      fadeObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1
});

fadeInElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  fadeObserver.observe(el);
});

/* ===== INITIALIZE ===== */
const scrollReveal = new ScrollReveal();
scrollReveal.observeAll();

const parallax = new ParallaxScroll();

/* ===== CLEANUP ===== */
window.addEventListener('beforeunload', () => {
  parallax.destroy();
});

/* ===== EXPORT FOR USE ===== */
window.ScrollReveal = ScrollReveal;
window.ParallaxScroll = ParallaxScroll;
