/**
 * Carga la configuración de la portada desde /api/landing/config (editable desde
 * el panel admin en Menú y contenido -> Portada / Landing) y actualiza textos,
 * aviso temporal y visibilidad de tarjetas sin recargar ni desplegar.
 */

const ENDPOINT = '/api/landing/config';
const FALLBACK_ENDPOINT = 'https://informatica-uss.vercel.app/api/landing/config';

async function fetchLandingConfig() {
  const urls = window.location.hostname === 'informatica-uss.vercel.app'
    ? [ENDPOINT]
    : [ENDPOINT, FALLBACK_ENDPOINT];

  for (const url of urls) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) continue;
      const json = await res.json();
      if (json?.data?.tarjetas) return json.data;
    } catch {
      // Siguiente URL o fallback estático del HTML
    }
  }
  return null;
}

function applyLandingConfig(config) {
  const grid = document.querySelector('.cinf-portal__grid');
  if (!grid) return;

  const eyebrow = document.querySelector('.cinf-portal__eyebrow');
  if (eyebrow && config.eyebrow) eyebrow.textContent = config.eyebrow;

  const title = document.getElementById('portal-titulo');
  if (title && config.titulo) title.textContent = config.titulo;

  const avisoEl = document.getElementById('cinf-landing-aviso');
  if (avisoEl) {
    const activo = Boolean(config.aviso?.activo && config.aviso?.texto?.trim());
    avisoEl.hidden = !activo;
    if (activo) avisoEl.textContent = config.aviso.texto.trim();
  }

  let visibleCount = 0;
  const cards = grid.querySelectorAll('[data-cinf-card]');
  cards.forEach((card) => {
    const id = card.getAttribute('data-cinf-card');
    const data = id ? config.tarjetas?.[id] : null;
    if (!data) return;

    card.hidden = !data.visible;
    if (data.visible) visibleCount += 1;

    const titleLink = card.querySelector('.cinf-service-card__title a');
    if (titleLink) {
      if (data.titulo) titleLink.textContent = data.titulo;
      if (data.href) titleLink.setAttribute('href', data.href);
    }

    const desc = card.querySelector('.cinf-service-card__desc');
    if (desc && data.descripcion) desc.textContent = data.descripcion;

    if (data.href) {
      const mediaLink = card.querySelector('.cinf-service-card__media a');
      if (mediaLink) mediaLink.setAttribute('href', data.href);
      const footerLink = card.querySelector('.cinf-tools');
      if (footerLink) footerLink.setAttribute('href', data.href);
    }
  });

  if (visibleCount > 0) {
    grid.setAttribute('data-cols', String(Math.min(3, visibleCount)));
  }
}

export function initLandingConfig() {
  if (!document.querySelector('.cinf-portal__grid')) return;
  fetchLandingConfig().then((config) => {
    if (config) applyLandingConfig(config);
  });
}
