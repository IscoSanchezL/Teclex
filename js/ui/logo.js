/**
 * Logotipo de TECLEX by Iskonex.
 * - Sin logo personalizado: logo oficial (teclado con manos + "TECLEX by ISKONEX"). Hay dos versiones:
 *   la de letras marinas (fondos claros) y la de letras blancas (modo oscuro y fondos marinos); el CSS elige.
 *   Con `solo: true` muestra únicamente el ícono del teclado (barra lateral estrecha).
 * - `grande: true` añade el efecto de acceso: halo que pulsa, brillo que recorre el logo y chispas.
 * - Si el administrador sube un logo propio desde el panel, ese logo manda (como antes).
 */
import { marca } from '../core/marca.js';
import { h } from '../core/utils.js';

const LOGO_OSCURO = 'assets/marca/logo-teclex.png';        // letras marinas (fondo claro)
const LOGO_CLARO = 'assets/marca/logo-teclex-claro.png';   // letras blancas (fondo oscuro)
const LOGO_ICONO = 'assets/marca/logo-teclex-icono.png';

export function logo({ solo = false, grande = false } = {}) {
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
  const img = (src, extra) => h('img', { class: `logo__oficial ${extra}`, src, alt: extra.includes('claro') ? marca.nombre : '', 'aria-hidden': extra.includes('claro') ? null : 'true', width: 270, height: 40, decoding: 'async' });
  if (!grande) {
    return h('span', { class: 'logo logo--oficial' }, img(LOGO_OSCURO, 'logo__oficial--oscuro'), img(LOGO_CLARO, 'logo__oficial--claro'));
  }
  // Versión de acceso: solo se muestra la versión clara (el fondo siempre es marino)
  return h('span', { class: 'logo logo--oficial logo--grande' },
    h('span', { class: 'logo-efecto', 'aria-hidden': 'true' },
      h('span', { class: 'logo-efecto__halo' }),
      h('span', { class: 'logo-efecto__chispas' }, [0, 1, 2, 3, 4, 5].map((i) => h('i', { style: { '--i': i } }))),
      h('span', { class: 'logo-efecto__brillo' })),
    h('img', { class: 'logo__oficial logo__oficial--claro logo__oficial--grande', src: LOGO_CLARO, alt: marca.nombre, width: 420, height: 62, decoding: 'async' }));
}
