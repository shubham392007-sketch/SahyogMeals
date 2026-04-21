/* ===== COUNTER ANIMATION ===== */
class Counter {
  constructor(element) {
    this.element = element;
    this.target = parseInt(element.dataset.target) || 0;
    this.duration = parseInt(element.dataset.duration) || 2000;
    this.current = 0;
    this.isAnimating = false;
  }

  animate() {
    if (this.isAnimating) return;
    
    this.isAnimating = true;
    const increment = this.target / (this.duration / 16);
    const startTime = Date.now();

    const update = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / this.duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuad = progress < 0.5 
        ? 2 * progress * progress 
        : -1 + (4 - 2 * progress) * progress;
      
      this.current = Math.floor(this.target * easeOutQuad);
      this.updateDisplay();

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        this.current = this.target;
        this.updateDisplay();
        this.isAnimating = false;
      }
    };

    requestAnimationFrame(update);
  }

  updateDisplay() {
    const formatted = this.formatNumber(this.current);
    this.element.textContent = formatted;
  }

  formatNumber(num) {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toLocaleString();
  }
}

/* ===== INITIALIZE COUNTERS ===== */
const counters = [];

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counter = counters.find(c => c.element === entry.target);
      if (counter && !counter.isAnimating) {
        counter.animate();
      }
      counterObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.5
});

document.querySelectorAll('[data-target]').forEach(el => {
  const counter = new Counter(el);
  counters.push(counter);
  counterObserver.observe(el);
});

/* ===== EXPORT FOR TESTING ===== */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Counter;
}
