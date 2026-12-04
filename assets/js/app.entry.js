/**
 * Punto de entrada modular del Portal CINF USS (Native ES Modules, Zero-Build).
 *
 * Nombre elegido deliberadamente ("app.entry.js") para evitar cualquier colisión
 * con las reglas de reverse proxy de informatica-uss.vercel.app hacia uss-consulta-curso
 * (que interceptan /assets/js/{app,config,index,datos,horarios,...}.js).
 *
 * Archivo: assets/js/app.entry.js
 */

import { mountSiteHeader } from './components/site-header.js';
import { mountSiteFooter } from './components/site-footer.js';
import { mountWhatsAppFab } from './components/whatsapp-fab.js';
import { initCourseCatalog } from './features/course-catalog.js';
import { initCopyButtons } from './features/copy-code.js';
import { initHashAccordion } from './features/hash-accordion.js';
import { initLandingConfig } from './features/landing-config.js';

function bootstrap() {
  // 1. Shell institucional compartido (header, footer y WhatsApp flotante opcional)
  mountSiteHeader();
  mountSiteFooter();
  mountWhatsAppFab();

  // 2. Módulos interactivos activados de forma progresiva según el DOM presente
  initCourseCatalog();
  initCopyButtons();
  initHashAccordion();
  initLandingConfig();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}
