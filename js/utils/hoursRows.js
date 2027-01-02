import { TIME_ZONE } from '../data/place-config.js';
import { momentoEnZona, diaDeLaSemana, sumarDias } from './estadoNegocio.js';

const DAY_INDEX = {
    domingo: 0, lunes: 1, martes: 2, 'miércoles': 3, jueves: 4, viernes: 5, 'sábado': 6
};
const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

/**
 * @typedef {Object} HoursRow
 * @property {string} label - Día listo para pintar: «sábado», «Hoy, viernes 25 dic».
 * @property {string} time
 * @property {boolean} closed
 * @property {boolean} isSunday
 * @property {boolean} special
 */

/**
 * Convierte el `weekdayText` de Google en filas listas para pintar.
 *
 * Los días con horario especial se marcan solo cuando Google los declara en
 * `specialDays`, caigan en el día de la semana que caigan. No se etiquetan como
 * festivo: la ficha no distingue un festivo de una jornada reducida (24 o 31 de
 * diciembre), así que «Horario especial» es lo único que siempre es cierto.
 *
 * `currentOpeningHours` cubre los siete días que empiezan hoy, de modo que cada
 * día de la semana corresponde a su próxima fecha, contando hoy, en Bogotá. Por eso
 * los datos de la semana se piden con `desdeHoy`: de lunes a domingo mezclaban dos semanas,
 * y el 31 de diciembre salía encima del 25. El horario del build es el habitual, sin
 * fechas, y se queda de lunes a domingo.
 *
 * @param {string[]} weekdayText - p. ej. «lunes: 9:00–18:00»
 * @param {Object} [opciones]
 * @param {boolean} [opciones.desdeHoy=false] - Ordena por fecha y marca el día de hoy.
 * @param {string[]} [opciones.specialDates] - Fechas `YYYY-MM-DD` con horario especial.
 * @param {Date} [opciones.now]
 * @returns {HoursRow[]}
 */
export function buildHoursRows(weekdayText, { desdeHoy = false, specialDates = [], now = new Date() } = {}) {
    const today = momentoEnZona(TIME_ZONE, now);
    const todayDow = diaDeLaSemana(today);

    const rows = weekdayText.map(text => {
        const separator = text.indexOf(':');
        const day = text.slice(0, separator).trim();
        const time = text.slice(separator + 1).trim();
        const dow = DAY_INDEX[day.toLowerCase()];

        const daysAhead = dow === undefined ? null : (dow - todayDow + 7) % 7;

        let special = false;
        let label = desdeHoy && daysAhead === 0 ? `Hoy, ${day}` : day;
        if (daysAhead !== null && specialDates.length) {
            const date = sumarDias(today, daysAhead);
            const iso = `${date.year}-${String(date.month).padStart(2, '0')}-${String(date.day).padStart(2, '0')}`;
            if (specialDates.includes(iso)) {
                special = true;
                label += ` ${date.day} ${MONTHS[date.month - 1]}`;
            }
        }

        return { label, time, closed: /cerrado/i.test(time), isSunday: dow === 0, special, daysAhead };
    });

    if (desdeHoy) rows.sort((a, b) => (a.daysAhead ?? 7) - (b.daysAhead ?? 7));
    return rows.map(({ daysAhead, ...row }) => row);
}

/**
 * Textos de la semana para hoy. Google describe siete días desde la consulta: si el
 * archivo se queda atrasado, los días que ya no cubre pasan al horario habitual. Sin
 * esto, el texto de un festivo pasado se repetía en el mismo día de la semana siguiente.
 * @param {{ weekdayText: string[], regularWeekdayText?: string[], lastSync: string }} horario
 * @param {Date} [now]
 * @returns {string[]}
 */
export function textosVigentes({ weekdayText, regularWeekdayText = [], lastSync }, now = new Date()) {
    const enUTC = ({ year, month, day }) => Date.UTC(year, month - 1, day);
    const hoy = momentoEnZona(TIME_ZONE, now);
    const consulta = momentoEnZona(TIME_ZONE, new Date(lastSync));
    const atraso = Math.round((enUTC(hoy) - enUTC(consulta)) / 86400000);
    const nombreDia = (texto) => texto.slice(0, texto.indexOf(':')).trim().toLowerCase();

    return weekdayText.map(texto => {
        const faltan = (DAY_INDEX[nombreDia(texto)] - diaDeLaSemana(hoy) + 7) % 7;
        if (!(faltan + atraso > 6)) return texto;
        return regularWeekdayText.find(t => nombreDia(t) === nombreDia(texto)) ?? texto;
    });
}

/** Etiqueta en el tono dorado de la marca (brand-medium) para los días con horario especial. */
export const SPECIAL_BADGE_HTML =
    '<span class="ml-1 inline-block rounded-full bg-brand-medium/20 px-1.5 py-px align-middle text-[9px] font-semibold uppercase tracking-wide text-brand-medium">Horario especial</span>';

/**
 * Lista día a día para el bloque de horarios del footer. Los colores se heredan
 * del contenedor en lugar de fijarse, para que siga siendo legible si se
 * reutiliza fuera del footer.
 *
 * Va en rejilla de dos columnas (día a la derecha, hora a la izquierda) para que
 * los «:» queden alineados: centrar cada línea por separado dejaba un zigzag,
 * porque «lunes 12 oct» con su etiqueta mide el doble que «domingo».
 * @param {HoursRow[]} rows
 * @returns {string}
 */
export function hoursListHTML(rows) {
    const cells = rows.map(row => {
        const colorClass = row.special
            ? 'text-brand-medium'
            : (row.closed ? (row.isSunday ? 'opacity-60' : 'text-red-400') : '');
        // Sin corte entre la etiqueta y los «:»: en móvil caían solos a otra línea.
        const badge = row.special ? ` <span class="whitespace-nowrap">${SPECIAL_BADGE_HTML}:</span>` : ':';
        return `<span class="text-right">${row.label}${badge}</span><span class="font-bold text-left ${colorClass}">${row.time}</span>`;
    }).join('');
    return `<div class="grid grid-cols-[auto_auto] gap-x-1.5 gap-y-1">${cells}</div>`;
}
