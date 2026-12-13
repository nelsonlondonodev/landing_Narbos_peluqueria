import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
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

    // Tres páginas de estética lo cargaban del repo de GitHub, sin versión y bloqueando.
    test(`${relative(RAIZ, ruta)}: GLightbox fijado a la 3.3.1`, () => {
        const urls = [...document.querySelectorAll('link[href*="glightbox"], script[src*="glightbox"]')]
            .map(e => e.href || e.src);
        assert.deepEqual(urls.filter(url => !url.includes('glightbox@3.3.1')), []);
    });
}

test('solo utils/lightbox.js crea el visor', () => {
    const conLlamada = archivos(join(RAIZ, 'js'), '.js')
        .map(ruta => relative(RAIZ, ruta))
        .filter(ruta => /\bGLightbox\s*\(/.test(readFileSync(join(RAIZ, ruta), 'utf8')));
    assert.deepEqual(conLlamada, ['js/utils/lightbox.js']);
});

function conGLightboxFalso() {
    const creados = [];
    const dom = new JSDOM('<!DOCTYPE html><head></head><body></body>');
    globalThis.document = dom.window.document;
    globalThis.GLightbox = (opciones) => {
        const visor = { opciones, destruido: false, destroy() { this.destruido = true; } };
        creados.push(visor);
        return visor;
    };
    return creados;
}

test('initLightbox: una sola instancia por página y opciones comunes', async () => {
    const creados = conGLightboxFalso();
    const { initLightbox } = await import('../js/utils/lightbox.js');

    initLightbox();
    let recibido = null;
    initLightbox({ autoplayVideos: true }, visor => { recibido = visor; });

    assert.equal(creados.length, 2);
    assert.ok(creados[0].destruido, 'la primera instancia se destruye al crear la segunda');
    assert.equal(recibido, creados[1]);
    assert.equal(creados[1].opciones.selector, '.glightbox');
    assert.equal(creados[1].opciones.autoplayVideos, true);
    assert.ok(document.getElementById('glightbox-critical-styles'), 'el visor queda por encima de la navbar');

    delete globalThis.GLightbox;
    delete globalThis.document;
});
