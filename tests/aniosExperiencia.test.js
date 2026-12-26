import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { aniosDeExperiencia } from '../js/config.js';
import { aniosEquivocados, resolverAnios } from '../scripts/aniosExperiencia.js';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));

test('la cifra sube sola en enero, con la hora de Chía', () => {
    assert.equal(aniosDeExperiencia(new Date('2026-12-26T12:00:00-05:00')), 12);
    assert.equal(aniosDeExperiencia(new Date('2026-12-31T23:59:00-05:00')), 12);
    assert.equal(aniosDeExperiencia(new Date('2027-01-01T00:00:00-05:00')), 13);
});

test('rellena el marcador, también con negrita, y lo da por bueno', () => {
    const { html, aMano } = resolverAnios('<p>más de <strong>{{anios_experiencia}} años de experiencia</strong></p>', 12);
    assert.equal(html, '<p>más de <strong>12 años de experiencia</strong></p>');
    assert.deepEqual(aMano, []);
    assert.deepEqual(aniosEquivocados(html, 12), []);
    assert.equal(aniosEquivocados(html, 13).length, 1);
});

test('señala lo escrito a mano, en cifra o en letra', () => {
    assert.equal(resolverAnios('Con más de 12 años de experiencia', 12).aMano.length, 1);
    assert.equal(aniosEquivocados('Más de once años en Chía', 12).length, 1);
    assert.deepEqual(aniosEquivocados('Un cabello con más de 5 años sin tinte', 12), []);
});

test('nadie escribe la cifra a mano en las páginas ni en los datos', () => {
    const rutas = execFileSync('git', ['ls-files', '--', '*.html', 'js/data/*.js', 'js/components/*.js'], { cwd: RAIZ, encoding: 'utf8' })
        .trim().split('\n').filter(ruta => !ruta.endsWith('google-reviews.js'));
    const conCifra = rutas.filter(ruta => resolverAnios(readFileSync(new URL(`../${ruta}`, import.meta.url), 'utf8')).aMano.length);
    assert.deepEqual(conCifra, []);
});
