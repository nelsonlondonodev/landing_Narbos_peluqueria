import { getVideoSectionHTML } from '../components/VideoSection.js';
import { removeExpiredBadges } from './newBadge.js';

/**
 * Pone a punto la sección de video de una página de servicio.
 *
 * En producción la inyecta el SSG, porque el rastreador tiene que ver el marcado que
 * respalda el `VideoObject`. Aquí solo se pinta si el contenedor llega vacío, que es el
 * caso de trabajar contra el código fuente sin pasar por el build.
 *
 * Al llegar escrita desde el build, su etiqueta «Nuevo» puede haber caducado: se retira
 * aquí para que ninguna página con video tenga que acordarse.
 *
 * @param {{video?: import('../components/VideoSection.js').VideoSectionData}|undefined} pagina
 *   Entrada de `pagesData` de la página actual.
 * @param {import('../App.js').App} app - Resuelve las rutas según la profundidad.
 */
export function initSeccionVideo(pagina, app) {
    const root = document.getElementById('video-section-root');
    if (!root) return;

    if (root.children.length === 0 && pagina?.video) {
        root.innerHTML = getVideoSectionHTML(app.resolveDeep(pagina.video));
    }
    removeExpiredBadges(root);
}
