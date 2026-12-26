import fs from 'fs';
import path from 'path';
import readline from 'readline';
import { fileURLToPath } from 'url';
import { anadirAlListado, crearArticuloHTML } from './plantillaArticulo.js';

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const RUTAS = {
    plantilla: path.join(RAIZ, 'blog/article.template.html'),
    articulos: path.join(RAIZ, 'blog/articles'),
    imagenes: path.join(RAIZ, 'blog/articles/images'),
    listado: path.join(RAIZ, 'js/data/articles.js')
};

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const lineas = rl[Symbol.asyncIterator]();

/** @param {string} pregunta */
async function preguntar(pregunta) {
    process.stdout.write(pregunta);
    const { value, done } = await lineas.next();
    if (done) throw new Error('Se cerró la entrada antes de terminar.');
    return value.trim();
}

/**
 * Repite la pregunta hasta que la respuesta vale.
 * @param {string} pregunta
 * @param {(respuesta: string) => string|null} [fallo] - Qué está mal, o null.
 */
async function preguntarHasta(pregunta, fallo = respuesta => respuesta ? null : 'No puede quedar vacío.') {
    for (;;) {
        const respuesta = await preguntar(pregunta);
        const motivo = fallo(respuesta);
        if (!motivo) return respuesta;
        console.log(`   ⚠️  ${motivo}`);
    }
}

/** Fecha local a partir de `AAAA-MM-DD`; vacía, hoy. */
function fechas(entrada) {
    // A mediodía: `new Date('2026-12-26')` es medianoche UTC, el día anterior en Colombia.
    const dia = entrada ? new Date(`${entrada}T12:00:00`) : new Date();
    const pad = n => String(n).padStart(2, '0');
    return {
        iso: `${dia.getFullYear()}-${pad(dia.getMonth() + 1)}-${pad(dia.getDate())}`,
        fecha: dia.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
    };
}

async function pedirFaqs() {
    const faqs = [];
    console.log('\n❓ Preguntas frecuentes (deja la pregunta vacía para terminar)');
    for (;;) {
        const pregunta = await preguntar('   Pregunta: ');
        if (!pregunta) return faqs;
        faqs.push({ pregunta, respuesta: await preguntarHasta('   Respuesta: ') });
    }
}

/** @returns {Promise<import('./plantillaArticulo.js').ArticuloNuevo>} */
async function pedirDatos() {
    console.log("\n✨ ARTÍCULO NUEVO — NARBO'S SALÓN SPA ✨\n");

    const titulo = await preguntarHasta('📝 Título: ');
    const slug = await preguntarHasta('🔗 Slug (p. ej. cuidado-cabello-chia): ', s => {
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s)) return 'Solo minúsculas sin tilde, cifras y guiones.';
        return fs.existsSync(path.join(RUTAS.articulos, `${s}.html`)) ? 'Ya hay un artículo con ese slug.' : null;
    });
    const descripcion = await preguntarHasta('📄 Meta descripción: ');
    const tituloCorto = await preguntar('🍞 Título corto para la miga de pan (vacío = el título): ') || titulo;
    const categoria = await preguntarHasta('📂 Categoría: ');
    const imagen = await preguntarHasta('🖼️  Imagen, en blog/articles/images/ (p. ej. foto.webp): ', archivo => {
        const ruta = path.join(RUTAS.imagenes, archivo);
        const vale = archivo && path.dirname(ruta) === RUTAS.imagenes && fs.existsSync(ruta);
        return vale ? null : 'No encuentro ese archivo en blog/articles/images/.';
    });
    const alt = await preguntarHasta('👁️  Texto alternativo de la imagen: ');
    const dia = await preguntarHasta('📅 Fecha AAAA-MM-DD (vacío = hoy): ', f =>
        !f || (/^\d{4}-\d{2}-\d{2}$/.test(f) && fechas(f).iso === f) ? null : 'No es una fecha válida.');

    return { titulo, slug, descripcion, tituloCorto, categoria, imagen, alt, ...fechas(dia), faqs: await pedirFaqs() };
}

async function main() {
    try {
        const articulo = await pedirDatos();
        // Los dos textos se componen antes de escribir: si algo falla, no queda nada a medias.
        const html = crearArticuloHTML(fs.readFileSync(RUTAS.plantilla, 'utf8'), articulo);
        const listado = anadirAlListado(fs.readFileSync(RUTAS.listado, 'utf8'), articulo);

        fs.writeFileSync(path.join(RUTAS.articulos, `${articulo.slug}.html`), html);
        fs.writeFileSync(RUTAS.listado, listado);

        console.log(`\n✅ Creado blog/articles/${articulo.slug}.html y añadido a js/data/articles.js`);
        console.log('   Escribe el contenido donde pone {{…}}: mientras quede alguno, el build no lo publica.');
    } catch (error) {
        console.error(`\n❌ ${error.message}`);
        process.exitCode = 1;
    } finally {
        rl.close();
    }
}

main();
