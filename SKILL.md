---
name: cinf-landing-page
description: >-
  Manual de Arquitectura, Especificaciones y Roadmap Visual de la Landing Page del Centro de Informática USS (landing-page-centro-informatica).
  Usar al trabajar en maquetación HTML/CSS/JS, sustitución de imágenes, secciones, cursos, docentes o tarifas de la landing.
---

# 🌐 Manual de Arquitectura, Especificaciones y Roadmap Visual — Landing Page CINF USS
**Centro de Informática (CINF · PROTECH XP) — Universidad Señor de Sipán**

---

## 🎯 1. Objetivo y Propósito del Proyecto

Portal web estático y vitrina informativa oficial para estudiantes y postulantes de la **Universidad Señor de Sipán (USS)**, diseñado para:
1. **Acreditación Curricular en Computación**: Informar y orientar sobre las vías de acreditación obligatorias para egreso y bachillerato:
   - **Ruta PROTECH XP**: Ofimática Word 365, Excel 365 y certificación internacional Microsoft MOS.
   - **Plan Tradicional**: Computación II y III.
2. **Programa Especial "Gente con Experiencia" (GEX)**: Modalidad para adultos que trabajan (EPE/Subéxito), con módulos CISCO NetAcad (S/ 550 total en 3 etapas, exclusivo Chiclayo).
3. **Catálogo de Cursos & Especializaciones**: Ofimática Word 365, Excel 365 Avanzado, Power BI para Análisis de Datos, AutoCAD 2D/3D y Certificación MOS (Certiport).
4. **Acceso Rápido al Ecosistema Digital CINF**:
   - Asistente de Consultas: `/chatbot` ([informatica-uss.vercel.app/chatbot](https://informatica-uss.vercel.app/chatbot))
   - Programa GEX: `/gex` ([informatica-uss.vercel.app/gex](https://informatica-uss.vercel.app/gex))
   - Cursos y Horarios: `/consulta-cursos` ([informatica-uss.vercel.app/consulta-cursos](https://informatica-uss.vercel.app/consulta-cursos))
   - Mesa de Tickets: `/tickets` ([informatica-uss.vercel.app/tickets](https://informatica-uss.vercel.app/tickets))
   - Trámites y Contacto: WhatsApp `+51 986 724 506`, Campus Principal Pimentel y Sede Elías Aguirre 933.

---

## 🏛️ 2. Arquitectura Técnica y Restricciones de Desarrollo

* **Stack Obligatorio**: **HTML5 estático semántico, CSS modular por capas (`@layer`) y Vanilla JavaScript con ES Modules nativos**.
* **Prohibición Estricta de Frameworks**: No utilizar React, Next.js, Vite ni dependencias con hidratación de cliente en este directorio.
* **Separación de capas**: el HTML no lleva bloques `<style>`, atributos `style=""` ni `<script>` en línea. Cero `!important` en CSS propio.
* **Contrato Multi-Zone (`informatica-uss.vercel.app`)**:
  - Las 10 páginas HTML permanecen en la raíz (`index.html`, `about-us.html`, `service.html`, `service-details.html`, `pricing-table.html`, `team.html`, `testmonial.html`, `faq.html`, `blog.html`, `contact.html`).
  - Todo asset servido en runtime debe residir dentro de `assets/{css,images,js,media}/`.
  - No crear archivos en la raíz de `assets/css/` o `assets/js/` con nombres interceptados por `uss-consulta-curso` (`estilos.css`, `bootstrap.min.css`, `app.js`, `config.js`, `datos.js`, `index.js`, `horarios.js`, `hero-intro.js`, `nav-header.js`, `nav-footer.js`, `textos.js`).
* **Capas CSS (`assets/css/`)**:
  - `base/tokens.css`: orden de `@layer` y Design Tokens (`:root`).
  - `base/fonts.css`: `@font-face` locales (`Inter`, `Oswald`, `Playfair Display` en `.woff2`).
  - `base/reset.css`: reset accesible, `:focus-visible`, `.cinf-skip`, `.cinf-container`.
  - `vendor/fontawesome.min.css`: subset WOFF2 (Solid + Brands) en `@layer vendor` (solo páginas interiores).
  - `layout/shell.css`: header minimalista (76px), header completo (68px sticky), drawer móvil, footer institucional con onda y botón flotante WhatsApp.
  - `components/ui.css`: primitivas compartidas `.cinf-*` de páginas interiores.
  - `components/icon-tiles.css`: tiles para logotipos reales de herramientas.
  - `pages/{home,catalog,pricing,editorial}.css`: estilos específicos por vista.
* **JavaScript Modular ES (`assets/js/`)**:
  - `app.entry.js`: punto de entrada único.
  - `config/site.config.js`: única fuente de verdad (navegación, horarios, teléfonos, sedes, redes).
  - `utils/{dom,icons}.js`: utilidades puras y glifos SVG inline del shell.
  - `components/{site-header,site-footer,whatsapp-fab}.js`: shell compartido de las 10 páginas.
  - `features/{course-catalog,copy-code,hash-accordion}.js`: interactividad progresiva.
* **Auditoría obligatoria antes de desplegar**: ejecutar `node scripts/verify-architecture.mjs`.
* **Versión de caché**: al modificar CSS o JS, subir su parámetro `?v=` en las páginas que los cargan.

---

## 🧭 3. Estándar de Cabecera y Pie de Página

1. **Portada (`index.html`)**: Header minimalista sticky de **76px** (`data-cinf-header="minimal"`) solo con el logotipo oficial USS + botón flotante WhatsApp (`data-wa-fab="true"`) + footer institucional con onda gris (`data-wave="soft" data-trademark="true"`).
2. **Páginas interiores (9 páginas)**: Header institucional sticky de **68px** (`data-cinf-header="full"`) con logotipo CINF USS, navegación en una sola fila (visible desde `900px` para soportar zoom 125%–150%), desplegables accesibles por `:hover` y `:focus-within`, WhatsApp directo, botón Portal GEX y drawer móvil accesible + footer con onda blanca (`data-wave="white"`).
3. **Fuente única**: cualquier cambio de menú, horario o contacto se realiza únicamente en `assets/js/config/site.config.js`.

---

## 🖼️ 4. Inventario de Imágenes y Tipografías

| Carpeta | Contenido |
|---|---|
| `assets/images/cinf/` | SVG propios: íconos de cursos (`curso-*.svg`), ilustraciones de cabecera (`ilustracion-*.svg`), patrón de circuito y motivo del pie de página. |
| `assets/images/logos/` | Logotipos reales a todo color de herramientas (`autocad`, `cisco`, `docx`, `power-bi`, `whatsapp`, `xlsx`, `zoom`) y `icons-credits.json`. |
| `assets/images/tech/` | Logotipos e íconos tecnológicos (`microsoft-logo.svg`, `cisco-logo.svg`, `tech-certification-badge.svg`). |
| `assets/images/main-slider/` | `banner-1..3.jpg`: fondos de cabecera de Noticias, Equipo y Catálogo. |
| `assets/images/resource/` | Fotos activas de portada, servicios, FAQ, tarifas, blog y equipo (`team-1..4.jpg`). |
| `assets/images/gallery/` | `gallery-1..4.jpg`: entornos de aprendizaje de Nosotros. |
| `assets/media/fonts/` | 8 archivos `.woff2` optimizados (`Inter`, `Oswald`, `Playfair Display`, `FA5 Solid + Brands`). |

Para regenerar o mejorar una imagen, usa los prompts de [`docs/prompts-imagenes-nano-banana.md`](docs/prompts-imagenes-nano-banana.md) y guarda el resultado con el mismo nombre de archivo.

Pendientes de imagen:
* Reemplazar `gallery-1..4.jpg` por fotografías reales de los laboratorios.
* Regenerar `feature-image-3.jpg` si se requiere reemplazar el certificado ilustrativo.
* Unificar el fondo y el encuadre de `team-1..4.jpg`.

---

## 💰 5. Reglas de Negocio y Tarifas Oficiales

* **PROTECH XP**: S/ 420.00 (Chiclayo) / S/ 240.00 (Filiales).
  - Al contado (-5%): S/ 399.00 (Chiclayo) / S/ 228.00 (Filial).
  - En 3 cuotas: S/ 140.00 (Chiclayo) / S/ 80.00 (Filial).
  - En 2 cuotas: S/ 210.00 (Chiclayo) / S/ 120.00 (Filial).
  - Diferido (+5% recargo): S/ 441.00 (Chiclayo) / S/ 252.00 (Filial).
* **Plan Tradicional (Computación II y III)**: S/ 330.00 (solo Chiclayo, al contado S/ 313.50).
* **Taller de Certificación Internacional MOS**: S/ 340.00 (Chiclayo) / S/ 280.00 (Filial).
* **Gente con Experiencia (GEX)**: S/ 550.00 total (Ene-Mar S/ 300, Abr-Jul Cisco Gratis, Ago S/ 250).

---

## 📞 6. Canales de Contacto Oficiales

* **WhatsApp Oficial CINF:** `+51 986 724 506` (`https://wa.me/51986724506`)
* **Central Telefónica:** `(074) 481610`
* **Correo Institucional:** `centro.informatica@uss.edu.pe`
* **Campus Principal:** Km 5 Carretera a Pimentel, Chiclayo
* **Sede Chiclayo:** Calle Elías Aguirre 933, Chiclayo
* **Horario de Atención:** Lun - Vie: 8:00 AM - 1:00 PM y 2:00 PM - 6:00 PM | Sáb: 9:00 AM - 12:00 PM

---

## 📋 7. Checklist de Tareas del Proyecto

- [x] Estructura estática limpia HTML5/CSS/JS (cero React, cero Next.js, cero dependencias).
- [x] Arquitectura CSS por capas (`@layer`) con 0 `!important` y eliminación total de bundles heredados (Bootstrap/ThemeForest/Swiper/jQuery UI).
- [x] Arquitectura JS con ES Modules nativos y shell compartido (header, drawer, footer, WhatsApp FAB) desde `site.config.js`.
- [x] Optimización de fuentes locales WOFF2 (9.8 MB → ~408 KB) y limpieza de assets huérfanos.
- [x] Verificador automatizado de arquitectura y contrato de proxy (`scripts/verify-architecture.mjs`).
- [ ] Reemplazar la galería por fotografías reales de los laboratorios.
- [ ] Reemplazar los textos referenciales de `testmonial.html` por testimonios autorizados.
- [ ] Validar con Jefatura la misión, la visión y los canales de pago publicados.
- [ ] Corregir el enlace de YouTube del pie de página en `assets/js/config/site.config.js` (hoy responde 404).
