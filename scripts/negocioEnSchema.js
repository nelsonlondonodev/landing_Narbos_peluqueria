/**
 * Los datos del salón en el JSON-LD los escribe el build (`unificarNegocio` en `ssg.js`),
 * con lo de `js/config.js` y la ficha de Google. En el HTML solo va lo propio de cada
 * página: `@id`, `name`, `image`, catálogo y calificación.
 *
 * Hasta el 2026-12-26 las páginas traían su copia, y alguna decía otro horario y otras
 * redes: no se publicaba, pero engañaba a quien la editaba.
 */
export const TIPOS_NEGOCIO = Object.freeze(['BeautySalon', 'HealthAndBeautyBusiness']);

const LOS_ESCRIBE_EL_BUILD = Object.freeze([
    'url', 'telephone', 'email', 'address', 'geo', 'priceRange', 'openingHoursSpecification', 'logo', 'sameAs'
]);

/** El `publisher` de los artículos: su dirección no se mira, el build solo corrige la que hay. */
export const esPublisherDelSalon = (nodo) =>
    [].concat(nodo['@type']).includes('Organization') && /Narbo/.test(nodo.name);

/**
 * Campos del salón escritos a mano en un JSON-LD.
 * @param {unknown} datos
 * @returns {string[]}
 */
export function camposAMano(datos) {
    if (Array.isArray(datos)) return datos.flatMap(camposAMano);
    if (!datos || typeof datos !== 'object') return [];

    const esNegocio = [].concat(datos['@type']).some(tipo => TIPOS_NEGOCIO.includes(tipo));
    const vigilados = esNegocio ? LOS_ESCRIBE_EL_BUILD : esPublisherDelSalon(datos) ? ['logo'] : [];
    return [...vigilados.filter(campo => campo in datos), ...Object.values(datos).flatMap(camposAMano)];
}
