import { siteConfig } from '../js/config.js';

/**
 * El enlace y el mapa de Google del salón, que están solo en `js/config.js`. Es puro,
 * para probarlo.
 *
 * Hasta el 2026-12-26 el mapa estaba copiado en catorce sitios, y en dos artículos el
 * nombre del salón iba mal codificado dentro de la dirección.
 */
const DESTINOS = Object.freeze({
    maps_enlace: siteConfig.contact.mapsLink,
    maps_mapa: siteConfig.contact.mapsEmbed
});

/** @type {readonly string[]} */
export const MARCADORES_MAPS = Object.freeze(Object.keys(DESTINOS));

const A_MANO = /https?:\/\/(?:maps\.app\.goo\.gl|goo\.gl\/maps|maps\.google\.[a-z.]+|(?:www\.)?google\.[a-z.]+\/maps)[^\s"'<>]*/g;

/**
 * Rellena `{{maps_enlace}}` y `{{maps_mapa}}`, y señala las direcciones de Maps escritas a
 * mano. Recibe el HTML tal como está en el repo.
 * @param {string} html
 * @returns {{ html: string, aMano: string[] }}
 */
export function resolverMaps(html) {
    return {
        html: html.replace(/\{\{(maps_\w+)\}\}/g, (marcador, nombre) => DESTINOS[nombre] ?? marcador),
        aMano: html.match(A_MANO) ?? []
    };
}
