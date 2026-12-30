import { getNewBadgeHTML } from '../utils/newBadge.js';
import { getPlayIconHTML } from '../utils/playIcon.js';
import { calcularCorte, columnasUsadas } from '../utils/rejillaBento.js';
import { getVerMasButtonHTML } from './VerMasButton.js';

/**
 * Genera el HTML para un Bento Grid Item.
 * @param {Object} item - Datos del item.
 * @param {number} index - Índice del item para generación de IDs estables.
 * @param {Object} options - Opciones de configuración.
 * @param {boolean} [options.isolateItems] - Si es true, aísla cada item en su propia galería.
 * @returns {string} HTML string del item.
 */
// Constantes de Layout
const LAYOUT_CLASSES = {
    'featured-video': 'col-span-1 row-span-2 md:col-span-2 md:row-span-2', 
    'vertical': 'col-span-1 row-span-2 md:col-span-1 md:row-span-2', 
    'horizontal': 'col-span-2 md:col-span-2', 
    'square': 'col-span-1',
    'logo-filler': 'col-span-2 md:col-span-1' 
};

/**
 * Devuelve la clase de Layout correspondiente.
 */
function getSpanClass(layout) {
    return LAYOUT_CLASSES[layout] || LAYOUT_CLASSES['square'];
}

/**
 * Genera el ID único para la galería agrupando por sub-imágenes u opciones.
 */
function getGalleryId(item, index, options) {
    const hasSubImages = !!(item.subImages && item.subImages.length > 0);
    const cleanTitle = (item.title || 'item').replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();
    
    const uniqueId = `gallery-${cleanTitle}-${index}`;
    const sharedId = 'bento-gallery';

    return (options.isolateItems || hasSubImages) ? uniqueId : sharedId;
}

/**
 * Genera el HTML interno dependiendo del tipo de recurso (Video, Logo o Imagen).
 */
function getMediaContentHTML(item) {
    if (item.type === 'youtube') {
        return `
            <div class="video-container relative w-full h-full cursor-pointer group/video">
                <img src="${item.poster}" alt="${item.alt}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
                <div class="absolute inset-0 flex items-center justify-center bg-black/20 group-hover/video:bg-black/30 transition-colors">
                    ${getPlayIconHTML()}
                </div>
            </div>
        `;
    }

    if (item.type === 'video') {
        const videoHTML = `<video autoplay controls playsinline class='w-full h-full object-cover'><source src='${item.src}' type='video/mp4'></video>`;
        return `
            <div class="video-container relative w-full h-full cursor-pointer group/video" onclick="this.innerHTML = '${videoHTML}'">
                <img src="${item.poster}" alt="${item.alt}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
                <div class="absolute inset-0 flex items-center justify-center bg-black/20 group-hover/video:bg-black/30 transition-colors">
                    <div class="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/40 group-hover/video:scale-110 transition-transform duration-300">
                        <svg class="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                </div>
            </div>
        `;
    } 
    
    if (item.type === 'logo-card') {
        return `
            <div class="w-full h-full bg-stone-900 flex items-center justify-center p-8 group-hover:bg-stone-800 transition-colors duration-500">
                <img src="${item.src}" alt="${item.alt}" class="w-2/3 h-2/3 object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-300">
            </div>
        `;
    }

    const img = `<img src="${item.src}" alt="${item.alt}" loading="lazy" width="${item.width || ''}" height="${item.height || ''}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">`;

    // La variante móvil es solo para la miniatura. El lightbox se alimenta de
    // `item.src` desde getTriggerLinkHTML, así que a pantalla completa sigue
    // llegando el original: aquí se recorta a 213px de ancho, allí no.
    return item.srcMobile
        ? `<picture class="contents"><source media="(max-width: 768px)" srcset="${item.srcMobile}" type="image/webp">${img}</picture>`
        : img;
}

/**
 * Genera los links ocultos de sub-imágenes para ser enlazados por el lightbox.
 */
function getHiddenSubImagesHTML(item, galleryId) {
    if (!item.subImages || item.subImages.length === 0) return '';
    return item.subImages.map(subItem => `
        <a href="${subItem.src}" data-href="${subItem.src}" class="glightbox hidden" data-gallery="${galleryId}" data-type="image" aria-label="${subItem.alt || ''}"></a>
    `).join('');
}

/**
 * Genera los textos flotantes (título y subtítulo) sobre el componente de la cuadrícula.
 */
function getOverlayHTML(item) {
    if (!item.title && !item.subtitle) return '';

    const titleHTML = item.title ? `<p class="text-white font-serif font-bold text-sm md:text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300">${item.title}</p>` : '';
    const subtitleHTML = item.subtitle ? `<p class="text-gray-200 text-xs md:text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">${item.subtitle}</p>` : '';

    return `
        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3 md:p-6">
            <div>
                ${titleHTML}
                ${subtitleHTML}
            </div>
        </div>
    `;
}

