const jobs = [...document.querySelectorAll('details')];
const toggle = document.querySelector('.heading button');

function updateToggle() {
  const expanded = jobs.every(job => job.open);
  toggle.textContent = expanded ? 'Collapse all' : 'Expand all';
  toggle.classList.toggle('collapse', expanded);
}

toggle.hidden = false;
jobs.forEach(job => job.addEventListener('toggle', updateToggle));
toggle.addEventListener('click', () => {
  const expand = jobs.some(job => !job.open);
  jobs.forEach(job => job.open = expand);
});
updateToggle();

const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash));
const header = document.querySelector('header');

function highlightSection() {
  const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const threshold = header.offsetHeight + 80;
  const current = bottom ? links.length - 1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top <= threshold);
  links.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
highlightSection();

document.querySelectorAll('[data-case]').forEach(button => {
  const dialog = document.getElementById(button.dataset.case);
  button.hidden = false;
  button.addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
});
