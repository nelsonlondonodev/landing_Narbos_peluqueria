import { getNewBadgeHTML } from '../utils/newBadge.js';
import { trackClarityEvent } from '../utils/clarity.js';

/**
 * Historia de una clienta: el mismo servicio de principio a fin, para que se vea que
 * todas las fotos son de la misma persona y en qué orden se hizo.
 *
 * Un carril horizontal con scroll-snap: primero un comparador antes/después que se
 * arrastra y luego los pasos numerados. Encima, una línea de pasos que lleva a cada
 * tarjeta y marca la que está a la vista. Se alimenta de `pagesData[clave].historias`.
 *
 * @typedef {Object} FotoHistoria
 * @property {string} src
 * @property {string} alt
 *
 * @typedef {FotoHistoria & { etiqueta: string, texto: string }} PasoHistoria
 *
 * @typedef {Object} Historia
 * @property {string} id - Estable: identifica la historia en Clarity.
 * @property {string} eyebrow
 * @property {string} title
 * @property {string} subtitle
 * @property {{ antes: FotoHistoria, despues: FotoHistoria }} comparador
 * @property {PasoHistoria[]} pasos
 * @property {string} [videoId] - Short con el servicio completo.
 * @property {string} [addedAt] - Etiqueta «Nuevo» (ver `newBadge.js`).
 * @property {number} [badgeDurationDays]
 */

const TARJETA = 'historia-tarjeta shrink-0 snap-start w-[78%] sm:w-[46%] lg:w-[31%]';
const MARCO = 'relative aspect-[3/4] rounded-xl overflow-hidden bg-brand-light/30 shadow-lg';
const PASTILLA = 'absolute bottom-3 px-2.5 py-1 rounded-full bg-white/90 text-[0.7rem] font-semibold tracking-[0.15em] uppercase text-brand-gray-dark pointer-events-none';

/** Clases de un botón de la línea de pasos, activo o no. */
const PASO_ACTIVO = ['bg-brand-green', 'text-white', 'border-brand-green'];
const PASO_INACTIVO = ['bg-white', 'text-brand-gray-dark', 'border-brand-gray-dark/15'];

/**
 * @param {Historia['comparador']} comparador
 * @param {Historia} historia
 */
function getComparadorHTML(comparador, historia) {
    return `
        <li class="${TARJETA}" data-historia-tarjeta="0">
            <div class="historia-comparador ${MARCO} select-none" style="--pos: 50%">
                <img src="${comparador.antes.src}" alt="${comparador.antes.alt}" width="720" height="960"
                     loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover">
                <img src="${comparador.despues.src}" alt="${comparador.despues.alt}" width="720" height="960"
                     loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover"
                     style="clip-path: inset(0 0 0 var(--pos))">
                <div class="absolute inset-y-0 w-0.5 bg-white shadow pointer-events-none" style="left: var(--pos)">
                    <span class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-brand-green font-bold" aria-hidden="true">⇆</span>
                </div>
                <span class="${PASTILLA} left-3">Antes</span>
                <span class="${PASTILLA} right-3">Después</span>
                ${getNewBadgeHTML(historia)}
                <input type="range" min="0" max="100" value="50" step="1"
                       class="historia-comparador-control absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                       aria-label="Comparar el antes y el después: desliza a los lados">
            </div>
            <p class="mt-3 text-sm text-brand-gray-dark/80"><strong class="text-brand-gray-dark">Antes y después.</strong> Desliza para comparar.</p>
        </li>`;
}

/**
 * @param {PasoHistoria} paso
 * @param {number} numero - Desde 1.
 */
function getPasoHTML(paso, numero) {
    return `
        <li class="${TARJETA}" data-historia-tarjeta="${numero}">
            <div class="${MARCO}">
                <img src="${paso.src}" alt="${paso.alt}" width="720" height="960"
                     loading="lazy" decoding="async" class="w-full h-full object-cover">
                <span class="absolute top-3 left-3 w-8 h-8 rounded-full bg-brand-green text-white font-bold flex items-center justify-center shadow" aria-hidden="true">${numero}</span>
            </div>
            <p class="mt-3 text-sm text-brand-gray-dark/80"><strong class="text-brand-gray-dark">${numero}. ${paso.etiqueta}.</strong> ${paso.texto}</p>
        </li>`;
}

