/**
 * @typedef {Object} SocialLink
 * @property {string} name - Nombre de la red social.
 * @property {string} url - Enlace al perfil.
 * @property {string} iconPath - Path del icono SVG.
 */

/**
 * @typedef {Object} ContactInfo
 * @property {string} phone - Teléfono de contacto.
 * @property {string} whatsapp - Número de WhatsApp (limpio).
 * @property {string} email - Correo electrónico.
 * @property {string} address - Dirección física.
 * @property {string} mapsLink - Enlace a Google Maps.
 * @property {string} mapsEmbed - Mapa de Google para incrustar en un iframe.
 */

/**
 * Configuración de entorno y Rutas Base.
 */
const getEnvironmentConfig = () => {
    const hasWindow = typeof window !== 'undefined';
    if (!hasWindow) return { isGitHubPages: false, needsHtml: false };

    const { hostname, protocol } = window.location;
    const isGitHub = hostname.includes('github.io');
    const isProd = ['narbossalon.com', 'www.narbossalon.com'].includes(hostname);
    const isLocalF = protocol.startsWith('file:');
    const isLocalS = ['localhost', '127.0.0.1'].some(h => hostname.includes(h));

    return {
        isGitHubPages: isGitHub,
        needsHtml: !isProd || isGitHub || isLocalF || isLocalS
    };
};

const env = getEnvironmentConfig();
export const needsHtmlExtension = env.needsHtml;

// Nota: El nombre 'landing_Narbos_peluqueria' se mantiene por compatibilidad con el repositorio original y despliegue.
const repoName = '/landing_Narbos_peluqueria'; 

export const BASE_PATH = env.isGitHubPages ? repoName : '';

/**
 * Normaliza un path eliminando slashes duplicados e iniciales.
 * @param {string} path 
 * @returns {string}
 */
const normalizePath = (path) => path.replace(/^\/+/, '').replace(/\/+/g, '/');

/**
 * Resuelve una ruta de navegación (URL).
 * @param {string} path - Ruta base (ej: 'nosotros')
 * @param {string} prefix - Prefijo relativo opcional (ej: '../')
 * @returns {string} URL terminada.
 */
