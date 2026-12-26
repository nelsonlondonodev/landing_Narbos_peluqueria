import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { enlazarWhatsApp } from '../js/utils/enlacesWhatsApp.js';
import { getWhatsAppUrl, siteConfig } from '../js/config.js';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const versionados = (...patrones) => execFileSync('git', ['ls-files', '--', ...patrones], { cwd: RAIZ, encoding: 'utf8' })
    .trim().split('\n').map(ruta => [ruta, readFileSync(new URL(`../${ruta}`, import.meta.url), 'utf8')]);

test('escribe el destino con el mensaje intacto, y respeta el que ya lo tiene', () => {
    const { document } = new JSDOM('<a data-whatsapp="Hola, ¿corte &amp; &quot;color&quot;? ✨"></a><a data-whatsapp="x" href="/ya"></a>').window;
    enlazarWhatsApp(document);
    const [nuevo, hecho] = document.querySelectorAll('a');
    assert.equal(nuevo.getAttribute('href'), getWhatsAppUrl('Hola, ¿corte & "color"? ✨'));
    assert.equal(new URL(nuevo.href).searchParams.get('text'), 'Hola, ¿corte & "color"? ✨');
    assert.equal(hecho.getAttribute('href'), '/ya');
});

test('ningún HTML lleva un enlace de WhatsApp a mano, y todos tienen mensaje', () => {
    const paginas = versionados('*.html');
    assert.deepEqual(paginas.filter(([, html]) => /wa\.me|api\.whatsapp\.com/.test(html)).map(([ruta]) => ruta), []);
    const vacios = paginas.filter(([, html]) => /<a\s[^>]*data-whatsapp="\s*"/.test(html)).map(([ruta]) => ruta);
    assert.deepEqual(vacios, []);
});

test('el número solo se escribe una vez en el código', () => {
    const { whatsapp, phone } = siteConfig.contact;
    assert.equal(phone, `+${whatsapp}`);
    const veces = versionados('js/**/*.js', 'js/*.js').flatMap(([ruta, js]) => js.split(whatsapp).slice(1).map(() => ruta));
    assert.deepEqual([...new Set(veces)], ['js/config.js']);
    assert.equal(readFileSync(new URL('../js/config.js', import.meta.url), 'utf8').split(whatsapp).length - 1, 1);
});
