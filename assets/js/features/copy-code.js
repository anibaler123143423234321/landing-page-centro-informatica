/**
 * Feature: Copiado accesible de códigos de pago al portapapeles con fallback clásico.
 * Archivo: assets/js/features/copy-code.js
 */

/**
 * Copia texto usando Clipboard API con fallback seguro para contextos sin permiso.
 *
 * @param {string} value
 */
async function copyText(value) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(value);
      return;
    } catch {
      // Fallback clásico abajo
    }
  }

  const helper = document.createElement('textarea');
  helper.value = value;
  helper.setAttribute('readonly', '');
  helper.className = 'cinf-visually-hidden';
  document.body.appendChild(helper);
  helper.select();
  document.execCommand('copy');
  helper.remove();
}

export function initCopyButtons() {
  const buttons = document.querySelectorAll('[data-cinf-copy]');
  if (buttons.length === 0) return;

  buttons.forEach((button) => {
    const label = button.querySelector('[data-cinf-copy-label]');
    const originalText = label ? label.textContent : '';
    let resetTimer = 0;

    button.addEventListener('click', async () => {
      const value = button.dataset.cinfCopy || '';
      if (!value) return;

      await copyText(value);

      if (label) {
        window.clearTimeout(resetTimer);
        label.textContent = 'Copiado';
        resetTimer = window.setTimeout(() => {
          label.textContent = originalText;
        }, 2000);
      }
    });
  });
}
