(() => {
  const articlesPerPage = 5;
  const cards = [...document.querySelectorAll('.article-card')];
  const filters = [...document.querySelectorAll('.filter-btn')];
  const pagination = document.querySelector('#article-pagination');
  const pageNumbers = document.querySelector('#page-numbers');
  const status = document.querySelector('#pagination-status');
  const filtersGroup = document.querySelector('#article-filters');
  const activeStyle = filters[0].className;
  const inactiveStyle = filters[1].className;
  let source = 'all';
  let currentPage = 1;

  function render(focusPage = false) {
    const matching = cards.filter((card) => source === 'all' || card.dataset.source === source);
    const totalPages = Math.max(1, Math.ceil(matching.length / articlesPerPage));
    const start = (currentPage - 1) * articlesPerPage;
    const visible = new Set(matching.slice(start, start + articlesPerPage));

    const finalRow = visible.size % 3 === 2 ? new Set([...visible].slice(-2)) : new Set();
    for (const card of cards) {
      card.hidden = !visible.has(card);
      card.toggleAttribute('data-last-row-item', finalRow.has(card));
    }

    const spanish = document.documentElement.lang === 'es';
    const count = spanish
      ? `${matching.length} ${matching.length === 1 ? 'artículo' : 'artículos'}`
      : `${matching.length} ${matching.length === 1 ? 'article' : 'articles'}`;
    const pageLabel = spanish ? `Página ${currentPage} de ${totalPages}` : `Page ${currentPage} of ${totalPages}`;
    status.textContent = totalPages > 1 ? `${pageLabel} · ${count}` : count;
    pagination.setAttribute('aria-label', spanish ? 'Páginas de artículos' : 'Article pages');
    filtersGroup.setAttribute('aria-label', spanish ? 'Filtrar artículos por fuente' : 'Filter articles by source');
    pageNumbers.hidden = totalPages <= 1;
    pageNumbers.replaceChildren();
    document.querySelector('#articles-grid').dataset.lastRow = String(visible.size % 3);

    for (let page = 1; page <= totalPages; page++) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'page-button';
      button.textContent = String(page);
      button.setAttribute('aria-label', spanish ? `Página ${page}` : `Page ${page}`);
      if (page === currentPage) button.setAttribute('aria-current', 'page');
      button.addEventListener('click', () => {
        currentPage = page;
        render(true);
      });
      pageNumbers.append(button);
      if (focusPage && page === currentPage) button.focus({ preventScroll: true });
    }
  }

  for (const filter of filters) {
    filter.addEventListener('click', () => {
      source = filter.dataset.filter;
      currentPage = 1;
      for (const button of filters) {
        button.className = button === filter ? activeStyle : inactiveStyle;
        button.setAttribute('aria-pressed', String(button === filter));
      }
      render();
    });
  }

  document.addEventListener('workbench:language', () => render());
  render();
})();
