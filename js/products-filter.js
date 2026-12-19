/**
 * Category filter pills for products.html (ES2022+, zero inline handlers)
 */
function initProductsFilter() {
  const buttons = document.querySelectorAll('.products-filter-btn');
  const cards = document.querySelectorAll('.catalog-product-card');
  const legacyHeading = document.getElementById('legacy-series-block');
  if (!buttons.length || !cards.length) return;

  const applyFilter = (category) => {
    buttons.forEach((btn) => {
      const active = btn.dataset.filter === category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    cards.forEach((card) => {
      const cats = (card.dataset.categories || '').split(/\s+/);
      const show = category === 'all' || cats.includes(category);
      card.hidden = !show;
    });

    if (legacyHeading) {
      const anyLegacyVisible = Array.from(
        legacyHeading.querySelectorAll('.catalog-product-card')
      ).some((el) => !el.hidden);
      legacyHeading.hidden = !anyLegacyVisible;
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter || 'all'));
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initProductsFilter, { once: true });
} else {
  initProductsFilter();
}
