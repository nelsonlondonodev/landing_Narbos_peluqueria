import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

// Una galería sin visor abre el `.webp` suelto en la pestaña, sin flechas ni botón de
// cerrar. Pasó tres veces: maquillaje sin el JS de GLightbox (v2.8.73), el hub de uñas sin
// CSS ni JS, y estética creando el visor antes de pintar la galería (2026-12-13).
const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const IGNORADAS = new Set(['node_modules', 'dist', '.git', '_templates', 'seo_tracking', 'supabase', 'tests']);
// La galería de vídeos de la home abre YouTube, no GLightbox.
const GALERIAS_DE_FOTOS = ['bento-gallery-root', 'hair-gallery-root', 'nails-gallery-root', 'makeup-gallery-root'];

function archivos(dir, extension) {
    return readdirSync(dir).flatMap(nombre => {
        const ruta = join(dir, nombre);
        if (statSync(ruta).isDirectory()) return IGNORADAS.has(nombre) ? [] : archivos(ruta, extension);
        return nombre.endsWith(extension) ? [ruta] : [];
    });
}

for (const ruta of archivos(RAIZ, '.html')) {
    const { document } = new JSDOM(readFileSync(ruta, 'utf8')).window;
    if (!GALERIAS_DE_FOTOS.some(id => document.getElementById(id))) continue;

    test(`${relative(RAIZ, ruta)}: carga GLightbox antes de los módulos`, () => {
        assert.ok(document.querySelector('link[href*="glightbox"][href$=".css"]'), 'falta el CSS de GLightbox');

        const scripts = [...document.querySelectorAll('script[src]')];
        const visor = scripts.findIndex(s => s.src.includes('glightbox') && s.src.endsWith('.js'));
        assert.notEqual(visor, -1, 'falta el JS de GLightbox');
        assert.ok(scripts[visor].defer, 'el JS de GLightbox va con defer');

        const primerModulo = scripts.findIndex(s => s.type === 'module');
        assert.ok(visor < primerModulo, 'GLightbox tiene que ir antes de los módulos de la página');
    });

    // Tres páginas de estética lo cargaban del repo de GitHub, sin versión y bloqueando, y
    // todas de un CDN hasta el 2026-12-26.
    test(`${relative(RAIZ, ruta)}: GLightbox 3.3.1, servido desde vendor/`, () => {
        const urls = [...document.querySelectorAll('link[href*="glightbox"], script[src*="glightbox"]')]
            .map(e => e.getAttribute('href') ?? e.getAttribute('src'));
        assert.deepEqual(urls.filter(url => !url.includes('vendor/glightbox/glightbox-3.3.1.min.')), []);
        assert.deepEqual(urls.filter(url => !existsSync(join(dirname(ruta), url))), []);
    });
}

function llaman(patron) {
    return archivos(join(RAIZ, 'js'), '.js')
        .map(ruta => relative(RAIZ, ruta))
        .filter(ruta => patron.test(readFileSync(join(RAIZ, ruta), 'utf8')));
}

test('solo utils/lightbox.js crea el visor', () => {
    assert.deepEqual(llaman(/\bGLightbox\s*\(/), ['js/utils/lightbox.js']);
});

// Si una página pinta el bento por su cuenta, puede olvidarse del visor o crearlo antes.
test('solo utils/galeria.js pinta galerías de fotos', () => {
    assert.deepEqual(llaman(/\bgetBentoGridHTML\s*\(/).filter(r => r !== 'js/components/BentoGrid.js'), ['js/utils/galeria.js']);
});

function conGLightboxFalso() {
    const creados = [];
    const dom = new JSDOM('<!DOCTYPE html><head></head><body><div id="raiz"></div></body>');
    globalThis.document = dom.window.document;
    globalThis.GLightbox = (opciones) => {
        // Lo que GLightbox podría enganchar en el momento de crearse.
        const enlaces = document.querySelectorAll(opciones.selector).length;
        const visor = { opciones, enlaces, destruido: false, destroy() { this.destruido = true; } };
        creados.push(visor);
        return visor;
    };
    return { creados, raiz: document.getElementById('raiz') };
}

function limpiar() {
    delete globalThis.GLightbox;
    delete globalThis.document;
}

const app = { resolveDeep: item => ({ ...item, src: `/${item.src}` }) };
const config = { gallery: [{ src: 'images/a.webp', alt: 'A', type: 'image' }, { src: 'images/b.webp', alt: 'B', type: 'image' }] };

test('pintarGaleria: pinta y DESPUÉS engancha el visor, con una sola instancia', async () => {
    const { creados, raiz } = conGLightboxFalso();
    const { pintarGaleria } = await import('../js/utils/galeria.js');

    assert.equal(pintarGaleria(raiz, config, { app, subtitulo: 'Sub', antes: '<p id="antes"></p>' }), true);
    assert.equal(creados.length, 1);
    assert.ok(creados[0].enlaces > 0, 'el visor se crea cuando los enlaces ya están pintados');
    assert.equal(creados[0].opciones.selector, '.glightbox');
    assert.ok(document.getElementById('glightbox-critical-styles'), 'el visor queda por encima de la navbar');

    const html = raiz.innerHTML;
    assert.ok(html.indexOf('Nuestros Trabajos') < html.indexOf('id="antes"'), 'la cabecera va primero');
    assert.ok(html.indexOf('id="antes"') < html.indexOf('glightbox'), 'las historias van antes que el bento');
    assert.ok(html.includes('href="/images/a.webp"'), 'las rutas se resuelven con la app');

    // Otra llamada (otra galería, o la misma ya pintada) no repinta y no deja dos visores.
    const pintado = raiz.innerHTML;
    pintarGaleria(raiz, config, { app });
    assert.equal(raiz.innerHTML, pintado);
    assert.equal(creados.length, 2);
    assert.ok(creados[0].destruido, 'la primera instancia se destruye al crear la segunda');
    limpiar();
});

test('pintarGaleria: sin contenedor o sin fotos no hace nada', async () => {
    const { creados, raiz } = conGLightboxFalso();
    const { pintarGaleria } = await import('../js/utils/galeria.js');

    assert.equal(pintarGaleria(null, config, { app }), false);
    assert.equal(pintarGaleria(raiz, {}, { app }), false);
    assert.equal(pintarGaleria(raiz, undefined, { app }), false);
    assert.equal(raiz.innerHTML, '');
    assert.equal(creados.length, 0);
    limpiar();
});
