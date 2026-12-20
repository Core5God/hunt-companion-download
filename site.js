'use strict';
const tabs = [...document.querySelectorAll('[role="tab"]')];
function activate(tab) {
  for (const item of tabs) {
    const active = item === tab;
    item.tabIndex = active ? 0 : -1;
    item.setAttribute('aria-selected', String(active));
    document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
  }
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
activate(tabs[0]);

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
