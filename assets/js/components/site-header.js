/**
 * Componente modular de Header Institucional CINF USS.
 * Soporta dos variantes desde una sola fuente de verdad:
 *  - "minimal": 76px sticky, solo logotipo oficial USS (portada).
 *  - "full": 68px sticky, navegación completa en una fila, dropdowns accesibles
 *            por hover y teclado (:focus-within), WhatsApp, Portal GEX y drawer móvil.
 *
 * Archivo: assets/js/components/site-header.js
 */

import { SITE_CONFIG } from '../config/site.config.js';
import { escapeHtml, externalAttrs, extractPageSlug } from '../utils/dom.js';
import { SHELL_ICONS } from '../utils/icons.js';

/**
 * Determina qué grupo de navegación corresponde a la ruta actual.
 * Prioriza coincidencia directa del enlace padre; si no existe, busca en sus hijos.
 *
 * @param {string} currentSlug
 * @returns {number} Índice del grupo activo o -1
 */
function findActiveGroupIndex(currentSlug) {
  const groups = SITE_CONFIG.navigation;

  // Último enlace padre que coincida (ej. service.html tiene Acreditación y Cursos; se prioriza Cursos)
  let directIndex = -1;
  groups.forEach((group, index) => {
    if (!group.external && extractPageSlug(group.href) === currentSlug) {
      directIndex = index;
    }
  });
  if (directIndex !== -1) return directIndex;

  return groups.findIndex((group) =>
    (group.children || []).some(
      (child) => !child.external && extractPageSlug(child.href) === currentSlug
    )
  );
}

/**
 * Renderiza el contenido de un enlace con prefijo en negrita opcional.
 *
 * @param {{ strongPrefix?: string, label: string }} item
 * @returns {string}
 */
function renderLinkLabel(item) {
  const prefix = item.strongPrefix ? `<strong>${escapeHtml(item.strongPrefix)}</strong>` : '';
  return `${prefix}${escapeHtml(item.label)}`;
}

/**
 * Renderiza la variante minimalista de portada (76px, solo logo oficial USS).
 *
 * @param {HTMLElement} headerEl
 */
function renderMinimalHeader(headerEl) {
  headerEl.className = 'cinf-header cinf-header--minimal';
  headerEl.innerHTML = `
    <div class="cinf-header__minimal-wrap">
      <a
        href="/"
        class="cinf-header__minimal-brand"
        title="${escapeHtml(SITE_CONFIG.brand.name)}"
        aria-label="${escapeHtml(SITE_CONFIG.brand.name)}, volver al inicio"
      >
        <img
          src="${escapeHtml(SITE_CONFIG.brand.logoUss)}"
          alt="${escapeHtml(SITE_CONFIG.brand.university)}"
          width="851"
          height="293"
        />
      </a>
    </div>
  `;
}

/**
 * Renderiza la variante completa para páginas interiores + drawer móvil accesible.
 *
 * @param {HTMLElement} headerEl
 */
