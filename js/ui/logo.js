/**
 * Logotipo de TECLEX by Iskonex.
 * - Sin logo personalizado: muestra el logo oficial (teclado con manos + "TECLEX by ISKONEX").
 *   Con `solo: true` muestra únicamente el ícono del teclado (barra lateral estrecha).
 * - Si el administrador sube un logo propio desde el panel, ese logo manda (como antes).
 */
import { marca } from '../core/marca.js';
import { h } from '../core/utils.js';

const LOGO_COMPLETO = 'assets/marca/logo-teclex.png';   // 1000 × 148
const LOGO_ICONO = 'assets/marca/logo-teclex-icono.png'; // 360 × 149

export function logo({ solo = false } = {}) {
  if (marca.logo) {
    // Logo personalizado (subido por el administrador)
    const icono = h('span', { class: 'logo__marca', 'aria-hidden': 'true' },
      h('img', { class: 'logo__img', src: marca.logo, alt: '', width: 40, height: 40, decoding: 'async' }));
    return h('span', { class: 'logo' }, icono, solo ? null : h('span', { class: 'logo__texto' }, marca.nombre));
  }
  if (solo) {
    return h('span', { class: 'logo logo--icono' },
      h('img', { class: 'logo__oficial logo__oficial--icono', src: LOGO_ICONO, alt: marca.nombre, width: 48, height: 20, decoding: 'async' }));
  }
  return h('span', { class: 'logo logo--oficial' },
    h('img', { class: 'logo__oficial', src: LOGO_COMPLETO, alt: marca.nombre, width: 270, height: 40, decoding: 'async' }));
}
