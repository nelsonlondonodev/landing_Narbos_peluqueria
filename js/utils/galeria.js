import { activarVerMas, getBentoGridHTML } from '../components/BentoGrid.js';
import { trackClarityEvent } from './clarity.js';
import { initLightbox } from './lightbox.js';

/**
 * Único camino para pintar una galería de fotos: pinta el bento y DESPUÉS engancha el
 * visor. Si cada página lo hacía por su cuenta, bastaba con que una se olvidara del visor,
 * o lo creara antes de pintar, para que la foto se abriera suelta en la pestaña, sin
 * flechas ni botón de cerrar (estética, 2026-12-13).
 *
 * @param {HTMLElement | null} root Contenedor de la galería.
 * @param {{ gallery?: object[], galleryOptions?: object } | undefined} config Entrada de `pagesData`.
 * @param {object} opciones
 * @param {{ resolveDeep: (item: object) => object }} opciones.app Resuelve las rutas de cada foto.
 * @param {string} [opciones.subtitulo] Con él, la galería lleva la cabecera «Nuestros Trabajos».
 * @param {string} [opciones.antes] HTML entre la cabecera y el bento (las historias de clienta).
 * @returns {boolean} Si la página tiene galería.
 */
export function pintarGaleria(root, config, { app, subtitulo, antes = '' }) {
    if (!root || !config?.gallery) return false;

    // Si ya llega pintada no se repinta, pero el visor se engancha igual.
    if (root.children.length === 0) {
        const fotos = config.gallery.map(item => app.resolveDeep(item));
        root.innerHTML = cabecera(subtitulo) + antes + getBentoGridHTML(fotos, config.galleryOptions || {});
        activarVerMas(root, () => trackClarityEvent('ver_mas_fotos'));
    }
    initLightbox();
    return true;
}

function cabecera(subtitulo) {
    if (!subtitulo) return '';
    return `
        <div class="text-center mb-12" data-animation="fadeInUp">
            <h2 class="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">Nuestros Trabajos</h2>
            <p class="text-lg text-gray-700 max-w-2xl mx-auto">${subtitulo}</p>
        </div>
    `;
}
