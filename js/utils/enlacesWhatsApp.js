import { getWhatsAppUrl } from '../config.js';

/**
 * Escribe el destino de los enlaces de WhatsApp que el HTML declara solo con su mensaje:
 * `<a data-whatsapp="Hola, leí su artículo…">`. El número sale de `siteConfig`.
 *
 * En producción lo hace el SSG, así que el enlace funciona sin JavaScript. En el navegador
 * solo actúa al trabajar contra el código fuente, donde llegan sin `href`.
 *
 * @param {ParentNode} root
 */
export function enlazarWhatsApp(root) {
    root.querySelectorAll('a[data-whatsapp]:not([href])').forEach(enlace => {
        const mensaje = enlace.getAttribute('data-whatsapp').trim();
        if (mensaje) enlace.setAttribute('href', getWhatsAppUrl(mensaje));
    });
}
