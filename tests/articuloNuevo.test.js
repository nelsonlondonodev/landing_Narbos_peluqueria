import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { anadirAlListado, crearArticuloHTML, MARCADORES_DE_CONTENIDO } from '../scripts/plantillaArticulo.js';

const leer = (ruta) => readFileSync(new URL(`../${ruta}`, import.meta.url), 'utf8');
const PLANTILLA = leer('blog/article.template.html');

// Con lo que rompería la página o el JSON-LD si no se escapara.
const ARTICULO = {
    titulo: 'El "secreto" del cabello & $& el agua de Chía', tituloCorto: 'El secreto', slug: 'secreto-cabello-chia',
    descripcion: 'Lo que dice Narbo\'s sobre el "secreto".', categoria: 'Peluquería', iso: '2026-12-26',
    fecha: '26 de diciembre de 2026', imagen: 'foto.webp', alt: 'Cabello "brillante"',
    faqs: [{ pregunta: '¿Sirve el agua fría?', respuesta: 'Sí </script> un poco.' }, { pregunta: '¿Y el "vinagre"?', respuesta: 'No.' }]
};
const abrir = (articulo) => {
    const html = crearArticuloHTML(PLANTILLA, articulo);
    const { document } = new JSDOM(html).window;
    const schemas = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => JSON.parse(s.textContent));
    return { html, document, schemas };
};

test('sale con título, imagen, descripción, fecha y WhatsApp', () => {
    const { document } = abrir(ARTICULO);
    const meta = (nombre) => document.querySelector(`meta[property="${nombre}"], meta[name="${nombre}"]`).content;
    assert.equal(document.title, `${ARTICULO.titulo} | Narbo's Salón Spa`);
    assert.equal(document.querySelector('h1').textContent.trim(), ARTICULO.titulo);
    assert.equal(document.querySelector('h1').dataset.breadcrumb, 'El secreto');
    assert.equal(meta('description'), ARTICULO.descripcion);
    assert.equal(meta('og:image'), 'https://narbossalon.com/blog/articles/images/foto.webp');
    assert.equal(document.querySelector('figure img').alt, ARTICULO.alt);
    assert.equal(document.querySelector('time').dateTime, '2026-12-26');
    assert.ok(document.querySelector('a[data-whatsapp]').dataset.whatsapp.includes(ARTICULO.titulo));
});

test('el JSON-LD lleva los mismos textos, sin barras de más', () => {
    const [articulo, faq] = abrir(ARTICULO).schemas;
    assert.equal(articulo.headline, ARTICULO.titulo);
    assert.equal(articulo.datePublished, '2026-12-26T08:00:00-05:00');
    assert.equal(faq.mainEntity[0].acceptedAnswer.text, 'Sí </script> un poco.');
});

test('pinta todas las preguntas, y sin ninguna quita la sección', () => {
    const con = abrir(ARTICULO).document.querySelectorAll('#article-faq details h3');
    assert.deepEqual([...con].map(h => h.textContent), ARTICULO.faqs.map(f => f.pregunta));
    const sin = abrir({ ...ARTICULO, faqs: [] });
    assert.equal(sin.document.querySelector('#article-faq'), null);
    assert.equal(sin.schemas.length, 1);
});

test('solo quedan por rellenar los marcadores del contenido', () => {
    const quedan = [...abrir(ARTICULO).html.matchAll(/\{\{(\w+)\}\}/g)].map(m => m[1]);
    assert.deepEqual([...new Set(quedan)].sort(), [...MARCADORES_DE_CONTENIDO, 'maps_mapa'].sort());
    assert.throws(() => crearArticuloHTML(PLANTILLA.replace('{{slug_articulo}}', '{{otro}}'), ARTICULO), /otro/);
});

test('las secciones de la plantilla cierran donde toca', () => {
    assert.equal(PLANTILLA.match(/<section/g).length, PLANTILLA.match(/<\/section>/g).length);
});

test('entra el primero en el listado, con los textos intactos', async () => {
    const db = anadirAlListado(leer('js/data/articles.js'), ARTICULO);
    const { default: articles } = await import(`data:text/javascript,${encodeURIComponent(db)}`);
    assert.equal(articles[0].title, ARTICULO.titulo);
    assert.equal(articles[0].description, ARTICULO.descripcion);
    assert.equal(articles[0].link, '/blog/articles/secreto-cabello-chia');
    assert.deepEqual(Object.keys(articles[0]).sort(), Object.keys(articles[1]).filter(k => k !== 'featured').sort());
});
