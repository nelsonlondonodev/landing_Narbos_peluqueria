import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { consultarHorario, prepararHorario } from '../scripts/horario-google.js';
import { HorarioService } from '../js/services/HorarioService.js';
import { textosVigentes, buildHoursRows } from '../js/utils/hoursRows.js';
import { calcularEstadoNegocio, momentoEnZona } from '../js/utils/estadoNegocio.js';

const DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
const punto = (day, hour, date) => ({ day, hour, minute: 0, ...(date && { date }) });

/** Respuesta de Google del viernes 8 de enero de 2027: el lunes 11 es festivo, de 9 a 18. */
function respuestaGoogle() {
    const periods = [[5, 8], [6, 9], [1, 11], [2, 12], [3, 13], [4, 14]].map(([dow, day]) => {
        const date = { year: 2027, month: 1, day };
        const [abre, cierra] = day === 11 ? [9, 18] : [7, 20];
        return { open: punto(dow, abre, date), close: punto(dow, cierra, date) };
    });
    const textos = (lunes) => DIAS.map(d => `${d}: ${d === 'domingo' ? 'Cerrado' : d === 'lunes' ? lunes : '7:00–20:00'}`);
    return {
        currentOpeningHours: {
            openNow: true,
            periods,
            weekdayDescriptions: textos('9:00–18:00'),
            specialDays: [{ date: { year: 2027, month: 1, day: 11 } }]
        },
        regularOpeningHours: {
            openNow: true,
            periods: [1, 2, 3, 4, 5, 6].map(d => ({ open: punto(d, 7), close: punto(d, 20) })),
            weekdayDescriptions: textos('7:00–20:00')
        }
    };
}

const horario = () => prepararHorario(respuestaGoogle(), new Date('2027-01-08T00:10:00-05:00'));
const estado = (iso) => {
    const { periods, regularPeriods } = horario();
    return calcularEstadoNegocio({
        periodos: periods, regulares: regularPeriods, ahora: momentoEnZona('America/Bogota', new Date(iso))
    });
};

test('el archivo lleva los festivos y no guarda openNow', () => {
    assert.deepEqual(horario().specialDates, ['2027-01-11']);
    assert.ok(!JSON.stringify(horario()).includes('openNow'));
});

test('abierto y cerrado, mirando desde España', () => {
    assert.equal(estado('2027-01-08T16:00:00+01:00').etiqueta, 'ABIERTO · HASTA LAS 8:00 P. M.');
    assert.equal(estado('2027-01-09T02:30:00+01:00').etiqueta, 'ABRE MAÑANA SÁBADO A LAS 7:00 A. M.');
});

test('festivo: manda su horario especial', () => {
    assert.equal(estado('2027-01-11T08:00:00-05:00').etiqueta, 'ABRE HOY A LAS 9:00 A. M.');
    const abierto = estado('2027-01-11T10:00:00-05:00');
    assert.equal(abierto.etiqueta, 'ABIERTO · HASTA LAS 6:00 P. M.');
    assert.equal(abierto.nota, 'Hoy: horario especial 9:00 a. m. – 6:00 p. m.');
});

test('respuesta incompleta o error de Google: falla en vez de dar un horario vacío', async () => {
    for (const campo of ['currentOpeningHours', 'regularOpeningHours']) {
        for (const parte of ['periods', 'weekdayDescriptions']) {
            const data = respuestaGoogle();
            data[campo][parte] = [];
            assert.throws(() => prepararHorario(data), new RegExp(`${campo} incompleto`));
        }
        assert.throws(() => prepararHorario({ ...respuestaGoogle(), [campo]: undefined }), /incompleto/);
    }
    await assert.rejects(consultarHorario('x', async () => new Response('', { status: 403 })), /403/);
    await assert.rejects(consultarHorario(undefined), /Falta/);
});

test('archivo atrasado: el festivo pasado no se repite la semana siguiente', () => {
    const lunes = (iso) => textosVigentes(horario(), new Date(iso))[0];
    assert.equal(lunes('2027-01-11T10:00:00-05:00'), 'lunes: 9:00–18:00');
    assert.equal(lunes('2027-01-12T10:00:00-05:00'), 'lunes: 7:00–20:00');
    const filas = buildHoursRows(textosVigentes(horario(), new Date('2027-01-30T10:00:00-05:00')), {
        desdeHoy: true, specialDates: horario().specialDates, now: new Date('2027-01-30T10:00:00-05:00')
    });
    assert.ok(filas.every(f => !f.special && f.time !== '9:00–18:00'));
});

const fetchReal = globalThis.fetch;
beforeEach(() => { HorarioService.lectura = null; });
afterEach(() => { globalThis.fetch = fetchReal; });

test('el navegador lee una vez el archivo propio', async () => {
    const pedidas = [];
    globalThis.fetch = async (url) => { pedidas.push(url); return Response.json(horario()); };
    const [a, b] = await Promise.all([new HorarioService().getBusinessHours(), new HorarioService().getBusinessHours()]);
    assert.equal(a.periods.length, 6);
    assert.equal(a, b);
    assert.deepEqual(pedidas, ['/datos/horario.json']);
});

test('archivo ausente, vacío o ilegible: null, y manda el horario del build', async () => {
    const respuestas = [
        async () => new Response('no', { status: 404 }),
        async () => Response.json({ periods: [], weekdayText: [] }),
        async () => new Response('<html>'),
        async () => { throw new Error('sin red'); }
    ];
    for (const respuesta of respuestas) {
        HorarioService.lectura = null;
        globalThis.fetch = respuesta;
        assert.equal(await new HorarioService().getBusinessHours(), null);
    }
});

test('guarda: nada de lo que va al navegador llama a Places ni lleva su clave', () => {
    const js = new URL('../js/', import.meta.url);
    const malos = readdirSync(js, { recursive: true })
        .filter(f => f.endsWith('.js'))
        .filter(f => /fetch\([^)]*googleapis|GOOGLE_MAPS_API_KEY|googleMapsApiKey|places\/\$\{/.test(readFileSync(new URL(f, js), 'utf8')));
    assert.deepEqual(malos, []);
});