/**
 * Línea de pasos: el comparador y luego cada paso, con su número.
 * @param {Historia} historia
 */
function getLineaPasosHTML(historia) {
    const etiquetas = ['Antes y después', ...historia.pasos.map((p, i) => `${i + 1}. ${p.etiqueta}`)];
    return etiquetas.map((texto, i) => `
        <li class="shrink-0">
            <button type="button" data-historia-ir="${i}"
                    class="historia-paso px-3 py-1.5 rounded-full border text-sm font-medium whitespace-nowrap transition-colors ${(i === 0 ? PASO_ACTIVO : PASO_INACTIVO).join(' ')}"
                    ${i === 0 ? 'aria-current="step"' : ''}>${texto}</button>
        </li>`).join('');
}

const FLECHA = 'historia-flecha w-10 h-10 rounded-full border border-brand-gray-dark/15 bg-white text-brand-gray-dark hover:bg-brand-green hover:text-white transition-colors flex items-center justify-center';

/**
 * @param {Historia} historia
 * @returns {string}
 */
export function getHistoriaClientaHTML(historia) {
    const video = historia.videoId ? `
        <button type="button" class="youtube-modal-trigger mt-6 inline-flex items-center gap-3 rounded-lg bg-brand-green px-5 py-3 text-base font-semibold text-white shadow-lg hover:bg-[#5a634b] transition-colors"
                data-video-id="${historia.videoId}" data-clarity-event="historia_video">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
            Ver el vídeo completo
        </button>` : '';

    return `
        <section class="historia-clienta text-left mb-16 md:mb-20" data-historia="${historia.id}" aria-labelledby="historia-${historia.id}" data-animation="fadeInUp">
            <div class="flex items-end justify-between gap-4 mb-5">
                <div>
                    <p class="text-xs font-semibold tracking-[0.2em] uppercase text-brand-green mb-2">${historia.eyebrow}</p>
                    <h3 id="historia-${historia.id}" class="text-2xl md:text-3xl font-serif font-bold text-brand-gray-dark">${historia.title}</h3>
                    <p class="mt-1 text-brand-gray-dark/70">${historia.subtitle}</p>
                </div>
                <div class="hidden md:flex gap-2 shrink-0">
                    <button type="button" class="${FLECHA}" data-historia-mover="-1" aria-label="Paso anterior">←</button>
                    <button type="button" class="${FLECHA}" data-historia-mover="1" aria-label="Paso siguiente">→</button>
                </div>
            </div>
            <ol class="historia-linea flex gap-2 overflow-x-auto [scrollbar-width:none] pb-1 mb-4" aria-label="Pasos del servicio">
                ${getLineaPasosHTML(historia)}
            </ol>
            <ol class="historia-carril flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4"
                tabindex="0" aria-label="${historia.title}: fotos de la misma clienta, en orden">
                ${getComparadorHTML(historia.comparador, historia)}
                ${historia.pasos.map((paso, i) => getPasoHTML(paso, i + 1)).join('')}
            </ol>
            ${video}
        </section>`;
}

/**
 * Copia de la historia con las rutas de sus fotos resueltas para la página actual.
 * `App.resolveDeep` solo mira el primer nivel, y aquí las fotos van anidadas.
 * @param {Historia} historia
 * @param {(ruta: string) => string} resolver
 * @returns {Historia}
 */
export function resolverRutasHistoria(historia, resolver) {
    const foto = (f) => ({ ...f, src: resolver(f.src) });
    return {
        ...historia,
        comparador: { antes: foto(historia.comparador.antes), despues: foto(historia.comparador.despues) },
        pasos: historia.pasos.map(foto)
    };
}

