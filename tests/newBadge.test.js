import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { isBadgeActive, getNewBadgeHTML, removeExpiredBadges } from '../js/utils/newBadge.js';

// La etiqueta «Nuevo» solo vale si caduca. Tres fotos de uñas acrílicas del 2026-08-01
// llevaban `isNew: true` y la mostraron cuatro meses y medio (quitado el 2026-12-14).
const DATOS = fileURLToPath(new URL('../js/data/', import.meta.url));
const DIA = 86400000;

const foto = { addedAt: '2026-12-14T08:00:00-05:00', badgeDurationDays: 28 };
const alta = new Date(foto.addedAt).getTime();

test('la etiqueta sigue el último día y desaparece al siguiente', () => {
    assert.equal(isBadgeActive(foto, new Date(alta)), true);
    assert.equal(isBadgeActive(foto, new Date(alta + 28 * DIA)), true);
    assert.equal(isBadgeActive(foto, new Date(alta + 28 * DIA + 1)), false);
});

test('sin fecha, o con una fecha que no se lee, no hay etiqueta', () => {
    assert.equal(isBadgeActive({}), false);
    assert.equal(isBadgeActive({ isNew: true }), false);
    assert.equal(isBadgeActive({ addedAt: 'mañana' }), false);
    assert.equal(getNewBadgeHTML(undefined), '');
});

test('sin duración, la etiqueta dura 30 días', () => {
    const item = { addedAt: foto.addedAt };
    assert.equal(isBadgeActive(item, new Date(alta + 30 * DIA)), true);
    assert.equal(isBadgeActive(item, new Date(alta + 31 * DIA)), false);
});

test('el HTML de la etiqueta lleva siempre su caducidad, y el navegador la quita al llegar', () => {
    const reciente = { addedAt: new Date().toISOString(), badgeDurationDays: 28 };
    const html = getNewBadgeHTML(reciente);
    assert.match(html, /data-new-until="[^"]+"/);

    const { document } = new JSDOM(`<div>${html}</div>`).window;
    removeExpiredBadges(document, new Date(Date.now() + 27 * DIA));
    assert.equal(document.querySelectorAll('[data-new-until]').length, 1);
    removeExpiredBadges(document, new Date(Date.now() + 29 * DIA));
    assert.equal(document.querySelectorAll('[data-new-until]').length, 0);
});

test('ningún dato pide la etiqueta sin caducidad, y toda fecha de alta se lee', () => {
    for (const archivo of readdirSync(DATOS).filter(f => f.endsWith('.js'))) {
        const codigo = readFileSync(join(DATOS, archivo), 'utf8');
        assert.doesNotMatch(codigo, /\bisNew\s*:/, `${archivo} usa isNew: la etiqueta no caducaría`);

        for (const [, fecha] of codigo.matchAll(/addedAt\s*:\s*['"]([^'"]+)['"]/g)) {
            assert.ok(!isNaN(new Date(fecha).getTime()), `${archivo}: addedAt «${fecha}» no es una fecha`);
        }
    }
});
