// Mobile menu
const btn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
if (btn) {
  btn.addEventListener('click', () => {
    const o = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', o);
  });
}

// Footer year
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

// Skill bars animate when visible
const bars = document.querySelectorAll('.bar span');
if (bars.length) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.w + '%';
      io.unobserve(e.target);
    }
  }), { threshold: .4 });
  bars.forEach(b => io.observe(b));
}

// Project filter
document.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.filters button').forEach(x => x.classList.remove('on'));
  b.classList.add('on');
  document.querySelectorAll('.project').forEach(p => {
    p.style.display = (b.dataset.filter === 'all' || p.dataset.cat === b.dataset.filter) ? '' : 'none';
  });
}));

// Contact form validation
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    const set = (id, msg) => {
      form.querySelector(`[data-for="${id}"]`).textContent = msg;
      if (msg) ok = false;
    };
    set('name', form.name.value.trim() ? '' : 'Enter your name.');
    set('email', /^\S+@\S+\.\S+$/.test(form.email.value) ? '' : 'Enter a valid email address.');
    set('message', form.message.value.trim().length >= 10 ? '' : 'Write at least 10 characters.');
    document.getElementById('ok').style.display = ok ? 'block' : 'none';
    if (ok) form.reset();
  });
}

// Button ripple effect
document.querySelectorAll('.btn, .filters button, .menu-btn').forEach(el => {
  el.addEventListener('click', e => {
    const r = el.getBoundingClientRect();
    const d = Math.max(r.width, r.height);
    const s = document.createElement('span');
    s.className = 'ripple';
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    el.appendChild(s);
    setTimeout(() => s.remove(), 600);
  });
});

// Scroll reveal for sections below the hero
const revealItems = document.querySelectorAll('main section:not(:first-of-type) .container');
if (revealItems.length) {
  const ro = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('show');
      ro.unobserve(e.target);
    }
  }), { threshold: .15 });
  revealItems.forEach(el => { el.classList.add('reveal'); ro.observe(el); });
}