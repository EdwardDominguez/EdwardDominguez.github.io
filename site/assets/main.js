'use strict';
// Progressive enhancement: all content remains available without JavaScript.
const filters = document.querySelector('#filters');
const cards = [...document.querySelectorAll('[data-category]')];
const status = document.querySelector('#filter-status');
if (filters && status && cards.length) {
  filters.hidden = false;
  filters.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-filter]');
    if (!button || !filters.contains(button)) return;
    const filter = button.dataset.filter;
    if (!['all', 'embedded', 'ai', 'research'].includes(filter)) return;
    for (const item of filters.querySelectorAll('button')) {
      item.setAttribute('aria-pressed', String(item === button));
    }
    let visible = 0;
    for (const card of cards) {
      card.hidden = filter !== 'all' && !card.dataset.category.split(' ').includes(filter);
      if (!card.hidden) visible += 1;
    }
    status.textContent = `Showing ${visible} project${visible === 1 ? '' : 's'}.`;
  });
}