function renderFullHeader(headerEl) {
  const currentSlug = extractPageSlug(window.location.pathname);
  const activeIndex = findActiveGroupIndex(currentSlug);
  const { brand, contact, navigation, socials } = SITE_CONFIG;

  const desktopItemsHtml = navigation
    .map((group, idx) => {
      const hasChildren = Array.isArray(group.children) && group.children.length > 0;
      const isCurrent = idx === activeIndex;
      const itemClasses = [
        'cinf-nav__item',
        hasChildren ? 'cinf-nav__item--dropdown' : '',
        isCurrent ? 'is-current' : '',
      ]
        .filter(Boolean)
        .join(' ');

      const currentAttr =
        !group.external && extractPageSlug(group.href) === currentSlug
          ? ' aria-current="page"'
          : '';

      const dropdownHtml = hasChildren
        ? `<ul class="cinf-nav__dropdown">${group.children
            .map((child) => {
              const childCurrent =
                !child.external && extractPageSlug(child.href) === currentSlug
                  ? ' aria-current="page"'
                  : '';
              return `<li><a class="cinf-nav__dropdown-link" href="${escapeHtml(child.href)}"${externalAttrs(child.external)}${childCurrent}>${renderLinkLabel(child)}</a></li>`;
            })
            .join('')}</ul>`
        : '';

      return `
        <li class="${itemClasses}">
          <a class="cinf-nav__link" href="${escapeHtml(group.href)}"${externalAttrs(group.external)}${currentAttr}>
            ${escapeHtml(group.label)}
          </a>
          ${dropdownHtml}
        </li>
      `;
    })
    .join('');

  const mobileItemsHtml = navigation
    .map((group, idx) => {
      const hasChildren = Array.isArray(group.children) && group.children.length > 0;
      const isCurrent = idx === activeIndex;
      const subId = `cinf-drawer-sub-${idx}`;

      const subListHtml = hasChildren
        ? `<ul class="cinf-drawer__sublist" id="${subId}" hidden>${group.children
            .map(
              (child) =>
                `<li><a class="cinf-drawer__sublink" href="${escapeHtml(child.href)}"${externalAttrs(child.external)}>${renderLinkLabel(child)}</a></li>`
            )
            .join('')}</ul>`
        : '';

      const expandBtnHtml = hasChildren
        ? `<button type="button" class="cinf-drawer__expand" aria-expanded="false" aria-controls="${subId}" aria-label="Desplegar submenú de ${escapeHtml(group.label)}">${SHELL_ICONS.chevronRight}</button>`
        : '';

      return `
        <li class="cinf-drawer__item${isCurrent ? ' is-current' : ''}">
          <div class="cinf-drawer__row">
            <a class="cinf-drawer__link" href="${escapeHtml(group.href)}"${externalAttrs(group.external)}>${escapeHtml(group.label)}</a>
            ${expandBtnHtml}
          </div>
          ${subListHtml}
        </li>
      `;
    })
    .join('');

  const socialHtml = socials
    .map(
      (net) =>
        `<a href="${escapeHtml(net.href)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(net.label)}" title="${escapeHtml(net.label)}">${SHELL_ICONS[net.id] || ''}</a>`
    )
    .join('');

  headerEl.className = 'cinf-header cinf-header--full';
  headerEl.innerHTML = `
    <div class="cinf-header__inner">
      <div class="cinf-header__left">
        <a href="/" class="cinf-header__brand" aria-label="${escapeHtml(brand.name)}, ir al inicio">
          <img src="${escapeHtml(brand.logoCinf)}" alt="${escapeHtml(brand.name)}" width="210" height="42" />
        </a>
        <span class="cinf-header__divider" aria-hidden="true"></span>
        <nav class="cinf-nav" aria-label="Navegación principal">
          <ul class="cinf-nav__list">${desktopItemsHtml}</ul>
        </nav>
      </div>
      <div class="cinf-header__actions">
        <a
          class="cinf-header__wa"
          href="${escapeHtml(contact.whatsappUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          title="Escribir al WhatsApp oficial CINF"
          aria-label="WhatsApp CINF ${escapeHtml(contact.whatsappDisplay)}"
        >
          <span class="cinf-header__wa-icon">${SHELL_ICONS.whatsapp}</span>
          <span class="cinf-header__wa-text">
            <span class="cinf-header__wa-label">WhatsApp CINF</span>
            <span class="cinf-header__wa-number">${escapeHtml(contact.whatsappDisplay)}</span>
          </span>
        </a>
        <a href="/gex" class="cinf-header__portal" title="Ingresar al Portal GEX">Portal GEX</a>
        <button
          type="button"
          class="cinf-header__toggle"
          data-drawer-open
          aria-expanded="false"
          aria-controls="cinf-mobile-drawer"
          aria-label="Abrir menú de navegación"
        >
          ${SHELL_ICONS.menu}
        </button>
      </div>
    </div>
  `;

  // Drawer móvil y backdrop montados como hermanos directos del body para evitar problemas de stacking context con sticky
  const existingBackdrop = document.getElementById('cinf-drawer-backdrop');
  const existingDrawer = document.getElementById('cinf-mobile-drawer');
  if (existingBackdrop) existingBackdrop.remove();
  if (existingDrawer) existingDrawer.remove();

  const backdrop = document.createElement('div');
  backdrop.id = 'cinf-drawer-backdrop';
  backdrop.className = 'cinf-drawer-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');

  const drawer = document.createElement('aside');
  drawer.id = 'cinf-mobile-drawer';
  drawer.className = 'cinf-drawer';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-modal', 'true');
  drawer.setAttribute('aria-label', 'Menú de navegación');
  drawer.setAttribute('aria-hidden', 'true');
  drawer.innerHTML = `
    <div class="cinf-drawer__head">
      <a href="/" class="cinf-drawer__logo" aria-label="${escapeHtml(brand.name)}, volver al inicio">
        <img src="${escapeHtml(brand.logoCinf)}" alt="${escapeHtml(brand.name)}" width="170" height="34" />
      </a>
      <button type="button" class="cinf-drawer__close" data-drawer-close aria-label="Cerrar menú de navegación">
        ${SHELL_ICONS.close}
      </button>
    </div>
    <nav class="cinf-drawer__nav" aria-label="Menú móvil">
      <ul>${mobileItemsHtml}</ul>
    </nav>
    <div class="cinf-drawer__contact">
      <p class="cinf-drawer__contact-title">Contacto Oficial CINF USS</p>
      <ul class="cinf-drawer__contact-list">
        <li><strong>Campus Principal:</strong> ${escapeHtml(contact.campusAddress)}</li>
        <li><strong>Sede Chiclayo:</strong> ${escapeHtml(contact.chiclayoAddress)}</li>
        <li>
          <a href="${escapeHtml(contact.whatsappUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(contact.whatsappDisplay)}</a>
          &bull;
          <a href="${escapeHtml(contact.phoneHref)}">${escapeHtml(contact.phoneDisplay)}</a>
        </li>
        <li><a href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a></li>
        <li>${escapeHtml(contact.scheduleLong)}</li>
      </ul>
    </div>
    <div class="cinf-drawer__social">${socialHtml}</div>
  `;

  document.body.append(backdrop, drawer);

  bindFullHeaderEvents(headerEl, drawer, backdrop);
}

