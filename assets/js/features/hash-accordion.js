/**
 * Feature: Apertura automática de elementos <details id="..."> al navegar por #ancla.
 * Archivo: assets/js/features/hash-accordion.js
 */

import { prefersReducedMotion } from '../utils/dom.js';

function openLinkedDetails() {
  const { hash } = window.location;
  if (!hash || hash.length < 2) return;

  const id = decodeURIComponent(hash.slice(1));
  const target = document.getElementById(id);

  if (target && target.tagName === 'DETAILS') {
    target.open = true;
    target.scrollIntoView({
      block: 'center',
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }
}

export function initHashAccordion() {
  if (!document.querySelector('details[id]')) return;

  openLinkedDetails();
  window.addEventListener('hashchange', openLinkedDetails);
}
