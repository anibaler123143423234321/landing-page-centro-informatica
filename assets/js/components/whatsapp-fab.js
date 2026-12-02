/**
 * Componente modular del botón flotante de WhatsApp.
 * Se monta cuando el documento declara data-wa-fab="true" en <body>.
 *
 * Archivo: assets/js/components/whatsapp-fab.js
 */

import { SITE_CONFIG } from '../config/site.config.js';
import { SHELL_ICONS } from '../utils/icons.js';

export function mountWhatsAppFab() {
  if (document.body.dataset.waFab !== 'true') return;
  if (document.querySelector('.cinf-wa-fab')) return;

  const link = document.createElement('a');
  link.className = 'cinf-wa-fab';
  link.href = SITE_CONFIG.contact.whatsappUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', 'Escribir al WhatsApp del Centro de Informática USS');
  link.setAttribute('title', 'WhatsApp CINF');
  link.innerHTML = SHELL_ICONS.whatsapp;

  document.body.appendChild(link);
}
