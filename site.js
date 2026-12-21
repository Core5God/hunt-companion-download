'use strict';
const tabs = [...document.querySelectorAll('[role="tab"]')];
const locale = document.getElementById('locale');
const alternate = new URL(locale.href);
function syncLocale() {
  const selected = tabs.find(tab => tab.getAttribute('aria-selected') === 'true');
  if (selected && selected !== tabs[0]) alternate.searchParams.set('view',selected.id.slice(0,-3));
  else alternate.searchParams.delete('view');
  alternate.hash = location.hash;
  locale.href = alternate.href;
}
function activate(tab) {
  for (const item of tabs) {
    const active = item === tab;
    item.tabIndex = active ? 0 : -1;
    item.setAttribute('aria-selected', String(active));
    document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
  }
  syncLocale();
}
for (const [i, tab] of tabs.entries()) {
  tab.addEventListener('click', () => activate(tab));
  tab.addEventListener('keydown', event => {
    const next = {ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const target = tabs[(next + tabs.length) % tabs.length];
    activate(target);
    target.focus();
  });
}
const initial = new URL(location.href).searchParams.get('view');
activate(tabs.find(tab => tab.id === initial + 'Tab') || tabs[0]);

const support = document.getElementById('support');
document.querySelector('[data-coffee]').addEventListener('click', () => support.showModal());
support.addEventListener('click', event => {
  if (event.target !== support) return;
  const box = support.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) support.close();
});
window.addEventListener('hashchange', syncLocale);

const viewer = document.getElementById('viewer');
const full = document.getElementById('full');
const caption = document.getElementById('caption');
for (const button of document.querySelectorAll('[data-view]')) {
  button.addEventListener('click', () => {
    full.src = './assets/' + button.dataset.view + '.webp';
    full.alt = caption.textContent = button.dataset.label;
    viewer.showModal();
  });
}
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });

function reveal(id) {
  const panel = document.getElementById(id);
  if (panel && panel.tagName === 'DETAILS') {
    panel.open = true;
    requestAnimationFrame(() => panel.scrollIntoView({block:'start'}));
  }
}
for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener('click', () => reveal(link.hash.slice(1)));
}
window.addEventListener('hashchange', () => reveal(location.hash.slice(1)));
reveal(location.hash.slice(1));
