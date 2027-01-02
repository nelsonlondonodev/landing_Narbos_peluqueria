import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { PLACE_ID } from '../js/data/place-config.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** Lo que lee el navegador (`HorarioService`). Lo generan el build y la tarea diaria. */
export const ARCHIVO_HORARIO = path.join(__dirname, '../datos/horario.json');

/**
 * @typedef {import('../js/utils/estadoNegocio.js').Periodo} Periodo
 * @typedef {import('../js/utils/estadoNegocio.js').Fecha} Fecha
 */

/**
 * @typedef {Object} Horario
 * @property {string} lastSync - ISO de la consulta a Google.
 * @property {string[]} weekdayText - Los siete días desde `lastSync`, con festivos.
 * @property {Periodo[]} periods - Periodos fechados de esos siete días.
 * @property {string[]} regularWeekdayText - Horario habitual.
 * @property {Periodo[]} regularPeriods
 * @property {string[]} specialDates - Días `YYYY-MM-DD` con horario especial.
 */

/**
 * Una sola consulta trae el horario habitual y el de la semana en curso.
 * @param {string|undefined} apiKey - Clave BUILD: Node no envía referrer.
 * @param {typeof fetch} [pedir]
 * @returns {Promise<Horario>}
 */
export async function consultarHorario(apiKey, pedir = fetch) {
    if (!apiKey) throw new Error('Falta GOOGLE_MAPS_API_KEY_BUILD');

    const fields = 'currentOpeningHours,regularOpeningHours';
    const url = `https://places.googleapis.com/v1/places/${PLACE_ID}?languageCode=es&fields=${fields}&key=${apiKey}`;
    const response = await pedir(url);
    if (!response.ok) throw new Error(`Google API respondió con código ${response.status}`);
    return prepararHorario(await response.json());
}

/**
 * Lanza un error si falta algo: un horario a medias no debe sustituir al último bueno.
 * No guarda `openNow`, que caduca al momento: el navegador lo calcula.
 * @param {Object} data - Respuesta de Places API.
 * @param {Date} [ahora]
 * @returns {Horario}
 */
export function prepararHorario(data, ahora = new Date()) {
    const { currentOpeningHours: semana, regularOpeningHours: habitual } = data;
    for (const [nombre, horas] of Object.entries({ currentOpeningHours: semana, regularOpeningHours: habitual })) {
        if (horas?.weekdayDescriptions?.length !== 7 || !horas.periods?.length) {
            throw new Error(`Google devolvió ${nombre} incompleto`);
        }
    }
    if (!semana.periods.every(p => p.open?.date)) {
        throw new Error('Google devolvió currentOpeningHours sin fechas');
    }

    return {
        lastSync: ahora.toISOString(),
        weekdayText: semana.weekdayDescriptions,
        periods: semana.periods,
        regularWeekdayText: habitual.weekdayDescriptions,
        regularPeriods: habitual.periods,
        specialDates: (semana.specialDays || [])
            .filter(({ date }) => date)
            .map(({ date }) => `${date.year}-${String(date.month).padStart(2, '0')}-${String(date.day).padStart(2, '0')}`)
    };
}

/** @param {Horario} horario */
export function escribirHorario(horario) {
    fs.mkdirSync(path.dirname(ARCHIVO_HORARIO), { recursive: true });
    fs.writeFileSync(ARCHIVO_HORARIO, JSON.stringify(horario), 'utf8');
}
