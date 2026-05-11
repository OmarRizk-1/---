

// NAV SCROLL
window.addEventListener('scroll', () => {
  document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 60);
});

// MOBILE MENU
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

// COUNT UP
function countUp(id, target, suffix='') {
  const el = document.getElementById(id);
  if (!el) return;
  let current = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { el.textContent = target + suffix; clearInterval(timer); return; }
    el.textContent = Math.floor(current) + suffix;
  }, 25);
}
setTimeout(() => {
  countUp('c1', 500, '+');
  countUp('c2', 10, '+');
  countUp('c3', 20, '+');
}, 800);

// SCROLL REVEAL
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis'); });
}, { threshold: 0.1 });
document.querySelectorAll('.rev, .rev-r, .rev-l').forEach(el => obs.observe(el));

// FORM SUBMIT
function submitForm() {
  const inputs = document.querySelectorAll('.contact-form input, .contact-form textarea, .contact-form select');
  let name = inputs[0].value || 'عميل';
  let phone = inputs[1].value || '';
  let from = inputs[2].value || '';
  let to = inputs[3].value || '';
  const msg = `مرحباً، أريد الاستفسار عن خدمة نقل العفش\nالاسم: ${name}\nالجوال: ${phone}\nمن: ${from}\nإلى: ${to}`;
  window.open(`https://wa.me/966500000000?text=${encodeURIComponent(msg)}`, '_blank');
}