/**
 * Genera el enlace disparador de modal de YouTube o Lightbox GLightbox.
 */
function getTriggerLinkHTML(item, galleryId) {
    if (item.type === 'youtube') {
        return `<a href="https://www.youtube.com/watch?v=${item.youtubeId}" data-video-id="${item.youtubeId}" class="youtube-modal-trigger absolute inset-0 z-10" aria-label="${item.alt}"></a>`;
    }
    const triggerDataType = item.type === 'video' ? 'video' : 'image';
    return `<a href="${item.src}" data-href="${item.src}" class="glightbox absolute inset-0 z-10" data-gallery="${galleryId}" data-type="${triggerDataType}" aria-label="${item.alt}"></a>`;
}

/**
 * Genera el HTML unitario de un card para el Bento. Ensambla todas sus partes.
 */
function getGridItemHTML(item, index, options = {}, oculta = '') {
    const spanClass = getSpanClass(item.layout);
    const galleryId = getGalleryId(item, index, options);
    
    // Armado de componentes internos
    const mediaHTML = getMediaContentHTML(item);
    const badgeHTML = getNewBadgeHTML(item);
    const overlayHTML = getOverlayHTML(item);
    const triggerLinkHTML = getTriggerLinkHTML(item, galleryId);
    const hiddenLinksHTML = getHiddenSubImagesHTML(item, galleryId);

    return `
        <div class="${spanClass} relative group overflow-hidden rounded-2xl shadow-lg${oculta && ` ${oculta}`}"${oculta && ' data-foto-extra'}>
            ${mediaHTML}
            ${badgeHTML}
            ${overlayHTML}
            ${triggerLinkHTML}
            ${hiddenLinksHTML}
        </div>
    `;
}

/**
 * Clase que esconde una foto (o el botón) según en qué pantallas le toque.
 */
function claseOculta(enMovil, enEscritorio) {
    if (enMovil && enEscritorio) return 'hidden';
    if (enMovil) return 'max-md:hidden';
    return enEscritorio ? 'md:hidden' : '';
}

/**
 * El botón solo sale en las pantallas donde hay fotos escondidas.
 */
function getVerMasHTML(enMovil, enEscritorio) {
    if (!enMovil && !enEscritorio) return '';
    return `
        <div class="mt-8 text-center ${claseOculta(!enMovil, !enEscritorio)}">
            ${getVerMasButtonHTML({ texto: 'Ver más fotos', controla: 'bento-grid' })}
        </div>
    `;
}

/**
 * Enseña las fotos que esconde «Ver más fotos» y lleva el foco a la primera, para que
 * con teclado no se pierda cuando el botón desaparece.
 * @param {Element} root Contenedor donde se pintó el bento.
 * @param {() => void} [alAbrir]
 */
export function activarVerMas(root, alAbrir) {
    const boton = root.querySelector('[data-gallery-more]');
    boton?.addEventListener('click', () => {
        const ocultas = [...root.querySelectorAll('[data-foto-extra]')];
        // En cada pantalla se esconden fotos distintas: el foco va a la primera que no se veía.
        const primera = ocultas.find(foto => foto.offsetParent === null) ?? ocultas[0];
        ocultas.forEach(foto => {
            foto.classList.remove('hidden', 'max-md:hidden', 'md:hidden');
            foto.removeAttribute('data-foto-extra');
        });
        primera?.querySelector('a')?.focus({ preventScroll: true });
        boton.parentElement.remove();
        alAbrir?.();
    });
}

/**
 * Función principal que orquesta y retorna todo el layout Bento.
 *
 * Las galerías largas salen recortadas, con «Ver más fotos». Las escondidas siguen en el
 * HTML: Google las ve, el visor las recorre y, al ir con `loading="lazy"`, no se descargan
 * hasta que se enseñan.
 */
export function getBentoGridHTML(items, options = {}) {
    if (!items || items.length === 0) return '';

    const optimalCols = columnasUsadas(items);
    const movil = calcularCorte(items, 'movil');
    const escritorio = calcularCorte(items, 'escritorio', optimalCols);

    const gridItemsHTML = items.map((item, index) =>
        getGridItemHTML(item, index, options, claseOculta(movil.has(index), escritorio.has(index)))
    ).join('');

    const gridColsOptions = {
        1: 'md:grid-cols-1',
        2: 'md:grid-cols-2',
        3: 'md:grid-cols-3',
        4: 'md:grid-cols-4'
    };
    
    const dynamicGridClass = gridColsOptions[optimalCols] || 'md:grid-cols-4';

    return `
        <div id="bento-grid" class="grid grid-cols-2 ${dynamicGridClass} gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[250px] grid-flow-row-dense" data-animation="fadeInUp" data-animation-delay="0.2s">
            ${gridItemsHTML}
        </div>
        ${getVerMasHTML(movil.size > 0, escritorio.size > 0)}
    `;
}
