import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { AnalyticsService } from '../js/services/AnalyticsService.js';
import { CookieConsentService } from '../js/services/CookieConsentService.js';

// Con la librería real de `vendor/`: el interruptor del banner llamaba a un método que no
// existe en ella y nadie lo vio.
const LIBRERIA = readFileSync(new URL('../vendor/cookieconsent/cookieconsent-3.0.1.umd.js', import.meta.url), 'utf8');
const GLOBALES = ['window', 'document', 'location', 'navigator', 'requestIdleCallback', 'gtag'];
const originales = new Map(GLOBALES.map(g => [g, Object.getOwnPropertyDescriptor(globalThis, g)]));
const DateTimeFormat = Intl.DateTimeFormat;
let dom;

const poner = (nombre, value) => Object.defineProperty(globalThis, nombre, { value, configurable: true, writable: true });
const esperar = (ms = 30) => new Promise(r => setTimeout(r, ms));

/** Abre una página en una zona horaria, con las cookies que ya tuviera el visitante. */
async function visitar(zona, cookies = []) {
    dom?.window.close();
    dom = new JSDOM('<!DOCTYPE html><head></head><body><button data-cookie-preferences>Preferencias</button></body>', {
        url: 'https://narbossalon.com/', runScripts: 'outside-only', pretendToBeVisual: true
    });
    const { window } = dom;
    cookies.forEach(c => { window.document.cookie = c; });
    window.eval(LIBRERIA);
    window.requestIdleCallback = (fn) => setTimeout(fn, 0);
    poner('window', window);
    poner('document', window.document);
    poner('location', window.location);
    poner('navigator', window.navigator);
    poner('requestIdleCallback', window.requestIdleCallback);
    Intl.DateTimeFormat = function (...args) {
        return args.length ? new DateTimeFormat(...args) : { resolvedOptions: () => ({ timeZone: zona }) };
    };

    const analitica = new AnalyticsService('G-PRUEBA', 'prueba');
    poner('gtag', window.gtag);
    const banner = new CookieConsentService(analitica, 'https://narbossalon.com/');
    if (window.document.readyState !== 'complete') await new Promise(r => window.addEventListener('load', r, { once: true }));
    await banner.init();
    await esperar();
    return { window, analitica, cc: window.CookieConsent };
}

const cargados = (window) => ['clarity.ms', 'googletagmanager.com']
    .filter(d => [...window.document.scripts].some(s => s.src.includes(d)));

afterEach(() => {
    dom?.window.close();
    dom = null;
    Intl.DateTimeFormat = DateTimeFormat;
    originales.forEach((desc, nombre) => {
        if (desc) Object.defineProperty(globalThis, nombre, desc);
        else delete globalThis[nombre];
    });
});

test('en Europa no se carga nada antes de elegir, ni al interactuar', async () => {
    const { window } = await visitar('Europe/Madrid');
    window.dispatchEvent(new window.Event('scroll'));
    window.document.dispatchEvent(new window.Event('click'));
    await esperar();
    assert.deepEqual(cargados(window), []);
    assert.equal(window.clarity, undefined);
});

test('en Europa, al rechazar sigue sin cargarse nada', async () => {
    const { window, cc } = await visitar('Europe/Madrid');
    cc.acceptCategory([]);
    await esperar();
    assert.deepEqual(cargados(window), []);
});

test('en Europa, al aceptar se cargan las dos herramientas', async () => {
    const { window, cc } = await visitar('Europe/Madrid');
    cc.acceptCategory('all');
    await esperar();
    assert.deepEqual(cargados(window), ['clarity.ms', 'googletagmanager.com']);
});

test('en Colombia se mide al entrar, sin banner', async () => {
    const { window } = await visitar('America/Bogota');
    assert.deepEqual(cargados(window), ['clarity.ms', 'googletagmanager.com']);
    assert.equal(window.document.querySelector('#cc-main'), null);
});

test('en Colombia, «Preferencias de Cookies» abre el panel con la analítica encendida', async () => {
    const { window } = await visitar('America/Bogota');
    window.document.querySelector('[data-cookie-preferences]').click();
    await esperar(200);
    assert.ok(window.document.querySelector('#cc-main .pm'), 'el panel no se abrió');
    assert.equal(window.document.querySelector('#cc-main .pm input[value="analytics"]').checked, true);
});

test('en Colombia, quien la apaga no vuelve a ser medido y pierde las cookies', async () => {
    const primera = await visitar('America/Bogota', ['_ga=1', '_clck=2', '_clsk=3']);
    primera.window.document.querySelector('[data-cookie-preferences]').click();
    await esperar(200);
    primera.cc.acceptCategory([]);
    await esperar();
    const cookies = primera.window.document.cookie;
    assert.doesNotMatch(cookies, /_ga|_clck|_clsk/);
    assert.match(cookies, /cc_cookie=/);

    const segunda = await visitar('America/Bogota', cookies.split('; '));
    assert.deepEqual(cargados(segunda.window), []);
});