/**
 * @param {Historia[]} historias
 * @returns {string}
 */
export function getHistoriasClientaHTML(historias) {
    return historias.map(getHistoriaClientaHTML).join('');
}

/**
 * Índice de la tarjeta más cercana al borde izquierdo del carril.
 * @param {HTMLElement} carril
 * @param {HTMLElement[]} tarjetas
 */
function tarjetaVisible(carril, tarjetas) {
    const inicio = carril.getBoundingClientRect().left;
    let mejor = 0;
    let distancia = Infinity;
    tarjetas.forEach((t, i) => {
        const d = Math.abs(t.getBoundingClientRect().left - inicio);
        if (d < distancia) { distancia = d; mejor = i; }
    });
    return mejor;
}

/**
 * Da vida a las historias ya pintadas en `root`: comparador, línea de pasos y flechas.
 * @param {ParentNode} root
 */
export function initHistoriasClienta(root) {
    root.querySelectorAll('.historia-clienta').forEach(historia => {
        const id = historia.getAttribute('data-historia') || '';
        const carril = /** @type {HTMLElement} */ (historia.querySelector('.historia-carril'));
        const tarjetas = /** @type {HTMLElement[]} */ ([...historia.querySelectorAll('[data-historia-tarjeta]')]);
        const botones = /** @type {HTMLElement[]} */ ([...historia.querySelectorAll('[data-historia-ir]')]);
        if (!carril || !tarjetas.length) return;

        let activa = 0;
        const marcar = (i) => {
            if (i === activa) return;
            activa = i;
            botones.forEach((b, j) => {
                const on = j === i;
                b.classList.remove(...(on ? PASO_INACTIVO : PASO_ACTIVO));
                b.classList.add(...(on ? PASO_ACTIVO : PASO_INACTIVO));
                if (on) {
                    b.setAttribute('aria-current', 'step');
                    b.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
                } else {
                    b.removeAttribute('aria-current');
                }
            });
        };
        const ir = (i) => carril.scrollTo({ left: tarjetas[i].offsetLeft - carril.offsetLeft, behavior: 'smooth' });

        // En escritorio caben tres tarjetas: las últimas nunca llegan al borde izquierdo.
        // Al final del carril manda el paso pulsado o, si se llegó deslizando, el último.
        let pulsado = /** @type {number|null} */ (null);
        let pendiente = false;
        carril.addEventListener('scroll', () => {
            if (pendiente) return;
            pendiente = true;
            requestAnimationFrame(() => {
                pendiente = false;
                const alFinal = carril.scrollLeft + carril.clientWidth >= carril.scrollWidth - 4;
                marcar(alFinal ? (pulsado ?? tarjetas.length - 1) : tarjetaVisible(carril, tarjetas));
            });
        }, { passive: true });
        ['wheel', 'touchstart', 'pointerdown'].forEach(evento =>
            carril.addEventListener(evento, () => { pulsado = null; }, { passive: true }));

        historia.addEventListener('click', (e) => {
            const destino = /** @type {HTMLElement} */ (e.target).closest('[data-historia-ir], [data-historia-mover]');
            if (!destino) return;
            const irA = destino.getAttribute('data-historia-ir');
            const indice = Math.max(0, Math.min(tarjetas.length - 1,
                irA !== null ? Number(irA) : activa + Number(destino.getAttribute('data-historia-mover'))));
            pulsado = indice;
            marcar(indice);
            ir(indice);
            trackClarityEvent('historia_paso', { historia_paso: `${id}:${indice}` });
        });

        const comparador = /** @type {HTMLElement|null} */ (historia.querySelector('.historia-comparador'));
        const control = /** @type {HTMLInputElement|null} */ (historia.querySelector('.historia-comparador-control'));
        if (comparador && control) {
            let medido = false;
            control.addEventListener('input', () => {
                comparador.style.setProperty('--pos', `${control.value}%`);
                if (!medido) { medido = true; trackClarityEvent('historia_comparador', { historia_comparador: id }); }
            });
        }
    });
}
