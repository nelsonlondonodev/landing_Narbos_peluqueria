import { getVideoSectionHTML } from '../components/VideoSection.js';

/**
 * Pinta la sección de video de una página de servicio en desarrollo.
 *
 * En producción la inyecta el SSG, porque el rastreador tiene que ver el marcado que
 * respalda el `VideoObject`. Aquí solo se cubre el caso de trabajar contra el código
 * fuente sin pasar por el build, y por eso se comprueba que el contenedor esté vacío:
 * sobre `dist` no debe volver a pintar nada.
 *
 * @param {{video?: import('../components/VideoSection.js').VideoSectionData}|undefined} pagina
 *   Entrada de `pagesData` de la página actual.
 * @param {import('../App.js').App} app - Resuelve las rutas según la profundidad.
 */
export function pintarSeccionVideo(pagina, app) {
    const root = document.getElementById('video-section-root');
    if (!root || root.children.length > 0 || !pagina?.video) return;

    root.innerHTML = getVideoSectionHTML(app.resolveDeep(pagina.video));
}
