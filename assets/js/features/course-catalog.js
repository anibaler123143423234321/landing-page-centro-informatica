/**
 * Feature: Catálogo interactivo de cursos (filtros por categoría, búsqueda tolerante
 * a tildes y soporte de parámetros URL ?categoria= y ?search-input=).
 *
 * Archivo: assets/js/features/course-catalog.js
 */

import { normalizeText, prefersReducedMotion } from '../utils/dom.js';

export function initCourseCatalog() {
  const catalog = document.querySelector('[data-cinf-catalog]');
  if (!catalog) return;

  const courses = Array.from(catalog.querySelectorAll('[data-cinf-course]'));
  const filters = Array.from(document.querySelectorAll('[data-cinf-filter]'));
  const searchInput = document.querySelector('[data-cinf-search]');
  const counter = document.querySelector('[data-cinf-count]');
  const emptyState = document.querySelector('[data-cinf-empty]');
  const resetButton = document.querySelector('[data-cinf-reset]');

  if (counter && !counter.hasAttribute('aria-live')) {
    counter.setAttribute('aria-live', 'polite');
  }

  // Índice pre-normalizado una sola vez para evitar trabajo repetido en cada pulsación
  const indexedCourses = courses.map((element) => ({
    element,
    category: element.dataset.category || '',
    searchable: normalizeText(element.textContent),
  }));

  let activeCategory = 'todos';
  let activeQuery = '';

  const render = () => {
    let visible = 0;

    for (const item of indexedCourses) {
      const matchesCategory = activeCategory === 'todos' || item.category === activeCategory;
      const matchesQuery = !activeQuery || item.searchable.includes(activeQuery);
      const show = matchesCategory && matchesQuery;

      item.element.hidden = !show;
      if (show) visible += 1;
    }

    filters.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.cinfFilter === activeCategory));
    });

    if (counter) {
      counter.textContent =
        visible === 1
          ? 'Mostrando 1 curso'
          : `Mostrando ${visible} de ${courses.length} cursos`;
    }

    if (emptyState) {
      emptyState.hidden = visible > 0;
    }
  };

  filters.forEach((button) => {
    button.addEventListener('click', () => {
      activeCategory = button.dataset.cinfFilter || 'todos';
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      activeQuery = normalizeText(searchInput.value);
      render();
    });
  }

  if (resetButton) {
    resetButton.addEventListener('click', () => {
      activeCategory = 'todos';
      activeQuery = '';
      if (searchInput) searchInput.value = '';
      render();
    });
  }

  // Hidratación desde querystring (?categoria=...&search-input=...)
  const params = new URLSearchParams(window.location.search);
  const queryFromUrl = params.get('search-input');
  const categoryFromUrl = params.get('categoria');

  if (categoryFromUrl && filters.some((btn) => btn.dataset.cinfFilter === categoryFromUrl)) {
    activeCategory = categoryFromUrl;
  }

  if (queryFromUrl) {
    activeQuery = normalizeText(queryFromUrl);
    if (searchInput) searchInput.value = queryFromUrl;
  }

  render();

  if (queryFromUrl || categoryFromUrl) {
    catalog.scrollIntoView({
      block: 'start',
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }
}
