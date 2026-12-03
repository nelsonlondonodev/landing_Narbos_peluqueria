/**
 * Lista Maestra de Precios - Narbo's Salón Spa
 * Fuente única de verdad para los precios de servicios.
 * Se exporta como objeto congelado para prevenir modificaciones accidentales.
 */
/**
 * Un precio como mínimo: «Desde $420.000».
 *
 * La palabra no es solo texto: `hairOfferSchema` publica en el schema un `minPrice` en
 * vez de un `price` cuando la tarjeta empieza por ella. Formato e intérprete viven aquí
 * juntos para que no se separen.
 * @param {string} precio - Un precio de `masterPrices`.
 */
export const desde = precio => `Desde ${precio}`;

/** Si el texto de una tarjeta anuncia un mínimo (lo que escribe `desde`). */
export const esDesde = (texto = '') => /^\s*desde\b/i.test(texto);

/**
 * Cómo se dice en una tarjeta cada unidad de venta. Las extensiones no se cobran por
 * servicio sino por punto o por par, y sin la unidad el schema anunciaría «desde
 * $18.000» como el precio de una puesta completa.
 */
const UNIDADES = Object.freeze({ punto: 'por punto', par: 'el par' });

/**
 * Un precio por unidad: «Desde $18.000 por punto».
 *
 * Igual que con `desde`: `hairOfferSchema` lee la unidad con `unidadDe` para publicar un
 * `UnitPriceSpecification`, así que formato e intérprete van juntos.
 * @param {string} texto - El precio, normalmente ya con `desde`.
 * @param {keyof typeof UNIDADES} unidad
 */
export const porUnidad = (texto, unidad) => `${texto} ${UNIDADES[unidad]}`;

/**
 * La unidad que anuncia el texto de una tarjeta (lo que escribe `porUnidad`), o
 * `undefined` si el precio es por servicio.
 * @returns {keyof typeof UNIDADES | undefined}
 */
export const unidadDe = (texto = '') =>
    /** @type {keyof typeof UNIDADES | undefined} */ (
        Object.keys(UNIDADES).find(unidad => texto.endsWith(` ${UNIDADES[unidad]}`))
    );

