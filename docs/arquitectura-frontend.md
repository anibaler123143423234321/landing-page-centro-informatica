# Arquitectura Frontend — Portal CINF USS

Guía técnica de referencia para el mantenimiento y evolución del portal estático del **Centro de Informática de la Universidad Señor de Sipán (`landing-page-centro-informatica`)**.

---

## 1. Principios de Diseño Técnico

1. **Zero-Build, Estándares Nativos**: HTML5 semántico, CSS moderno con `@layer` y Custom Properties, y Vanilla JavaScript con **ES Modules nativos** (`<script type="module">`). Sin frameworks, sin bundlers, sin `node_modules`.
2. **Separación Estricta de Capas**: Cero estilos en línea (`style=""`), cero bloques `<style>` y cero `<script>` embebidos en el HTML.
3. **Cero `!important` en CSS propio**: El orden determinístico del cascade se gobierna exclusivamente con `@layer reset, tokens, vendor, base, layout, components, pages, utilities;` declarado en `assets/css/base/tokens.css`.
4. **Única Fuente de Verdad (SSOT)**: El header (variante minimalista de portada y variante completa de páginas interiores), el drawer móvil, el footer institucional y el botón flotante de WhatsApp se generan desde `assets/js/config/site.config.js` y sus componentes en `assets/js/components/`.
5. **Cero Cumulative Layout Shift (CLS)**: Los contenedores `<header>` declaran su clase de variante (`cinf-header--minimal` / `cinf-header--full`) directamente en el HTML para reservar su altura exacta (`76px` / `68px`) desde el primer pintado.

---

## 2. Contrato de Reverse Proxy Multi-Zone (`informatica-uss.vercel.app`)

En producción, este proyecto se sirve tanto de forma independiente (`landing-page-centro-informatica.vercel.app`) como detrás del orquestador central `ecosistema-cinf/vercel.json` bajo `https://informatica-uss.vercel.app`.

**Reglas inmutables del proxy que guían esta estructura:**

- **Rutas de página**: Las 10 páginas HTML deben permanecer en la raíz del proyecto con sus nombres exactos (`index.html`, `about-us.html`, `service.html`, `service-details.html`, `pricing-table.html`, `team.html`, `testmonial.html`, `faq.html`, `blog.html`, `contact.html`).
- **Directorios de assets**: Solo `assets/css/`, `assets/images/`, `assets/js/` y `assets/media/` son reenviados por el proxy. Todo recurso en tiempo de ejecución debe residir dentro de esas 4 carpetas.
- **Cero colisiones de nombres**: El proxy intercepta nombres de archivo en la raíz de `assets/css/` (`estilos.css`, `bootstrap.min.css`) y `assets/js/` (`app.js`, `config.js`, `datos.js`, `index.js`, `horarios.js`, `hero-intro.js`, `nav-header.js`, `nav-footer.js`, `textos.js`) para la app hermana `uss-consulta-curso`. Por ello, este proyecto organiza sus archivos en subcarpetas (`base/`, `layout/`, `components/`, `pages/`, `config/`, `utils/`, `features/`) y utiliza `assets/js/app.entry.js` como punto de entrada.

---

## 3. Arquitectura CSS (ITCSS + `@layer`)

```text
assets/css/
├── base/
│   ├── tokens.css           # Orden de @layer + Design Tokens (:root)
│   ├── fonts.css            # @font-face locales (Inter, Oswald, Playfair Display — WOFF2)
│   └── reset.css            # Reset accesible, :focus-visible, .cinf-skip, contenedores
├── vendor/
│   └── fontawesome.min.css  # Subset FA5 Solid + Brands (.woff2, envuelto en @layer vendor)
├── layout/
│   └── shell.css            # Header minimal 76px, header completo 68px, drawer móvil, footer, FAB
├── components/
│   ├── icon-tiles.css       # Tiles para logotipos reales de herramientas (.ic, .ic-tile)
│   └── ui.css               # Primitivas compartidas de las páginas interiores (.cinf-*)
└── pages/
    ├── home.css             # Portada (index.html)
    ├── catalog.css          # Catálogo y Ruta PROTECH XP (service.html, service-details.html)
    ├── pricing.css          # Tarifario y canales de pago (pricing-table.html)
    └── editorial.css        # Equipo, testimonios, noticias y contacto
```

- La portada (`index.html`) carga únicamente **6 archivos CSS (~35 KB sin comprimir)** y no descarga Font Awesome (sus íconos sociales son SVG inline).
- Las páginas interiores cargan únicamente el núcleo común más su hoja específica de página si la requieren.

---

## 4. Arquitectura JavaScript (Native ES Modules)

```text
assets/js/
├── app.entry.js               # Bootstrap único (monta shell + features progresivas)
├── config/
│   └── site.config.js         # Datos institucionales, horarios, teléfonos, menús y redes (Object.freeze)
├── utils/
│   ├── dom.js                 # normalizeText, escapeHtml, extractPageSlug, prefersReducedMotion
│   └── icons.js               # Glifos SVG inline del shell (redes, WhatsApp, menú, cerrar, chevron)
├── components/
│   ├── site-header.js         # Header minimalista / completo + detección de ruta activa + drawer accesible
│   ├── site-footer.js         # Footer institucional con onda (soft|white) y línea de marcas registradas
│   └── whatsapp-fab.js        # Botón flotante WhatsApp activado por data-wa-fab="true"
└── features/
    ├── course-catalog.js      # Filtros, búsqueda tolerante a tildes, querystrings y aria-live
    ├── copy-code.js           # Copiado de códigos de pago con fallback clásico
    └── hash-accordion.js      # Apertura automática de <details id="..."> desde #anclas
```

---

## 5. Cómo Añadir una Nueva Página Interior

1. Crea `<nombre>.html` en la raíz (y registra su ruta en `ecosistema-cinf/vercel.json` si se accederá desde `informatica-uss.vercel.app`).
2. Carga el orden base en `<head>`: `tokens.css`, `fonts.css`, `reset.css`, `vendor/fontawesome.min.css`, `layout/shell.css`, `components/ui.css` y la hoja de `pages/` correspondiente.
3. Coloca el esqueleto mínimo en `<body>`:
   ```html
   <a class="cinf-skip" href="#contenido">Saltar al contenido</a>
   <header id="cinf-header" class="cinf-header cinf-header--full" data-cinf-header="full"></header>
   <main class="cinf-page" id="contenido">...</main>
   <footer id="cinf-footer" class="cinf-footer cinf-footer--wave-white" data-cinf-footer data-wave="white"></footer>
   <script type="module" src="assets/js/app.entry.js?v=2"></script>
   ```
4. Agrega la ruta en `assets/js/config/site.config.js` y ejecuta `node scripts/verify-architecture.mjs`.
