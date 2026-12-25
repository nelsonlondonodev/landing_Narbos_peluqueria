import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildHoursRows } from '../js/utils/hoursRows.js';

const NORMAL = '7:00–20:00';
const DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];

/** `weekdayText` como el de Google: siempre de lunes a domingo. */
const semana = (cambios = {}) => DIAS.map(dia =>
    `${dia}: ${cambios[dia] ?? (dia === 'domingo' ? 'Cerrado' : NORMAL)}`);

const etiquetas = (filas) => filas.map(f => f.label);

test('en vivo, el 25 de diciembre: empieza por hoy y el 31 queda el último', () => {
    const filas = buildHoursRows(semana({ jueves: '7:00–11:00', viernes: 'Cerrado' }), {
        desdeHoy: true,
        specialDates: ['2026-12-25', '2026-12-31'],
        now: new Date('2026-12-25T12:00:00-05:00')
    });
    assert.deepEqual(etiquetas(filas), [
        'Hoy, viernes 25 dic', 'sábado', 'domingo', 'lunes', 'martes', 'miércoles', 'jueves 31 dic'
    ]);
    assert.deepEqual(filas.map(f => f.time), ['Cerrado', NORMAL, 'Cerrado', NORMAL, NORMAL, NORMAL, '7:00–11:00']);
    assert.deepEqual(filas.map(f => f.special), [true, false, false, false, false, false, true]);
});

test('en vivo, con cambio de año: el 1 de enero va detrás del 31 de diciembre', () => {
    const filas = buildHoursRows(semana({ viernes: 'Cerrado' }), {
        desdeHoy: true,
        specialDates: ['2026-12-31', '2027-01-01'],
        now: new Date('2026-12-30T09:00:00-05:00')
    });
    assert.deepEqual(etiquetas(filas).slice(0, 3), ['Hoy, miércoles', 'jueves 31 dic', 'viernes 1 ene']);
});

test('«Hoy» es el día de Chía, no el del visitante', () => {
    // 03:00 del sábado en Madrid: en Bogotá sigue siendo viernes.
    const filas = buildHoursRows(semana(), { desdeHoy: true, now: new Date('2026-12-26T03:00:00+01:00') });
    assert.equal(filas[0].label, 'Hoy, viernes');
});

test('el horario del build se queda de lunes a domingo y sin «Hoy»', () => {
    const filas = buildHoursRows(semana(), { now: new Date('2026-12-25T12:00:00-05:00') });
    assert.deepEqual(etiquetas(filas), DIAS);
});
