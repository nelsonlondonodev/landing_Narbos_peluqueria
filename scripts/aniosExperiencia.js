import { aniosDeExperiencia } from '../js/config.js';

/**
 * Los años de experiencia del salón, que cambian solos cada enero. Es puro, para probarlo.
 *
 * Hasta el 2026-12-26 la cifra iba a mano en nueve archivos: seguía en «más de 11 años»
 * cuando ya eran 12, y dos textos decían «once» con letra.
 */
const MARCADOR = /\{\{anios_experiencia\}\}/g;

// «más de 11 años de experiencia», «más de <strong>11 años», «más de once años en Chía».
const A_MANO = /más de\s+(?:<[^>]+>)?(\d+|diez|once|doce|trece|catorce|quince)\s+años\s+(?:de experiencia|en Chía)/gi;

/**
 * Cifras de una página que no son la de hoy, o que van con letra.
 * @param {string} html
 * @param {number} [anios]
 * @returns {string[]}
 */
export function aniosEquivocados(html, anios = aniosDeExperiencia()) {
    return [...html.matchAll(A_MANO)].filter(([, cifra]) => cifra !== String(anios)).map(([frase]) => frase);
}

/**
 * Rellena `{{anios_experiencia}}` y señala las cifras escritas a mano. Recibe el HTML tal
 * como está en el repo: después ya no se distingue lo escrito de lo calculado.
 * @param {string} html
 * @param {number} [anios]
 * @returns {{ html: string, aMano: string[] }}
 */
export function resolverAnios(html, anios = aniosDeExperiencia()) {
    return {
        html: html.replace(MARCADOR, String(anios)),
        aMano: [...html.matchAll(A_MANO)].map(([frase]) => frase)
    };
}
