import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { getHistoriaClientaHTML } from '../js/components/HistoriaClienta.js';
import { pagesData } from '../js/data/pagesData.js';

const historias = Object.entries(pagesData)
    .flatMap(([clave, pagina]) => (pagina.historias ?? []).map(h => ({ clave, h })));

test('hay al menos una historia de clienta (extensiones)', () => {
    assert.ok(historias.some(({ clave }) => clave === 'extensiones-cabello'));
});

test('cada historia empieza por el comparador y numera los pasos en orden', () => {
    for (const { h } of historias) {
        const html = getHistoriaClientaHTML(h);
        const tarjetas = [...html.matchAll(/data-historia-tarjeta="(\d+)"/g)].map(m => Number(m[1]));
        assert.deepEqual(tarjetas, h.pasos.map((_, i) => i).concat(h.pasos.length));
        assert.match(html, /class="historia-comparador /);
        // La línea de pasos tiene un botón por tarjeta.
        assert.equal([...html.matchAll(/data-historia-ir="/g)].length, tarjetas.length);
    }
});

test('todas las fotos de las historias existen y llevan alt', () => {
    for (const { h } of historias) {
        const fotos = [h.comparador.antes, h.comparador.despues, ...h.pasos];
        for (const foto of fotos) {
            assert.ok(fs.existsSync(foto.src), `falta ${foto.src}`);
            assert.ok(foto.alt && foto.alt.length > 10, `alt pobre en ${foto.src}`);
        }
    }
});

test('el botón del vídeo abre el modal de YouTube', () => {
    for (const { h } of historias.filter(({ h }) => h.videoId)) {
        assert.match(getHistoriaClientaHTML(h), new RegExp(`youtube-modal-trigger[^>]*data-video-id="${h.videoId}"`));
    }
});
