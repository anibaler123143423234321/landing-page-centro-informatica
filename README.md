# 🌐 Landing Page Centro de Informática USS

Portal informativo del **Centro de Informática (CINF · PROTECH XP)** de la Universidad Señor de Sipán: portada de accesos rápidos, acreditación en Computación, catálogo interactivo de cursos, tarifario oficial, plana directiva, preguntas frecuentes, convocatorias y canales de atención.

> **Stack:** **HTML5 semántico, CSS modular por capas (`@layer`) y Vanilla JavaScript con ES Modules nativos**. Cero frameworks, cero `node_modules`, cero compilación.

---

## 📁 Arquitectura del Proyecto

```text
landing-page-centro-informatica/
├── index.html                  # Portada: accesos a Asistente, GEX y Cursos y Horarios
├── about-us.html               # Sobre el CINF: historia, misión, visión, pilares y alianzas
├── service.html                # Catálogo de cursos con filtros y búsqueda en vivo
├── service-details.html        # Ficha de la Ruta PROTECH XP (Word 365 + Excel 365)
├── pricing-table.html          # Tarifas, modalidades de pago y canales autorizados
├── team.html                   # Jefatura, coordinación y especialistas
├── testmonial.html             # Experiencias de estudiantes por carrera
├── faq.html                    # Preguntas frecuentes con anclas directas
├── blog.html                   # Noticias y convocatorias
├── contact.html                # Sedes, horarios y canales de atención
├── vercel.json                 # Clean URLs, rewrites del ecosistema, caché y cabeceras de seguridad
├── assets/
│   ├── css/
│   │   ├── base/               # tokens.css (@layer + tokens), fonts.css, reset.css
│   │   ├── vendor/             # fontawesome.min.css (subset WOFF2 Solid + Brands)
│   │   ├── layout/             # shell.css (header minimal/completo, drawer móvil, footer, WhatsApp FAB)
│   │   ├── components/         # ui.css (primitivas .cinf-*) e icon-tiles.css
│   │   └── pages/              # home.css, catalog.css, pricing.css, editorial.css
│   ├── js/
│   │   ├── app.entry.js        # Punto de entrada ES Module único
│   │   ├── config/             # site.config.js (única fuente de verdad: menú, horarios, canales, redes)
│   │   ├── utils/              # dom.js e icons.js (glifos SVG inline del shell)
│   │   ├── components/         # site-header.js, site-footer.js, whatsapp-fab.js
│   │   └── features/           # course-catalog.js, copy-code.js, hash-accordion.js
│   ├── images/                 # Fotografías, logotipos oficiales, logos de herramientas y SVG propios
│   └── media/fonts/            # 8 archivos .woff2 optimizados (Inter, Oswald, Playfair, FA5)
├── docs/
│   ├── arquitectura-frontend.md          # Manual técnico de arquitectura y contrato de proxy
│   └── prompts-imagenes-nano-banana.md   # Prompts para generación/renovación de fotografías
└── scripts/
    └── verify-architecture.mjs           # Auditoría automatizada (Node 22+, cero dependencias)
```

Consulta [docs/arquitectura-frontend.md](docs/arquitectura-frontend.md) para el detalle de las capas `@layer`, el contrato de reverse proxy con `informatica-uss.vercel.app` y la guía para agregar nuevas páginas.

---

## 🛠️ Mantenimiento Rápido

- **Cambiar teléfono, horario, redes o enlaces del menú:** edita únicamente [`assets/js/config/site.config.js`](assets/js/config/site.config.js); las 10 páginas se actualizan automáticamente.
- **Modificar estilos:** edita la hoja correspondiente dentro de `assets/css/` (sin usar `!important`) y sube el parámetro `?v=` en las páginas que la cargan para invalidar caché.
- **Auditar integridad antes de hacer commit:**
  ```bash
  node scripts/verify-architecture.mjs
  ```

---

## 🚀 Vista Previa Local

Al usar **ES Modules nativos (`<script type="module">`)**, sirve la carpeta mediante HTTP local (no abrir por `file://`):

- Con Python:
  ```bash
  cd /Users/dagnerchumanlluen/Documents/USS/landing-page-centro-informatica
  python3 -m http.server 8080
  ```
  Luego abre `http://localhost:8080`.
- Con VS Code / Antigravity IDE: extensión **Live Server** sobre `index.html`.

*(Los enlaces `/chatbot`, `/tickets`, `/gex` y `/consulta-cursos` son resueltos por las reglas de rewrite en Vercel).*

---

## 📚 Fuentes del Contenido

Los textos, precios y cursos provienen del ecosistema CINF:

| Dato | Fuente |
|---|---|
| Cursos, códigos y agrupaciones de escuelas | `ecosistema-cinf/src/data/agrupacionesData.ts` |
| Tarifas, modalidades de pago y Gente con Experiencia | Láminas de `ecosistema-cinf/acreditaciones-uss/` |
| Validación de competencias y convalidación | `uss-gex/src/data/planesComputacion.ts` |
| Indicadores (matriculados, cursos, docentes, certificaciones) | `ecosistema-cinf/src/data/academicData.json` |
| Enlaces y enrutamiento Multi-Zone | `ENLACES_ECOSISTEMA_CINF.md` |
