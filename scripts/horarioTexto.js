/**
 * Horarios escritos a mano en los textos: los encuentra y los compara con el que se
 * sincroniza de la ficha de Google. Es puro, sin `dist` ni DOM, para poder probarlo.
 */

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const DIA = 'lunes|martes|mi[ée]rcoles|jueves|viernes|s[áa]bados?|domingos?';
const HORA = String.raw`(\d{1,2})(?::(\d{2}))?\s*([ap])\.?\s*m\b\.?`;

// «Lunes a sábado de 7:00 a.m. a 8:00 p.m.», «Festivos: 9:00 AM – 6:00 PM». Entre el día y
// la hora no puede haber cifras ni un punto: ahí ya empieza otra frase. Sin un día delante
// no se mira, porque puede ser cualquier otra hora («evita el sol de 10 a. m. a 4 p. m.»).
const TRAMO_RE = new RegExp(
    String.raw`(festivos|(?:${DIA})(?:\s+a\s+(?:${DIA}))?)([^.\d]{0,40}?)${HORA}\s*(?:a|hasta las|[–—-])\s*(?:las\s+)?${HORA}`, 'gi');
const DOMINGO_CERRADO_RE = /domingos?[^.\d]{0,25}cerra/i;

const sinTilde = (dia) => dia.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/^(sabado|domingo)s$/, '$1');
const INDICE = new Map(DIAS.map((dia, i) => [sinTilde(dia), i]));

const enMinutos = (hora, minuto, sufijo) =>
    (Number(hora) % 12 + (sufijo.toLowerCase() === 'p' ? 12 : 0)) * 60 + Number(minuto ?? 0);
const legible = ([abre, cierra]) =>
    [abre, cierra].map(m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`).join('–');

/**
 * Texto de una página: lo visible, los `content` de las metas y el JSON-LD, donde la FAQ
 * repite el horario. El resto de scripts y los estilos no cuentan.
 * @param {string} html
 * @returns {string}
 */
function textoDe(html) {
    return html
        .replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/gi, ' ')
        .replace(/<meta[^>]*content="([^"]*)"[^>]*>/gi, ' $1. ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;|\u00a0|\u202f/g, ' ')
        .replace(/&[nm]dash;/g, '–')
        .replace(/\s+/g, ' ');
}

/** Días de la semana que nombra «lunes a sábado» o «sábados». */
function diasDe(etiqueta) {
    const [desde, hasta = desde] = etiqueta.split(/\s+a\s+/i).map(d => INDICE.get(sinTilde(d.trim())));
    const dias = [desde];
    while (dias.at(-1) !== hasta) dias.push((dias.at(-1) + 1) % 7);
    return dias;
}

/**
 * @typedef {Object} Horario
 * @property {{ open: { day: number, hour: number, minute: number }, close: { hour: number, minute: number } }[]} periods
 * @property {{ day: string, opens: string, closes: string, closed: boolean }[]} schedule - De
 *   aquí solo salen los festivos: Google no los da en el horario habitual.
 */

/**
 * @param {string} html
 * @param {Horario} horario
 * @returns {{ revisados: number, fallos: string[] }}
 */
export function revisarHorarios(html, { periods, schedule }) {
    const texto = textoDe(html);
    const fallos = [];
    let revisados = 0;

    const delDia = (dia) => periods.filter(p => p.open.day === dia)
        .map(({ open, close }) => [open.hour * 60 + open.minute, close.hour * 60 + close.minute]);
    const festivos = schedule.find(d => d.day === 'Festivos');
    const deFestivos = !festivos || festivos.closed ? [] : [[festivos.opens, festivos.closes].map(h => {
        const [, hora, minuto, sufijo] = h.match(/(\d+):(\d+)\s*([AP])M/i);
        return enMinutos(hora, minuto, sufijo);
    })];

    for (const [cita, etiqueta, , h1, m1, s1, h2, m2, s2] of texto.matchAll(TRAMO_RE)) {
        revisados++;
        const escrito = [enMinutos(h1, m1, s1), enMinutos(h2, m2, s2)];
        const casos = /festivos/i.test(etiqueta)
            ? [['festivos', deFestivos]]
            : diasDe(etiqueta).map(dia => [DIAS[dia], delDia(dia)]);
        const malo = casos.find(([, tramos]) => !tramos.some(t => legible(t) === legible(escrito)));
        if (malo) fallos.push(`«${cita.trim()}», pero ${malo[0]}: ${malo[1].map(legible).join(' y ') || 'cerrado'}`);
    }

    const cerrado = texto.match(DOMINGO_CERRADO_RE);
    if (cerrado) {
        revisados++;
        if (delDia(0).length) fallos.push(`«${cerrado[0]}…», pero domingo: ${delDia(0).map(legible).join(' y ')}`);
    }

    return { revisados, fallos: [...new Set(fallos)] };
}
