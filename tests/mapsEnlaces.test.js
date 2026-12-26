import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { siteConfig } from '../js/config.js';
import { resolverMaps } from '../scripts/mapsEnlaces.js';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const { mapsLink, mapsEmbed } = siteConfig.contact;

test('rellena el enlace y el mapa, y deja lo que no conoce', () => {
    const { html, aMano } = resolverMaps('<a href="{{maps_enlace}}"></a><iframe src="{{maps_mapa}}"></iframe>{{maps_otro}}');
    assert.equal(html, `<a href="${mapsLink}"></a><iframe src="${mapsEmbed}"></iframe>{{maps_otro}}`);
    assert.deepEqual(aMano, []);
});

test('el mapa lleva el nombre del salón bien codificado', () => {
    const nombre = Buffer.from(mapsEmbed.match(/!2z([\w-]+)/)[1], 'base64url').toString('utf8');
    assert.match(nombre, /salón spa/i);
    assert.ok(!nombre.includes('\uFFFD'));
});

test('señala las direcciones a mano', () => {
    for (const url of [mapsLink, mapsEmbed, 'https://maps.google.com/?q=narbos', 'https://goo.gl/maps/abc']) {
        assert.deepEqual(resolverMaps(`<a href="${url}">`).aMano, [url]);
    }
});

test('fuera de config.js nadie escribe una dirección de Maps', () => {
    const rutas = execFileSync('git', ['ls-files', '--', '*.html', 'js/*.js'], { cwd: RAIZ, encoding: 'utf8' })
        .trim().split('\n').filter(ruta => !/^js\/config\.js$|google-reviews\.js$/.test(ruta));
    const conDireccion = rutas.filter(ruta => resolverMaps(readFileSync(new URL(`../${ruta}`, import.meta.url), 'utf8')).aMano.length);
    assert.deepEqual(conDireccion, []);
});
