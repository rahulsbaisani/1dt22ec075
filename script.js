// ─── SCROLL REVEAL ───
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(r => observer.observe(r));

// ─── STAGGERED CHILDREN REVEAL ───
document.querySelectorAll('.skills-grid, .exp-grid, .projects-grid, .cert-list').forEach(grid => {
  grid.querySelectorAll(':scope > *').forEach((child, i) => {
    child.style.transitionDelay = `${i * 0.08}s`;
  });
});

// ─── HERO TEXT ENTRANCE ───
const heroLeft = document.querySelector('.hero-left');
if (heroLeft) {
  heroLeft.style.opacity = '0';
  heroLeft.style.transform = 'translateY(20px)';
  heroLeft.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  setTimeout(() => {
    heroLeft.style.opacity = '1';
    heroLeft.style.transform = 'translateY(0)';
  }, 100);
}
