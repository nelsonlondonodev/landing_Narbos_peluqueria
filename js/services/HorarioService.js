/**
 * HorarioService.js
 * Lee el horario que la tarea diaria trae de Google y guarda en nuestro servidor
 * (`scripts/horario-google.js`). El navegador nunca llama a Google: cada visita se
 * facturaba como una consulta a Places API.
 */

import { textosVigentes } from '../utils/hoursRows.js';

const URL_HORARIO = '/datos/horario.json';

/** @typedef {import('../../scripts/horario-google.js').Horario} Horario */

export class HorarioService {
    /**
     * Una sola descarga por página: la comparten `StoreBadge` y `HoursController`.
     * @type {Promise<Horario|null>|null}
     */
    static lectura = null;

    /**
     * @returns {Promise<Horario|null>} null si el archivo falta o no es válido: entonces
     *   la página se queda con el horario del build.
     */
    getBusinessHours() {
        HorarioService.lectura ??= this._leer().catch(() => null);
        return HorarioService.lectura;
    }

    async _leer() {
        const response = await fetch(URL_HORARIO, { cache: 'no-cache' });
        if (!response.ok) return null;

        const horario = await response.json();
        if (!horario.periods?.length || !horario.weekdayText?.length) return null;
        return { ...horario, weekdayText: textosVigentes(horario) };
    }
}
