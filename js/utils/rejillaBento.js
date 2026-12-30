/**
 * Cálculos de la rejilla bento: dónde cae cada foto y por dónde se corta una galería larga.
 * Las medidas tienen que coincidir con `LAYOUT_CLASSES` de components/BentoGrid.js.
 */

/** @typedef {'movil' | 'escritorio'} Pantalla */

/** Ancho y alto en celdas; lo que no esté aquí ocupa 1×1. */
const MEDIDAS = {
    movil: {
        'featured-video': [1, 2],
        'vertical': [1, 2],
        'horizontal': [2, 1],
        'logo-filler': [2, 1]
    },
    escritorio: {
        'featured-video': [2, 2],
        'vertical': [1, 2],
        'horizontal': [2, 1]
    }
};

const COLUMNAS = { movil: 2, escritorio: 4 };

/** Filas que se ven al cargar: unos 1.150 px en móvil y 1.050 en escritorio. */
export const FILAS_VISIBLES = { movil: 6, escritorio: 4 };

/** Por menos de dos filas no compensa hacer pulsar un botón. */
const MIN_FILAS_OCULTAS = 2;

/**
 * Coloca las fotos como lo hace el CSS (`grid-flow-row-dense`): cada una en el primer hueco.
 * @param {{ layout?: string }[]} items
 * @param {Pantalla} pantalla
 * @param {number} [columnas]
 */
export function colocar(items, pantalla, columnas = COLUMNAS[pantalla]) {
    /** @type {boolean[][]} */
    const celdas = [];
    const libre = (f, c) => !celdas[f]?.[c];

    const posiciones = items.map(({ layout }) => {
        const [ancho, alto] = MEDIDAS[pantalla][layout] ?? [1, 1];
        for (let fila = 0; ; fila++) {
            for (let columna = 0; columna <= columnas - ancho; columna++) {
                const huecos = Array.from({ length: ancho * alto }, (_, i) =>
                    [fila + Math.floor(i / ancho), columna + (i % ancho)]);
                if (!huecos.every(([f, c]) => libre(f, c))) continue;
                huecos.forEach(([f, c]) => { (celdas[f] ??= Array(columnas).fill(false))[c] = true; });
                return { fila, columna, ancho, alto };
            }
        }
    });
    return { posiciones, celdas };
}

/** Columnas que se llegan a usar en escritorio: una galería corta no deja columnas vacías. */
export function columnasUsadas(items) {
    return Math.max(...colocar(items, 'escritorio').posiciones.map(p => p.columna + p.ancho));
}

/**
 * Índices de las fotos que se esconden tras «Ver más fotos». Corta en la última fila, hasta
 * `FILAS_VISIBLES`, que no parte ninguna foto ni deja huecos encima; si no hay, no corta.
 * @param {{ layout?: string }[]} items
 * @param {Pantalla} pantalla
 * @param {number} [columnas]
 * @returns {Set<number>}
 */
export function calcularCorte(items, pantalla, columnas) {
    const { posiciones, celdas } = colocar(items, pantalla, columnas);
    const tope = FILAS_VISIBLES[pantalla];
    if (celdas.length < tope + MIN_FILAS_OCULTAS) return new Set();

    for (let corte = tope; corte > 0; corte--) {
        const parteFoto = posiciones.some(p => p.fila < corte && p.fila + p.alto > corte);
        const sinHuecos = celdas.slice(0, corte).every(fila => fila.every(Boolean));
        if (parteFoto || !sinHuecos) continue;
        return new Set(posiciones.flatMap((p, i) => (p.fila >= corte ? [i] : [])));
    }
    return new Set();
}
