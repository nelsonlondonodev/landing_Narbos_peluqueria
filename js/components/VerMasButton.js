/**
 * Botón «Ver más» de las galerías (vídeos de la home y fotos de las páginas de servicio).
 * Quien lo pinta le engancha el clic con `[data-gallery-more]`.
 *
 * @param {object} opciones
 * @param {string} opciones.texto
 * @param {string} opciones.controla ID de la rejilla que amplía.
 * @param {string} [opciones.display] Clases de visibilidad, si no sale en todas las pantallas.
 */
export function getVerMasButtonHTML({ texto, controla, display = 'inline-flex' }) {
    return `
        <button type="button" data-gallery-more aria-controls="${controla}"
            class="${display} items-center px-8 py-3 border-2 border-brand-green text-brand-green font-bold rounded-full cursor-pointer hover:bg-brand-green hover:text-white transition-colors duration-300">
            ${texto}
        </button>
    `;
}
