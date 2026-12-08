/* ------------------------------------------------------------------
   LIVE DEMO LINKS: paste each deployed demo URL here.
   Leave a link as "" and its button shows "Demo coming soon".
------------------------------------------------------------------- */
const DEMO_LINKS = {
  simclr:    "https://huggingface.co/spaces/Elshaday/Lumen_xray",
  sentiment: "",
  ner:       "https://huggingface.co/spaces/Elshaday/AmharicNER",
  rag:       "https://rag-demogit-ybxqge27jbiccu4efvgtcn.streamlit.app/",
  news:      "",
  youtube:   "",
  asr:       "",
  afar:      "",
};

document.querySelectorAll('.project-demo-link').forEach(a => {
  const url = DEMO_LINKS[a.dataset.demo];
  if (url) { a.href = url; return; }
  a.classList.add('is-soon');
  a.removeAttribute('target');
  a.setAttribute('aria-disabled', 'true');
  a.innerHTML = 'Demo coming soon';
  a.addEventListener('click', e => e.preventDefault());
});

const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
toggle?.addEventListener('click', () => {
  const isOpen = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    links.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  });
});
document.getElementById('year').textContent = new Date().getFullYear();
document.querySelectorAll('.section-heading,.project-item,.publication,.hero-card,.education>div,.contact-inner').forEach(el=>el.classList.add('rv'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
document.querySelectorAll('.project-item,.hero-card,.publication').forEach(el=>el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')}));


/* ===== INTERACTIVITY ADD-ON (no content changes) ===== */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover)').matches;

  // scroll progress bar
  const bar = document.createElement('div'); bar.className = 'scroll-progress'; document.body.prepend(bar);
  addEventListener('scroll', () => {
    bar.style.width = (scrollY / (document.documentElement.scrollHeight - innerHeight) * 100) + '%';
  }, { passive: true });

  // active nav link while scrolling
  const navA = [...document.querySelectorAll('.nav-links a:not(.nav-contact)')];
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) navA.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  navA.forEach(a => { const s = document.querySelector(a.getAttribute('href')); s && spy.observe(s); });

  if (!fine || reduce) return;

  // soft cursor glow
  const g = document.createElement('div'); g.className = 'cursor-glow'; document.body.append(g);
  addEventListener('pointermove', e => { g.style.left = e.clientX + 'px'; g.style.top = e.clientY + 'px'; });

  // hero card 3D tilt
  const card = document.querySelector('.hero-card');
  if (card) {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
    });
    card.addEventListener('pointerleave', () => card.style.transform = '');
  }

  // magnetic buttons
  document.querySelectorAll('.button, .contact-email').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .15}px, ${(e.clientY - r.top - r.height / 2) * .25}px)`;
    });
    b.addEventListener('pointerleave', () => b.style.transform = '');
  });
})();
