// ===== Loader =====
const loader = document.getElementById('loader');
const fill = document.getElementById('barFill');
document.body.classList.add('locked');
let p = 0;
const tick = setInterval(() => {
  p = Math.min(100, p + Math.random() * 18 + 6);
  fill.style.width = p + '%';
  if (p >= 100) {
    clearInterval(tick);
    setTimeout(() => {
      loader.classList.add('hide');
      document.body.classList.remove('locked');
    }, 350);
  }
}, 160);

// ===== Mobile menu =====
const menu = document.getElementById('menu');
document.getElementById('burger').addEventListener('click', () => menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

// ===== Reveal on scroll =====
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ===== Active nav link =====
const links = [...menu.querySelectorAll('a')];
const sections = links.map(a => document.querySelector(a.getAttribute('href')));
const spy = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => s && spy.observe(s));

// ===== Percakapan (disimpan di localStorage browser) =====
const form = document.getElementById('chatForm');
const list = document.getElementById('chatList');
const KEY = 'portfolio_chat';
const esc = (s) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function render() {
  let items = [];
  try { items = JSON.parse(localStorage.getItem(KEY)) || []; } catch (_) {}
  list.innerHTML = items.map(i => `<li><b>${esc(i.name)}</b>${esc(i.msg)}</li>`).join('');
}
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('cName').value.trim();
  const msg = document.getElementById('cMsg').value.trim();
  if (!name || !msg) return;
  let items = [];
  try { items = JSON.parse(localStorage.getItem(KEY)) || []; } catch (_) {}
  items.unshift({ name, msg });
  try { localStorage.setItem(KEY, JSON.stringify(items.slice(0, 30))); } catch (_) {}
  form.reset();
  render();
});
render();

document.getElementById('year').textContent = new Date().getFullYear();