export const resolveRoute = (path, prefix = '') => {
    if (!path || path === '/' || path === '') return prefix || './';
    if (path.startsWith('http') || path.startsWith('mailto:') || path.startsWith('tel:') || path.startsWith('#')) {
        return path;
    }

    let cleanPath = normalizePath(path);
    let safePrefix = prefix ? (prefix.endsWith('/') ? prefix : `${prefix}/`) : '';

    // Lógica de archivos físicos (.html)
    // Solo agregamos .html si nos encontramos fuera del dominio de producción para asegurar la compatibilidad con Live Server/GitHub Pages.
    if (cleanPath.endsWith('/')) {
        if (needsHtmlExtension) {
            cleanPath += 'index.html';
        }
    } else if (!cleanPath.includes('.') && !cleanPath.endsWith('.html')) {
        if (needsHtmlExtension) {
            cleanPath += '.html';
        }
    }

    return `${safePrefix}${cleanPath}`.replace(/\.\/\.\//g, './');
};

/**
 * Resuelve una ruta de asset (imágenes, fuentes, etc).
 * @param {string} path - Ruta relativa
 * @param {string} prefix - Prefijo relativo opcional
 */
export const resolveAsset = (path, prefix = '') => {
    if (!path) return '';
    if (path.startsWith('http') || path.startsWith('data:')) return path; 
    
    const cleanPath = normalizePath(path);
    // Si el prefijo ya es una URL absoluta o tiene el formato de retroceso ../.., lo usamos directamente
    const safePrefix = prefix ? (prefix.endsWith('/') ? prefix : `${prefix}/`) : '';
    
    return `${safePrefix}${cleanPath}`.replace(/\.\/\.\//g, './');
};

/** Dominio canónico, sin barra final: canónicas, JSON-LD, sitemap y migas de pan. */
export const SITE_URL = 'https://narbossalon.com';

/**
 * @typedef {Object} BusinessLocation
 * @property {string} streetAddress - Calle tal como la escribe la ficha de Google.
 * @property {string} locality - Municipio.
 * @property {string} region - Departamento.
 * @property {string} postalCode - Código postal.
 * @property {string} countryCode - País en ISO 3166-1 (para el schema).
 * @property {string} countryName - País como se lee en la web.
 * @property {number} lat - Latitud del pin de la ficha de Google.
 * @property {number} lng - Longitud del pin de la ficha de Google.
 */

/**
 * Única fuente de la ubicación del salón: de aquí salen la dirección visible del footer y
 * el `PostalAddress` y el `geo` del JSON-LD (scripts/ssg.js). Coordenadas: el pin de la
 * ficha de Google, no el centro de Chía (estaba a ~2,8 km hasta el 2026-12-12).
 * @type {Readonly<BusinessLocation>}
 */
const BUSINESS_LOCATION = Object.freeze({
    streetAddress: 'Bajos del hotel Ibis, Km 2 vía Chía - Cajicá Edificio Quantum, local 118',
    locality: 'Chía',
    region: 'Cundinamarca',
    postalCode: '250001',
    countryCode: 'CO',
    countryName: 'Colombia',
    lat: 4.880794,
    lng: -74.0369066
});

/** Año en que abrió el salón (confirmado por Nelson el 2026-12-26). */
const ANIO_APERTURA = 2013;

/**
 * Años cumplidos que son ciertos cualquier día del año, para escribir «más de X años». Se
 * resta uno porque no se sabe el mes de apertura.
 * @param {Date} [fecha]
 * @returns {number}
 */
export function aniosDeExperiencia(fecha = new Date()) {
    const anio = new Intl.DateTimeFormat('en', { timeZone: 'America/Bogota', year: 'numeric' }).format(fecha);
    return Number(anio) - ANIO_APERTURA - 1;
}

/** Número del salón, con prefijo de país y sin «+». Es el único sitio donde se escribe. */
const NUMERO = '573123462618';

/** @param {string} mensaje */
const enlaceWhatsApp = (mensaje) => `https://wa.me/${NUMERO}?text=${encodeURIComponent(mensaje)}`;

/**
 * Configuración global del sitio.
 */
export const siteConfig = Object.freeze({
    version: "2.8.101", // Versión actualizada
    basePath: BASE_PATH,
    socialLinks: [
        {
            name: "WhatsApp",
            url: enlaceWhatsApp("hola, ¡Te hablo desde la web de Narbos Salón!"),
            iconPath: "M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.8 0-66.3-8.8-94.3-25.7l-6.7-4-69.8 18.3L72 359.2l-4.5-7c-18.9-29.5-29.9-63.5-29.9-98.8 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"
        },
        {
            name: "Instagram",
            url: "https://www.instagram.com/narbos_salon_spa/",
            iconPath: "M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9 26.3 26.2 58 34.4 93.9 36.2 37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"
        },
        {
            name: "Facebook",
            url: "https://www.facebook.com/p/Narbos-Spa-61552033490282/",
            iconPath: "M504 256C504 119 393 8 256 8S8 119 8 256c0 123.8 90.5 226.4 209.3 245V327.7h-63V256h63v-54.6c0-62.2 37-96.5 93.7-96.5 27.1 0 55.5 4.8 55.5 4.8v61h-31.3c-30.8 0-40.4 19.1-40.4 38.7V256h68.8l-11 71.7h-57.8V501C413.5 482.4 504 379.8 504 256z"
        },
        {
            name: "TikTok",
            url: "https://www.tiktok.com/@narbossalonyspa",
            iconPath: "M448 209.9a210.1 210.1 0 0 1 -122.8-39.25V349.38A162.6 162.6 0 1 1 185.3 189.31V292.8a74.62 74.62 0 1 0 52.23 71.18V0l88 0a121.18 121.18 0 0 0 122.4 121.18c0 34.13-13.43 65.29-35.12 88.72z"
        },
        {
            name: "YouTube",
            url: "https://www.youtube.com/channel/UCzcJjM0hpoMy3C2pmk7Jfxg",
            iconPath: "M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.503 48.284 47.824C117.219 448 288 448 288 448s170.781 0 213.371-11.486c23.497-6.321 42.003-24.175 48.284-47.824 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z",
            viewBox: "0 0 576 512"
        }
    ],
    location: BUSINESS_LOCATION,
    contact: {
        phone: `+${NUMERO}`,
        whatsapp: NUMERO,
        email: "contacto@narbossalon.com",
        address: `${BUSINESS_LOCATION.streetAddress}, ${BUSINESS_LOCATION.locality}, ${BUSINESS_LOCATION.region}, ${BUSINESS_LOCATION.countryName}.`,
        mapsLink: "https://maps.app.goo.gl/h3sVPXeiKamdy9KH9",
        mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.3509389748656!2d-74.039479227166!3d4.880758995095013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e4079007a3b0ab7%3A0xb81b9628c4e7ebba!2zUGVsdXF1ZXLDrWEgfCBOYXJib-KAmXMgc2Fsw7NuIHNwYSB8IENoaWE!5e0!3m2!1ses-419!2ses!4v1773042307626!5m2!1ses-419!2ses",
        googleAnalyticsId: "G-7XLWJJBSDL",
        clarityId: "xcdx7c8sub",
        googleMapsApiKey: "___GOOGLE_MAPS_API_KEY___"
    }
});

/** Mensaje de las páginas que no declaran uno propio. */
export const DEFAULT_WHATSAPP_MESSAGE = "Hola, vengo de la web de Narbo's y quiero agendar una cita";

/**
 * Compone un enlace de WhatsApp con el mensaje ya precargado.
 *
 * El mensaje es el único rastro del origen de un lead: llega literal al WhatsApp del
 * salón, así que una frase que nombre la página de la que sale convierte una
 * conversación anónima en atribuible. Escribir la URL entera a mano es lo que dejó 92
 * enlaces sin codificar hasta septiembre de 2026; aquí `encodeURIComponent` es parte
 * del camino, no algo que haya que acordarse de aplicar.
 *
 * @param {string} message - Texto precargado. Es obligatorio a propósito: un enlace sin
 *   mensaje es justo el que no se puede atribuir.
 * @returns {string} URL de wa.me lista para un `href`.
 */
export function getWhatsAppUrl(message) {
    return enlaceWhatsApp(message);
}

/**
 * WhatsApp con un servicio ya escrito en el mensaje.
 * @param {string} servicio
 */
export function getServiceWhatsAppUrl(servicio) {
    return getWhatsAppUrl(`Hola, quisiera agendar una cita para ${servicio}`);
}

