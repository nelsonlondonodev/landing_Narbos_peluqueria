import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { activarVerMas, getBentoGridHTML } from '../js/components/BentoGrid.js';
import { calcularCorte, colocar, columnasUsadas, FILAS_VISIBLES } from '../js/utils/rejillaBento.js';
import { pagesData } from '../js/data/pagesData.js';

const cuadradas = total => Array.from({ length: total }, (_, i) => ({ type: 'image', layout: 'square', src: `${i}.webp`, alt: `Foto ${i}` }));

test('una galería corta no se recorta ni lleva botón', () => {
    const items = cuadradas(12);
    assert.equal(calcularCorte(items, 'escritorio').size, 0);
    assert.equal(calcularCorte(items, 'movil').size, 0);
    assert.doesNotMatch(getBentoGridHTML(items), /data-gallery-more/);
});

test('por una sola fila de más no se esconde nada', () => {
    assert.equal(calcularCorte(cuadradas(20), 'escritorio').size, 0);
    assert.equal(calcularCorte(cuadradas(24), 'escritorio').size, 8);
});

test('el corte no parte una foto: baja a la fila anterior que cierra', () => {
    const items = [...cuadradas(12), ...Array(4).fill({ layout: 'vertical' }), ...cuadradas(8)];
    assert.deepEqual(Math.min(...calcularCorte(items, 'escritorio')), 12);
});

for (const [pagina, { gallery }] of Object.entries(pagesData)) {
    if (!gallery) continue;
    for (const pantalla of /** @type {const} */ (['movil', 'escritorio'])) {
        test(`${pagina} (${pantalla}): lo que se ve al cargar no deja huecos ni se alarga`, () => {
            const columnas = pantalla === 'escritorio' ? columnasUsadas(gallery) : undefined;
            const ocultas = calcularCorte(gallery, pantalla, columnas);
            const { celdas } = colocar(gallery.filter((_, i) => !ocultas.has(i)), pantalla, columnas);
            if (ocultas.size > 0) assert.ok(celdas.flat().every(Boolean), 'huecos encima del botón');
            assert.ok(celdas.length <= FILAS_VISIBLES[pantalla] + 1, `se ven ${celdas.length} filas`);
        });
    }
}

test('«Ver más fotos» enseña todas y desaparece; el visor las tiene desde el principio', () => {
    const { document } = new JSDOM('<div id="raiz"></div>').window;
    const raiz = document.getElementById('raiz');
    raiz.innerHTML = getBentoGridHTML(cuadradas(30));
    let avisos = 0;
    activarVerMas(raiz, () => { avisos++; });

    assert.equal(raiz.querySelectorAll('a.glightbox').length, 30);
    assert.ok(raiz.querySelectorAll('[data-foto-extra]').length > 0);

    raiz.querySelector('[data-gallery-more]').click();
    assert.equal(raiz.querySelectorAll('[data-foto-extra]').length, 0);
    assert.equal(raiz.querySelectorAll('.hidden, [class*="md:hidden"]').length, 0);
    assert.equal(raiz.querySelector('[data-gallery-more]'), null);
    assert.equal(document.activeElement.closest('div').parentElement.id, 'bento-grid');
    assert.equal(avisos, 1);
});
