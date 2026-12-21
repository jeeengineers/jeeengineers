/**
 * Category filter pills for blog.html (ES2022+, zero inline handlers)
 */
function initBlogFilter() {
  const buttons = document.querySelectorAll('.blog-filter-btn');
  const cards = document.querySelectorAll('.blog-grid-item');
  if (!buttons.length || !cards.length) return;

  const applyFilter = (category) => {
    buttons.forEach((btn) => {
      const active = btn.dataset.filter === category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    cards.forEach((card) => {
      const cats = (card.dataset.category || '').split(/\s+/);
      card.hidden = !(category === 'all' || cats.includes(category));
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter || 'all'));
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBlogFilter, { once: true });
} else {
  initBlogFilter();
}
