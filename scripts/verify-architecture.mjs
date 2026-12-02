#!/usr/bin/env node
/**
 * Auditoría automatizada de arquitectura frontend — Landing Page CINF USS
 * Cero dependencias externas (Node 22+).
 *
 * Verifica:
 *  1. Integridad semántica y accesibilidad base en las 10 páginas HTML.
 *  2. Cero estilos inline, cero <style>/<script> inline, cero restos de Next.js.
 *  3. Cero !important en todo el CSS propio y resolución válida de todas las url(...).
 *  4. Integridad de enlaces internos (*.html) y assets locales (assets/...).
 *  5. Contrato de Reverse Proxy Multi-Zone de informatica-uss.vercel.app (cero colisiones).
 *  6. Pruebas unitarias de módulos ES puros (dom.js y site.config.js).
 *
 * Uso: node scripts/verify-architecture.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

import { SITE_CONFIG } from '../assets/js/config/site.config.js';
import { escapeHtml, extractPageSlug, normalizeText } from '../assets/js/utils/dom.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const EXPECTED_PAGES = [
  'index.html',
  'about-us.html',
  'blog.html',
  'contact.html',
  'faq.html',
  'pricing-table.html',
  'service.html',
  'service-details.html',
  'team.html',
  'testmonial.html',
];

// Rutas reservadas por el reverse proxy de informatica-uss.vercel.app para uss-consulta-curso
const RESERVED_PROXY_FILES = [
  'assets/css/estilos.css',
  'assets/css/bootstrap.min.css',
  'assets/js/config.js',
  'assets/js/datos.js',
  'assets/js/index.js',
  'assets/js/horarios.js',
  'assets/js/app.js',
  'assets/js/hero-intro.js',
  'assets/js/nav-header.js',
  'assets/js/nav-footer.js',
  'assets/js/textos.js',
];

const errors = [];
const warnings = [];

function walk(dir, filterExt = null) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.DS_Store') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full, filterExt));
    } else if (!filterExt || entry.name.endsWith(filterExt)) {
      results.push(full);
    }
  }
  return results.sort();
}

function stripCssComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

// 1. Verificar las 10 páginas HTML
for (const page of EXPECTED_PAGES) {
  const fullPath = path.join(ROOT, page);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Falta página requerida en la raíz: ${page}`);
    continue;
  }

  const html = fs.readFileSync(fullPath, 'utf8');

  // Restos de Next.js / plantilla
  if (/__variable_|next-size-adjust|data-precedence="next"/.test(html)) {
    errors.push(`${page}: contiene restos de compilación de Next.js`);
  }

  // Separación estricta de capas
  if (/\sstyle="/.test(html)) errors.push(`${page}: contiene atributo style="" en línea`);
  if (/<style[\s>]/i.test(html)) errors.push(`${page}: contiene bloque <style> en línea`);
  if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(html)) {
    errors.push(`${page}: contiene <script> en línea`);
  }

  // Landmarks y encabezados
  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) errors.push(`${page}: debe tener exactamente 1 <h1> (encontrados: ${h1Count})`);

  if (!/<main\b[^>]*id="contenido"/.test(html)) {
    errors.push(`${page}: falta <main id="contenido">`);
  }
  if (!html.includes('class="cinf-skip"')) {
    errors.push(`${page}: falta enlace de salto accesible (.cinf-skip)`);
  }
  if (!html.includes('data-cinf-header=')) {
    errors.push(`${page}: falta punto de montaje del header modular (data-cinf-header)`);
  }
  if (!html.includes('data-cinf-footer')) {
    errors.push(`${page}: falta punto de montaje del footer modular (data-cinf-footer)`);
  }
  if (!html.includes('src="assets/js/app.entry.js')) {
    errors.push(`${page}: no carga el entrypoint modular assets/js/app.entry.js`);
  }

  // Validar referencias locales assets/... y enlaces internos *.html
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const rawRef = match[1];
    const cleanRef = rawRef.split(/[?#]/)[0];
    if (!cleanRef || /^(https?:|mailto:|tel:|#|\/)/.test(cleanRef)) continue;

    // Contrato proxy: cualquier asset debe vivir bajo assets/{css,images,js,media}/
    if (cleanRef.startsWith('assets/')) {
      const folder = cleanRef.split('/')[1];
      if (!['css', 'images', 'js', 'media'].includes(folder)) {
        errors.push(`${page}: "${cleanRef}" queda fuera de carpetas proxied (css|images|js|media)`);
      }
    }

    const target = path.join(ROOT, cleanRef);
    if (!fs.existsSync(target)) {
      errors.push(`${page}: referencia local rota -> ${cleanRef}`);
    }
  }
}

// 2. Verificar CSS (cero !important en CSS propio y todas las url() resuelven)
const cssFiles = walk(path.join(ROOT, 'assets/css'), '.css');
for (const file of cssFiles) {
  const rel = path.relative(ROOT, file);
  const raw = fs.readFileSync(file, 'utf8');
  const code = stripCssComments(raw);

  if (!rel.startsWith('assets/css/vendor/')) {
    const impCount = (code.match(/!important/g) || []).length;
    if (impCount > 0) {
      errors.push(`${rel}: contiene ${impCount} declaración(es) !important`);
    }
  }

  for (const match of code.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
    const urlRef = match[1].split(/[?#]/)[0];
    if (/^(data:|https?:)/.test(urlRef)) continue;
    const resolved = path.resolve(path.dirname(file), urlRef);
    if (!fs.existsSync(resolved)) {
      errors.push(`${rel}: url() rota -> ${urlRef}`);
    }
  }
}

// 3. Verificar colisiones de proxy Multi-Zone
for (const reserved of RESERVED_PROXY_FILES) {
  if (fs.existsSync(path.join(ROOT, reserved))) {
    errors.push(`Colisión de reverse proxy detectada: ${reserved} es interceptado por uss-consulta-curso`);
  }
}

// Verificar que no haya carpetas fuera de css|images|js|media dentro de assets/
for (const entry of fs.readdirSync(path.join(ROOT, 'assets'), { withFileTypes: true })) {
  if (entry.isDirectory() && !['css', 'images', 'js', 'media'].includes(entry.name)) {
    errors.push(`Carpeta no reenviada por proxy en assets/: assets/${entry.name}/`);
  }
}

// 4. Verificar enlaces internos declarados en SITE_CONFIG
const configLinks = [
  ...SITE_CONFIG.navigation.flatMap((g) => [g, ...(g.children || [])]),
  ...SITE_CONFIG.footerLinks.navigation,
  ...SITE_CONFIG.footerLinks.channels,
  ...SITE_CONFIG.footerLinks.legal,
];
for (const item of configLinks) {
  const cleanHref = item.href.split(/[?#]/)[0];
  if (cleanHref.endsWith('.html') && !fs.existsSync(path.join(ROOT, cleanHref))) {
    errors.push(`site.config.js: enlace interno roto -> ${item.href}`);
  }
}

// 5. Pruebas unitarias de utilidades puras
try {
  assert.equal(normalizeText('  Análisis de Datos — Éxito  '), 'analisis de datos — exito');
  assert.equal(extractPageSlug('/'), 'index');
  assert.equal(extractPageSlug('/index.html'), 'index');
  assert.equal(extractPageSlug('/about-us'), 'about-us');
  assert.equal(extractPageSlug('/landing/service-details.html?tab=1#top'), 'service-details');
  assert.equal(escapeHtml('<script>"x" & \'y\'</script>'), '&lt;script&gt;&quot;x&quot; &amp; &#39;y&#39;&lt;/script&gt;');
  assert.ok(Object.isFrozen(SITE_CONFIG), 'SITE_CONFIG debe ser inmutable');
} catch (err) {
  errors.push(`Falló prueba unitaria: ${err.message}`);
}

// 6. Métricas de peso final
const cssTotalKb =
  cssFiles.reduce((acc, f) => acc + fs.statSync(f).size, 0) / 1024;
const jsFiles = walk(path.join(ROOT, 'assets/js'), '.js');
const jsTotalKb =
  jsFiles.reduce((acc, f) => acc + fs.statSync(f).size, 0) / 1024;
const mediaFiles = walk(path.join(ROOT, 'assets/media'));
const mediaTotalKb =
  mediaFiles.reduce((acc, f) => acc + fs.statSync(f).size, 0) / 1024;

console.log('=== AUDITORÍA DE ARQUITECTURA FRONTEND CINF USS ===');
console.log(`Páginas HTML verificadas : ${EXPECTED_PAGES.length}`);
console.log(`Módulos CSS              : ${cssFiles.length} archivos (${cssTotalKb.toFixed(1)} KB total)`);
console.log(`Módulos JS (ES Modules)  : ${jsFiles.length} archivos (${jsTotalKb.toFixed(1)} KB total)`);
console.log(`Fuentes locales (WOFF2)  : ${mediaFiles.length} archivos (${mediaTotalKb.toFixed(1)} KB total)`);
console.log(`Pruebas unitarias        : OK`);

if (warnings.length > 0) {
  console.log('\nADVERTENCIAS:');
  warnings.forEach((w) => console.log(`  [WARN] ${w}`));
}

if (errors.length > 0) {
  console.error('\nERRORES ENCONTRADOS:');
  errors.forEach((e) => console.error(`  [FAIL] ${e}`));
  process.exit(1);
}

console.log('\nESTADO: PASS (0 errores, 0 !important en CSS propio, 0 colisiones de proxy)');
