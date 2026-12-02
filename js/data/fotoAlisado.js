/**
 * Foto del alisado en la web: el hero de su página y las tres tarjetas (la de la
 * página, la del hub y la del listado de peluquería).
 *
 * Provisional: es un botox capilar (IMG_0561, 2026-12-02), no un alisado, así que el
 * alt describe solo el resultado. Cuando Jimena mande fotos de alisado se cambia aquí,
 * y en el `og:image`, `twitter:image` y los `preload` de `servicios/peluqueria/alisados.html`.
 */
const DIR = 'images/pages/peluqueria';

export const fotoAlisado = Object.freeze({
    hero: `${DIR}/cabello-liso-brillo-narbos-chia.webp`,
    heroMobile: `${DIR}/cabello-liso-brillo-narbos-chia-mobile.webp`,
    tarjeta: `${DIR}/cabello-liso-brillo-narbos-chia-tarjeta.webp`,
    alt: "Cabello liso y con brillo en Narbo's Salón Spa, Chía"
});
