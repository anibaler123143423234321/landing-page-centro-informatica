/**
 * Utilidades puras de DOM, rutas y normalización de texto.
 * Archivo: assets/js/utils/dom.js
 */

/**
 * Normaliza una cadena para búsquedas sin distinción de mayúsculas ni tildes.
 * Ejemplo: "Análisis" y "analisis" devuelven "analisis".
 *
 * @param {string} value
 * @returns {string}
 */
export function normalizeText(value) {
  return String(value ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Escapa caracteres especiales para inserción segura en plantillas HTML.
 *
 * @param {string} value
 * @returns {string}
 */
export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Extrae el identificador de página normalizado tanto en producción con Clean URLs
 * ("/about-us") como en servidor local ("about-us.html" o "/").
 *
 * @param {string} rawPath
 * @returns {string}
 */
export function extractPageSlug(rawPath) {
  const clean = String(rawPath ?? '')
    .split(/[?#]/)[0]
    .replace(/\/+$/, '');
  const lastSegment = clean.split('/').pop() || '';
  return lastSegment.replace(/\.html$/i, '') || 'index';
}

/**
 * Genera los atributos estándar para enlaces externos o nuevas pestañas.
 *
 * @param {boolean} [external]
 * @returns {string}
 */
export function externalAttrs(external) {
  return external ? ' target="_blank" rel="noopener noreferrer"' : '';
}

/**
 * Comprueba si el usuario prefiere movimiento reducido.
 *
 * @returns {boolean}
 */
export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}
