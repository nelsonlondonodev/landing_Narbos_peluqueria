// Tarea diaria (`.github/workflows/horario.yml`): una consulta a Google y un archivo.
// Si algo falla sale con código 1 sin escribir nada, y el servidor conserva el último
// horario bueno.
import { loadEnv } from './load-env.js';
import { ARCHIVO_HORARIO, consultarHorario, escribirHorario } from './horario-google.js';

loadEnv();

try {
    const horario = await consultarHorario(process.env.GOOGLE_MAPS_API_KEY_BUILD);
    escribirHorario(horario);
    console.log(`✅ Horario guardado en ${ARCHIVO_HORARIO}`);
    console.log(horario.weekdayText.join('\n'));
    console.log(`Días especiales: ${horario.specialDates.join(', ') || 'ninguno'}`);
} catch (error) {
    console.error(`::error::Horario sin actualizar: ${error.message}. La web sigue con el último bueno.`);
    process.exitCode = 1;
}
