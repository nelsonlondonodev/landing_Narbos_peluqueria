import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { revisarHorarios } from '../scripts/horarioTexto.js';

const semana = (dias, abre, cierra) => dias.map(day => ({
    open: { day, hour: abre, minute: 0 }, close: { day, hour: cierra, minute: 0 }
}));
const FESTIVOS = [{ day: 'Festivos', opens: '9:00 AM', closes: '6:00 PM', closed: false }];
const HOY = { periods: semana([1, 2, 3, 4, 5, 6], 7, 20), schedule: FESTIVOS };

const FRASE = '<p>Atendemos de lunes a sábado de <strong>7:00 AM a 8:00 PM</strong>. Los días festivos abrimos de <strong>9:00 AM a 6:00 PM</strong>. Domingos: <b>Cerrado</b></p>';

test('el horario correcto pasa, escrito de cualquiera de las formas de la web', () => {
    assert.deepEqual(revisarHorarios(FRASE, HOY), { revisados: 3, fallos: [] });
    assert.deepEqual(revisarHorarios('Lunes a Sábado: 7:00 a.m. &ndash; 8:00 p. m. y festivos de 9 a.m. a 6 p.m.', HOY), { revisados: 2, fallos: [] });
});

test('si cambia el cierre en la ficha, avisa y dice cuál es el bueno', () => {
    const { fallos } = revisarHorarios(FRASE, { ...HOY, periods: semana([1, 2, 3, 4, 5, 6], 7, 19) });
    assert.equal(fallos.length, 1);
    assert.match(fallos[0], /lunes: 7:00–19:00/);
});

test('si solo cambia el sábado, «lunes a sábado» ya no vale', () => {
    const { fallos } = revisarHorarios(FRASE, { ...HOY, periods: [...semana([1, 2, 3, 4, 5], 7, 20), ...semana([6], 8, 17)] });
    assert.match(fallos.join(), /sábado: 8:00–17:00/);
});

test('avisa si el salón abre los domingos o cambian los festivos', () => {
    const { fallos } = revisarHorarios(FRASE, {
        periods: semana([0, 1, 2, 3, 4, 5, 6], 7, 20), schedule: [{ ...FESTIVOS[0], closed: true }]
    });
    assert.equal(fallos.length, 2);
    assert.match(fallos.join(), /festivos: cerrado/);
    assert.match(fallos.join(), /domingo: 7:00–20:00/);
});

test('mira la FAQ del JSON-LD, y no las horas que no son del salón', () => {
    const faq = '<script type="application/ld+json">{"text":"Atendemos de lunes a sábado de 8:00 a.m. a 8:00 p.m."}</script>';
    assert.equal(revisarHorarios(faq, HOY).fallos.length, 1);
    assert.deepEqual(revisarHorarios('Evita el sol de 10:00 a.m. a 4:00 p.m.', HOY), { revisados: 0, fallos: [] });
});

// Si una frase cambia de forma y deja de reconocerse, la guarda pasaría sin mirar nada.
for (const pagina of ['index.html', 'contacto.html', 'nosotros.html',
    'blog/articles/salon-de-belleza-y-spa-en-chia-cerca-de-cajica.html',
    'blog/articles/spa-amor-amistad-chia.html',
    'blog/articles/guia-relajacion-masajes-spa-chia-cajica.html']) {
    test(`${pagina}: su horario se reconoce`, () => {
        const html = readFileSync(new URL(`../${pagina}`, import.meta.url), 'utf8');
        assert.ok(revisarHorarios(html, HOY).revisados > 0);
    });
}
