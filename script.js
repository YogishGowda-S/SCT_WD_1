// ============================================
// 1) SCROLL-TRIGGERED NAV STYLE CHANGE
// ============================================
const nav = document.getElementById('siteNav');
const SCROLL_THRESHOLD = 40;

function handleNavScroll(){
  if (window.scrollY > SCROLL_THRESHOLD){
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleNavScroll);
handleNavScroll();

// ============================================
// 2) MOBILE MENU TOGGLE
// ============================================
const toggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navCtaBtn = document.querySelector('.nav-cta');

toggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navCtaBtn.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navCtaBtn.classList.remove('open');
  });
});

// ============================================
// 3) SCROLL-SPY — highlight the nav link for the
//    section currently in view
// ============================================
const sections = document.querySelectorAll('section[id], header[id]');
const navItems = document.querySelectorAll('.nav-links a[data-nav]');

const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      const id = entry.target.getAttribute('id');
      navItems.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-45% 0px -45% 0px' }); // trigger when section is near screen center

sections.forEach(section => spyObserver.observe(section));

// ============================================
// 4) SCROLL-REVEAL ANIMATIONS
//    Elements with .reveal fade/slide in once visible
// ============================================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target); // animate once only
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ============================================
// 5) ANIMATED STAT COUNTERS
//    Counts up from 0 to data-count once the stats
//    row scrolls into view
// ============================================
const statEls = document.querySelectorAll('.stat-num');

function animateCount(el){
  const target = parseInt(el.getAttribute('data-count'), 10);
  const duration = 1400; // ms
  const start = performance.now();

  function tick(now){
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const value = Math.floor(eased * target);
    el.textContent = value.toLocaleString();
    if (progress < 1){
      requestAnimationFrame(tick);
    } else {
      el.textContent = target.toLocaleString();
    }
  }
  requestAnimationFrame(tick);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      statEls.forEach(animateCount);
      statsObserver.disconnect(); // only run once
    }
  });
}, { threshold: 0.4 });

const statsRow = document.querySelector('.stats');
if (statsRow) statsObserver.observe(statsRow);