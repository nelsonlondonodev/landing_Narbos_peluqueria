/**
 * Visor de fotos (GLightbox) compartido por todas las galerías.
 *
 * Se llama DESPUÉS de pintar la galería: GLightbox solo engancha los enlaces `.glightbox`
 * que existen al crearse. Si se crea antes, el clic sigue el enlace y el navegador abre
 * el `.webp` suelto, sin flechas ni botón de cerrar (pasó en estética, que pinta la
 * galería tras un `import()` asíncrono).
 *
 * Una sola instancia por página: si otra galería vuelve a llamarlo, la anterior se
 * destruye para que el clic no abra dos visores.
 */

const OPCIONES_BASE = {
    selector: '.glightbox',
    touchNavigation: true,
    loop: true,
    zoomable: true,
    openEffect: 'zoom',
    closeEffect: 'zoom'
};

// GLightbox llega por <script defer> antes que los módulos, pero si el CDN tarda se
// reintenta un rato (2 s) en vez de para siempre.
const REINTENTOS = 20;
const ESPERA_MS = 100;

let instancia = null;

/**
 * Crea el visor sobre los enlaces `.glightbox` que hay ahora en la página.
 * @param {object} [opciones] Opciones de GLightbox que se suman a las comunes.
 * @param {(visor: object) => void} [alCrear] Recibe la instancia cuando existe.
 */
export function initLightbox(opciones = {}, alCrear, intentos = REINTENTOS) {
    if (typeof GLightbox === 'undefined') {
        if (intentos > 0) setTimeout(() => initLightbox(opciones, alCrear, intentos - 1), ESPERA_MS);
        return;
    }

    if (instancia) {
        try { instancia.destroy(); } catch { /* ya estaba cerrada */ }
    }
    instancia = GLightbox({ ...OPCIONES_BASE, ...opciones });
    asegurarCapaSuperior();
    alCrear?.(instancia);
}

/** El visor tiene que quedar por encima de la navbar y del botón flotante de WhatsApp. */
function asegurarCapaSuperior() {
    if (document.getElementById('glightbox-critical-styles')) return;
    const style = document.createElement('style');
    style.id = 'glightbox-critical-styles';
    style.textContent = '.glightbox-container { z-index: 99999 !important; }';
    document.head.appendChild(style);
}
