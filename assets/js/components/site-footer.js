/**
 * Componente modular del Footer Institucional CINF USS.
 * Elimina más de 1,200 líneas de HTML duplicado en las 10 páginas del portal.
 *
 * Atributos soportados en <footer data-cinf-footer>:
 *  - data-wave="soft|white"   (onda gris #f8fafc para portada, onda blanca para interiores)
 *  - data-trademark="true"    (muestra línea única de marcas registradas en el pie)
 *
 * Archivo: assets/js/components/site-footer.js
 */

import { SITE_CONFIG } from '../config/site.config.js';
import { escapeHtml, externalAttrs } from '../utils/dom.js';
import { SHELL_ICONS } from '../utils/icons.js';

/**
 * Renderiza una lista de enlaces para columnas del footer.
 *
 * @param {readonly { label: string, href: string, external?: boolean }[]} items
 * @returns {string}
 */
function renderLinksList(items) {
  return items
    .map(
      (item) =>
        `<li><a href="${escapeHtml(item.href)}"${externalAttrs(item.external)}>${escapeHtml(item.label)}</a></li>`
    )
    .join('');
}

/**
 * Monta el footer institucional si existe el punto de anclaje [data-cinf-footer].
 */
export function mountSiteFooter() {
  const footerEl = document.querySelector('[data-cinf-footer]');
  if (!footerEl) return;

  const waveKind = footerEl.getAttribute('data-wave') === 'soft' ? 'soft' : 'white';
  const showTrademark = footerEl.getAttribute('data-trademark') === 'true';

  const waveSrc =
    waveKind === 'soft'
      ? 'assets/images/shape/footer-shape-portada.svg'
      : 'assets/images/shape/footer-shape.svg';

  const { brand, contact, footerLinks, footerOptions, socials } = SITE_CONFIG;

  const showNavigation = footerOptions?.showNavigation !== false;
  const showChannels = footerOptions?.showChannels !== false;
  const isCompactGrid = !showNavigation && !showChannels;

  const socialHtml = socials
    .map(
      (net) => `
        <li>
          <a
            class="cinf-footer__social-link"
            href="${escapeHtml(net.href)}"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="${escapeHtml(net.label)}"
            title="${escapeHtml(net.label)}"
          >
            ${SHELL_ICONS[net.id] || ''}
          </a>
        </li>
      `
    )
    .join('');

  const navigationColHtml = showNavigation
    ? `
          <div>
            <h2 class="cinf-footer__col-title">Navegación</h2>
            <ul class="cinf-footer__links">${renderLinksList(footerLinks.navigation)}</ul>
          </div>`
    : '';

  const channelsColHtml = showChannels
    ? `
          <div>
            <h2 class="cinf-footer__col-title">Canales Estudiantiles</h2>
            <ul class="cinf-footer__links">${renderLinksList(footerLinks.channels)}</ul>
          </div>`
    : '';

  const legalHtml = footerLinks.legal
    .map((item) => `<a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`)
    .join(' <span aria-hidden="true">|</span> ');

  const trademarkHtml = showTrademark
    ? `<span class="cinf-footer__tm">${escapeHtml(brand.trademarkNotice)}</span>`
    : '';

  footerEl.className = `cinf-footer cinf-footer--wave-${waveKind}`;
  footerEl.innerHTML = `
    <div class="cinf-footer__wave" aria-hidden="true">
      <img src="${waveSrc}" alt="" width="1920" height="120" loading="lazy" />
    </div>
    <div class="cinf-footer__middle">
      <div class="cinf-container">
        <div class="cinf-footer__top">
          <img
            src="${escapeHtml(brand.logoCinf)}"
            class="cinf-footer__logo"
            alt="${escapeHtml(brand.name)}"
            width="275"
            height="55"
            loading="lazy"
          />
          <div class="cinf-footer__shape-1" aria-hidden="true">
            <img src="assets/images/shape/shape-5.png" alt="" width="670" height="31" loading="lazy" />
          </div>
          <div class="cinf-footer__shape-2" aria-hidden="true">
            <img src="assets/images/cinf/footer-nodos.svg" alt="" width="150" height="130" loading="lazy" />
          </div>
        </div>

        <div class="cinf-footer__grid${isCompactGrid ? ' cinf-footer__grid--compact' : ''}">
          <div>
            <h2 class="cinf-footer__col-title">${escapeHtml(brand.name)}</h2>
            <p class="cinf-footer__desc">${escapeHtml(brand.description)}</p>
            <ul class="cinf-footer__social">${socialHtml}</ul>
          </div>${navigationColHtml}${channelsColHtml}

          <div>
            <h2 class="cinf-footer__col-title">Sedes &amp; Contacto</h2>
            <div class="cinf-footer__contact">
              <p><strong>Sede Chiclayo:</strong> ${escapeHtml(contact.chiclayoAddress)}</p>
              <p><strong>Campus Universitario:</strong> ${escapeHtml(contact.campusAddress)}</p>
              <p><strong>WhatsApp:</strong> ${escapeHtml(contact.whatsappDisplay)}</p>
              <p><strong>Central Telefónica:</strong> ${escapeHtml(contact.phoneDisplay)}</p>
              <p><strong>Horario:</strong> ${escapeHtml(contact.scheduleShort)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="cinf-footer__bottom">
      <div class="cinf-container">
        <div class="cinf-footer__bottom-row">
          <p class="cinf-footer__copy">
            &copy; ${brand.year} Centro de Informática (${escapeHtml(brand.shortName)}) &mdash;
            ${escapeHtml(brand.university)}. Todos los derechos reservados.
            ${trademarkHtml}
          </p>
          <div class="cinf-footer__legal">${legalHtml}</div>
        </div>
      </div>
    </div>
  `;
}
