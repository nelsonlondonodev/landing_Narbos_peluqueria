import { SITE_URL } from '../js/config.js';
import { MARCADORES_MAPS } from './mapsEnlaces.js';
import { escapeHTML } from '../js/utils/escapeHTML.js';

/**
 * Rellena `blog/article.template.html` con los datos de un artículo nuevo. Es puro: no
 * pregunta ni escribe archivos (eso es de `create-article.js`), y así se puede probar.
 *
 * Los marcadores de la plantilla y los del generador se llamaban distinto, y los artículos
 * salían sin título, imagen ni datos para Google (hasta el 2026-12-26).
 *
 * @typedef {Object} ArticuloNuevo
 * @property {string} titulo
 * @property {string} tituloCorto - El de la miga de pan.
 * @property {string} slug
 * @property {string} descripcion
 * @property {string} categoria
 * @property {string} iso - `AAAA-MM-DD`.
 * @property {string} fecha - «26 de diciembre de 2026».
 * @property {string} imagen - Nombre del archivo en `blog/articles/images/`.
 * @property {string} alt
 * @property {{ pregunta: string, respuesta: string }[]} faqs
 */

/** Los escribe la persona: mientras queden, el build no deja publicar el artículo. */
export const MARCADORES_DE_CONTENIDO = Object.freeze([
    'introduccion_texto', 'bloques_contenido_dinamico', 'titulo_seccion_1', 'fuente_1', 'fuente_1_url'
]);

const HUECO_SCHEMA = '<!-- JSON-LD Schema base se inyectará aquí en cada artículo -->';
const SECCION_FAQ = /[ \t]*<!-- FAQ SECTION -->\s*<section id="article-faq"[\s\S]*?<\/section>\n?/;
const ITEM_FAQ = /<details[\s\S]*?<\/details>/;

const rutaImagen = (imagen) => `/blog/articles/images/${imagen}`;

const rellenar = (html, valores) =>
    html.replace(/\{\{(\w+)\}\}/g, (marcador, nombre) => nombre in valores ? escapeHTML(valores[nombre]) : marcador);

/** @param {ArticuloNuevo} articulo */
function schemaHTML({ titulo, descripcion, slug, iso, imagen, faqs }) {
    // Google avisa si la fecha va sin hora ni zona: las 8:00 de Bogotá es la convención
    // del resto de artículos. El `lastmod` del sitemap sale de `dateModified`.
    const fecha = `${iso}T08:00:00-05:00`;
    const organizacion = { '@type': 'Organization', name: "Narbo's Salón Spa" };
    const schemas = [{
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: titulo,
        description: descripcion,
        image: `${SITE_URL}${rutaImagen(imagen)}`,
        author: organizacion,
        publisher: organizacion, // El logo lo añade el build.
        datePublished: fecha,
        dateModified: fecha,
        mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/articles/${slug}` }
    }];

    if (faqs.length) {
        schemas.push({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map(({ pregunta, respuesta }) => ({
                '@type': 'Question',
                name: pregunta,
                acceptedAnswer: { '@type': 'Answer', text: respuesta }
            }))
        });
    }

    // `<` escapado: un «</script>» en el texto cerraría el bloque.
    return schemas
        .map(schema => `<script type="application/ld+json">${JSON.stringify(schema, null, 2).replace(/</g, '\\u003c')}</script>`)
        .join('\n    ');
}

/**
 * @param {string} plantilla
 * @param {ArticuloNuevo} articulo
 * @returns {string}
 */
export function crearArticuloHTML(plantilla, articulo) {
    if (!plantilla.includes(HUECO_SCHEMA)) throw new Error('La plantilla no tiene el hueco del JSON-LD.');
    const seccion = plantilla.match(SECCION_FAQ)?.[0];
    const item = seccion?.match(ITEM_FAQ)?.[0];
    if (!item) throw new Error('La plantilla no tiene la sección de preguntas frecuentes.');

    const items = articulo.faqs.map(({ pregunta, respuesta }) =>
        rellenar(item, { pregunta_frecuente: pregunta, respuesta_frecuente: respuesta }));

    const html = rellenar(
        plantilla.replace(SECCION_FAQ, () => items.length ? seccion.replace(item, () => items.join('\n                  ')) : ''),
        {
            titulo_articulo: articulo.titulo,
            titulo_articulo_formateado: articulo.titulo,
            titulo_corto_breadcrumb: articulo.tituloCorto,
            descripcion_seo: articulo.descripcion,
            slug_articulo: articulo.slug,
            ruta_imagen_destacada: rutaImagen(articulo.imagen),
            alt_imagen_destacada: articulo.alt,
            iso_fecha: articulo.iso,
            fecha_publicacion: articulo.fecha
        }
    );

    const desconocidos = [...html.matchAll(/\{\{(\w+)\}\}/g)].map(([, nombre]) => nombre)
        .filter(nombre => !MARCADORES_DE_CONTENIDO.includes(nombre) && !MARCADORES_MAPS.includes(nombre)); // Los de Maps, el build.
    if (desconocidos.length) throw new Error(`La plantilla tiene marcadores que el generador no conoce: ${[...new Set(desconocidos)].join(', ')}`);

    return html.replace(HUECO_SCHEMA, () => schemaHTML(articulo));
}

/**
 * Entrada de `js/data/articles.js`, delante de las demás.
 * @param {string} db
 * @param {ArticuloNuevo} articulo
 * @returns {string}
 */
export function anadirAlListado(db, articulo) {
    const INICIO = 'const articles = [';
    if (!db.includes(INICIO)) throw new Error('No encuentro la lista en js/data/articles.js.');
    const texto = (valor) => `'${valor.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

    return db.replace(INICIO, () => `${INICIO}
    {
        id: ${texto(articulo.slug)},
        date: ${texto(articulo.fecha)},
        isoDate: ${texto(articulo.iso)},
        category: ${texto(articulo.categoria)},
        title: ${texto(articulo.titulo)},
        description: ${texto(articulo.descripcion)},
        image: ${texto(rutaImagen(articulo.imagen))},
        alt: ${texto(articulo.alt)},
        link: ${texto(`/blog/articles/${articulo.slug}`)}
    },`);
}