export const masterPrices = Object.freeze({
    nails: {
        manicura: {
            tradicional: '$25.000',
            secadoRapido: '$37.000',
            semipermanente: '$58.000',
            spa: '$25.000' // Desde
        },
        pedicura: {
            tradicional: '$32.000',
            secadoRapido: '$43.000',
            semipermanente: '$63.000',
            spa: '$25.000' // Desde
        },
        extensiones: {
            poligel: '$130.000', // Desde (básicas, diseño aparte); bajó desde $160.000 el 2026-11-25
            acrilicas: '$160.000', // Desde (básicas, diseño aparte)
            pressOn: '$130.000' // Con aplicación semipermanente
        },
        disenos: {
            nailArt: '$3.000' // Desde; libreta de la propietaria del 2026-11-21
        },
        // Libreta del 2026-11-21: técnicas y arreglos que no estaban en la web.
        tecnicas: {
            dipping: '$78.000',
            rubber: '$72.000',
            recubrimientoGel: '$110.000',
            mantenimientoGel: '$100.000'
        },
        arreglos: {
            cambioNormal: '$17.000',
            cambioSecadoRapido: '$20.000',
            cambioSemipermanente: '$35.000',
            reparacion: '$10.000', // Por uña
            alargamiento: '$12.000', // Por uña
            efectos: '$10.000'
        }
    },
    hair: {
        corte: {
            dama: '$38.000', // Desde; la propietaria lo subió el 2026-11-21
            cepillados: '$35.000' // Desde
        },
        color: {
            tintes: '$200.000', // Desde
            balayage: '$450.000', // Desde
            iluminaciones: '$320.000', // Desde
            retoqueRaiz: '$120.000' // Desde; el de la tarjeta desde feb-2026, Nelson lo dio por bueno el 2026-12-02
        },
        tratamientos: {
            alisadoProgresivo: '$420.000', // Desde, con aminoácidos
            botoxCapilar: '$380.000', // Desde; confirmado por la propietaria el 2026-11-06
            shampoo: '$12.000', // Desde; corregido el 2026-11-24 (estaba en 10.000)
            // Carta de tratamientos que envió la propietaria el 2026-11-06.
            vitaminoColor: '$60.000',
            absolutRepair: '$70.000',
            metalDetox: '$80.000',
            authenticBeauty: '$80.000',
            nutritivoAmpolleta: '$90.000', // Desde; la carta dice $90.000 / $100.000
            quinoa911: '$120.000',
            proActive69: '$120.000',
            risame: '$130.000',
            fusionWella: '$140.000',
            exfoliacionNutricion: '$140.000',
            fibreClinix: '$150.000',
            proteinLipids: '$180.000',
            celulasMadres: '$250.000'
        },
        // Confirmados por la propietaria el 2026-09-28. La cortina invisible no tiene
        // precio público: se cotiza en la valoración.
        extensiones: {
            porPunto: '$18.000', // Desde
            adhesivoPar: '$160.000', // Desde
            mantenimientoPunto: '$4.000', // Desde; entre 4.000 y 5.000 por punto
            mantenimientoPuntoHasta: '$5.000' // Tope de ese rango, que la FAQ publica
        }
    },
    makeup: {
        social: '$120.000',
        diario: '$95.000'
        // Novias no tiene precio público: se cotiza por plan.
    },
    esthetics: {
        facial: {
            basico: '$130.000', // Desde
            microdermoabrasion: '$75.000', // Desde
            hidroFacial: '$220.000', // Con microdermoabrasión e hidratación
            despigmentantes: '$75.000' // Sesiones desde
        },
        corporal: {
            masajeRelajante: '$120.000', // 1 hora todo el cuerpo
            masajeDescontracturanteEspalda: '$75.000', // 35 min
            masajeDescontracturanteCuerpo: '$170.000', // Todo el cuerpo
            drenajeLinfatico: '$150.000', // Todo el cuerpo
            moldeamiento: '$75.000' // Sesiones desde
        },
        // Libreta del 2026-11-21, corregida por Jimena el mismo día: el laminado es de
        // cejas (no de pestañas) y el lifting pasa a 115.000 (la libreta decía 112.000).
        cejasPestanas: {
            lifting: '$115.000',
            laminadoCejas: '$100.000',
            aplicacionHenna: '$37.000',
            hennaConCera: '$55.000',
            hennaConHilo: '$60.000'
        },
        // Libreta de la propietaria del 2026-11-21 (precios de mujer). Cejas y bigote
        // se cobran por separado; la nariz y el cuerpo solo se hacen con cera.
        depilacion: {
            cera: {
                cejas: '$22.000',
                bigote: '$14.000',
                menton: '$7.000',
                nariz: '$14.000',
                patillas: '$9.000',
                mejillas: '$12.000',
                axilas: '$18.000',
                piernaCompleta: '$40.000',
                mediaPierna: '$30.000',
                bikiniParcial: '$31.000',
                bikiniCompleto: '$41.000',
                pies: '$12.000'
            },
            hilo: {
                cejas: '$27.000',
                bigote: '$14.000',
                menton: '$9.000',
                patillas: '$12.000',
                mejillas: '$12.000'
            }
        },
        // Libreta «Caballero» que envió Jimena el 2026-11-21 (con cera).
        depilacionCaballero: {
            rostro: {
                disenoCejas: '$25.000',
                nariz: '$18.000',
                orejas: '$18.000',
                pomulos: '$20.000',
                barbaPerfilado: '$35.000',
                rostroCompleto: '$75.000'
            },
            torso: {
                axilas: '$30.000',
                pecho: '$55.000',
                abdomen: '$45.000',
                pechoAbdomen: '$90.000',
                espaldaCompleta: '$70.000',
                hombros: '$30.000',
                espaldaHombros: '$90.000'
            },
            brazos: {
                medioBrazo: '$35.000',
                brazoCompleto: '$55.000',
                manosDedos: '$20.000'
            },
            combos: {
                pechoAbdomenAxilas: '$110.000',
                espaldaHombrosCuello: '$105.000',
                cuerpoSuperior: '$190.000'
            }
        }
    }
});