/**
 * Conecta sombra al hacer scroll, apertura/cierre del drawer móvil,
 * acordeón de submenús y cierre accesible con tecla Escape.
 *
 * @param {HTMLElement} headerEl
 * @param {HTMLElement} drawer
 * @param {HTMLElement} backdrop
 */
function bindFullHeaderEvents(headerEl, drawer, backdrop) {
  const toggleBtn = headerEl.querySelector('[data-drawer-open]');
  const closeBtn = drawer.querySelector('[data-drawer-close]');
  const expandBtns = Array.from(drawer.querySelectorAll('.cinf-drawer__expand'));

  const syncScrollState = () => {
    headerEl.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', syncScrollState, { passive: true });
  syncScrollState();

  const openDrawer = () => {
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('cinf-drawer-open');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
    if (closeBtn) closeBtn.focus();
  };

  const closeDrawer = ({ returnFocus = false } = {}) => {
    if (!drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('cinf-drawer-open');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', 'false');
      if (returnFocus) toggleBtn.focus();
    }
  };

  if (toggleBtn) {
    toggleBtn.addEventListener('click', openDrawer);
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => closeDrawer({ returnFocus: true }));
  }

  backdrop.addEventListener('click', () => closeDrawer({ returnFocus: true }));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeDrawer({ returnFocus: true });
    }
  });

  // Acordeón de submenús móviles (solo uno abierto a la vez)
  expandBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      const panel = targetId ? document.getElementById(targetId) : null;
      if (!panel) return;

      const isExpanded = btn.getAttribute('aria-expanded') === 'true';

      expandBtns.forEach((other) => {
        if (other !== btn) {
          other.setAttribute('aria-expanded', 'false');
          const otherPanel = document.getElementById(other.getAttribute('aria-controls') || '');
          if (otherPanel) otherPanel.hidden = true;
        }
      });

      btn.setAttribute('aria-expanded', String(!isExpanded));
      panel.hidden = isExpanded;
    });
  });
}

/**
 * Monta el header institucional según el atributo data-cinf-header.
 */
export function mountSiteHeader() {
  const headerEl = document.querySelector('[data-cinf-header]');
  if (!headerEl) return;

  const variant = headerEl.getAttribute('data-cinf-header') || 'full';
  if (variant === 'minimal') {
    renderMinimalHeader(headerEl);
  } else {
    renderFullHeader(headerEl);
  }
}
