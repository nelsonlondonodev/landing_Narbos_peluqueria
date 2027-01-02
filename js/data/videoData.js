/**
 * @typedef {Object} VideoItem
 * @property {string} id - ID del video de YouTube.
 * @property {string} title - Título del video.
 * @property {string} description - Descripción del video para SEO y accesibilidad.
 * @property {string} uploadDate - Instante de publicación en ISO 8601 con offset
 *   (`-05:00`). Lo escribe `sync-video-dates.js` desde el feed del canal, que es la
 *   única fuente pública de la hora: a mano se ha torcido tres veces y Search Console
 *   avisa de la fecha sin zona horaria. No editar a mano.
 * @property {string} thumbnailUrl - URL completa de la imagen miniatura.
 * @property {'vertical'|'horizontal'} [orientation='vertical'] - Forma del video original.
 *   No todo lo que se publica es un short. Señal fiable para clasificarlos: los shorts
 *   tienen miniatura `oar2`, los apaisados devuelven 404. Determina la proporción de la
 *   tarjeta en `VideoSection` y la URL canónica del video.
 * @property {boolean} [excludeFromGallery=false] - Lo deja fuera de la galería de la
 *   home sin sacarlo del catálogo, porque no es una transformación. No sirve para
 *   limitar la cantidad: de eso se encarga `GALLERY_INITIAL`. Ver `galleryVideos`.
 */

/**
 * Genera la URL canónica de un video.
 *
 * Un apaisado servido bajo `/shorts/` redirige y funciona, pero declara en el JSON-LD
 * un formato que el video no tiene.
 *
 * @param {VideoItem} video
 * @returns {string} URL de YouTube.
 */
export function getVideoUrl(video) {
    return video.orientation === 'horizontal'
        ? `https://www.youtube.com/watch?v=${video.id}`
        : getYouTubeShortUrl(video.id);
}

/**
 * Busca un video del catálogo por su ID.
 * @param {string} videoId
 * @returns {VideoItem|undefined}
 */
export function getVideoById(videoId) {
    return videoCatalog.find(v => v.id === videoId);
}

/**
 * Genera la URL de la miniatura oficial de un video de YouTube.
 * @param {string} videoId - ID del video de YouTube.
 * @param {'hqdefault'|'maxresdefault'|'sddefault'} [quality='hqdefault'] - Calidad de la miniatura.
 * @returns {string} URL de la miniatura.
 */
export function getYouTubeThumbnail(videoId, quality = 'hqdefault') {
    return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`;
}

/**
 * Genera la URL directa a un YouTube Short.
 * @param {string} videoId - ID del video.
 * @returns {string} URL del YouTube Short.
 */
export function getYouTubeShortUrl(videoId) {
    return `https://youtube.com/shorts/${videoId}`;
}

/**
 * Todos los vídeos publicados, en orden de publicación.
 *
 * Fuente única para las tres cosas que dependen del catálogo: la parrilla de la home
 * (a través de `galleryVideos`), los `VideoObject` que el build escribe en cada página
 * y las fechas que sincroniza `sync-video-dates.js`. No todo lo que está aquí sale en
 * la home.
 * @type {Array<VideoItem>}
 */
export const videoCatalog = [
    {
        id: 'sz-uA1RgpVs',
        title: "Transformación de Color y Balayage en Chía",
        description: "Mira el proceso real de una transformación de color y técnica de balayage en nuestro salón en Chía. Resultados profesionales y cuidado capilar integral.",
        uploadDate: "2026-05-05T05:01:24-05:00",
        thumbnailUrl: getYouTubeThumbnail('sz-uA1RgpVs', 'maxresdefault')
    },
    {
        id: 'MC-SPNzjk0E',
        title: "Transformación de Estilo y Color en Chía",
        description: "Descubre el proceso de transformación de estilo y color en Narbo's Salón Spa. Resultados vibrantes y profesionales con técnicas de vanguardia.",
        uploadDate: "2026-05-13T02:00:27-05:00",
        thumbnailUrl: getYouTubeThumbnail('MC-SPNzjk0E', 'hqdefault')
    },
    {
        id: 'ImN8W2AXEJI',
        orientation: 'horizontal',   // nativo apaisado, no es un short (oar2 -> 404)
        title: "Corte de Cabello y Estilo de Vanguardia en Chía",
        description: "Descubre el proceso de un corte y peinado de vanguardia en Narbo's Salón Spa. Estilo sofisticado y profesional en Chía.",
        uploadDate: "2026-06-15T00:59:11-05:00",
        thumbnailUrl: getYouTubeThumbnail('ImN8W2AXEJI', 'hqdefault')
    },
    {
        id: 'vwvZ05OGZDU',
        orientation: 'horizontal',   // nativo apaisado, no es un short (oar2 -> 404)
        title: "Tratamiento Capilar y Estilo Profesional en Chía",
        description: "Descubre la aplicación de tratamientos capilares profesionales y estilismo en Narbo's Salón Spa. Resultados espectaculares y cuidado capilar en Chía.",
        uploadDate: "2026-07-04T01:15:06-05:00",
        thumbnailUrl: getYouTubeThumbnail('vwvZ05OGZDU', 'maxresdefault')
    },
    {
        id: 'T11HZ98B1h4',
        title: "Tendencias de Estilo y Belleza en Chía",
        description: "Descubre las últimas tendencias y técnicas de belleza en Narbo's Salón Spa. Estilo y cuidado capilar profesional en Chía.",
        uploadDate: "2026-07-04T01:37:24-05:00",
        thumbnailUrl: getYouTubeThumbnail('T11HZ98B1h4', 'hqdefault')
    },
    {
        id: 'VCnNQODdxy0',
        title: "Diseño de Balayage e Iluminación Espectacular en Chía",
        description: "Descubre el proceso de un diseño de balayage e iluminación profesional en Narbo's Salón Spa. Resultados naturales, rubios vibrantes y salud capilar en Chía.",
        uploadDate: "2026-07-25T00:30:14-05:00",
        thumbnailUrl: getYouTubeThumbnail('VCnNQODdxy0', 'hqdefault')
    },
    {
        id: 'b5hfY4Cuc2w',
        // Vive en `spa-facial-integral`, no en la parrilla de transformaciones de cabello.
        excludeFromGallery: true,
        title: "Limpieza Facial Profunda con Alta Frecuencia en Chía",
        description: "Así es la limpieza facial profunda en cabina: alta frecuencia después de la extracción para calmar, desinflamar y desinfectar la piel. Spa facial en Narbo's Salón Spa, Chía.",
        uploadDate: "2026-07-18T07:58:37-05:00",
        thumbnailUrl: getYouTubeThumbnail('b5hfY4Cuc2w', 'maxresdefault')
    },
    {
        id: '_33Xsn18z8s',
        title: "Transformación Increíble: Balayage y Ondas en Chía",
        description: "Mira la transformación completa de un balayage con ondas suaves en Narbo's Salón Spa. Rubios luminosos, movimiento natural y acabado profesional en Chía.",
        uploadDate: "2026-08-11T00:53:21-05:00",
        // YouTube entrega este short pillarboxed, sin el relleno desenfocado que puso en
        // otros. En la tarjeta 16:9 conviene hqdefault (4:3): object-cover recorta arriba
        // y abajo, así el contenido ocupa ~56 % del ancho en vez del ~33 % de maxresdefault,
        // que al ser 16:9 exacto entra sin recortar y deja las barras negras a la vista.
        // La variante vertical sin barras (oar2) no sirve: es el «antes», con el pelo oscuro.
        thumbnailUrl: getYouTubeThumbnail('_33Xsn18z8s', 'hqdefault')
    },
    {
        id: 'nDH5jTYxaU8',
        title: "Antes y Después: El Poder del Diseño de Color en Chía",
        description: "Mira el antes y el después de un diseño de color en Narbo's Salón Spa. De la raíz oscura a un rubio dorado con movimiento, cuidando la salud del cabello en Chía.",
        uploadDate: "2026-08-13T00:44:46-05:00",
        // Al revés que `_33Xsn18z8s`: aquí YouTube sí aplicó relleno desenfocado en vez de
        // barras negras duras, así que `maxresdefault` sirve para las dos tarjetas. En la
        // parrilla 16:9 de la home entra sin recortar; en la tarjeta vertical 9:16 el
        // recorte lateral de object-cover cae sobre el frame real (x 438-843 de 1280) y
        // deja el «después» limpio, sin desenfoque a los lados.
        // La variante vertical `oar2` no sirve, igual que la vez anterior: es el «antes».
        thumbnailUrl: getYouTubeThumbnail('nDH5jTYxaU8', 'maxresdefault')
    },
    {
        id: 'tuJcoHSWLDM',
        orientation: 'horizontal',   // nativo apaisado, no es un short (oar2 -> 404)
        title: "Transformación Radical con Extensiones en Chía",
        description: "Mira la transformación completa con extensiones de cabello en Narbo's Salón Spa. Resultados naturales, volumen y largo espectacular en Chía.",
        uploadDate: "2026-08-22T08:34:17-05:00",
        thumbnailUrl: getYouTubeThumbnail('tuJcoHSWLDM', 'maxresdefault')
    },
    {
        id: 'QHgV5Pr6PqM',
        orientation: 'horizontal',   // apaisado, no es un short (/shorts/ redirige)
        // Fuera de la galería de la home mientras se mide el botón «Ver más» (hasta el
        // 2026-12-27); vive en la página de alisados.
        excludeFromGallery: true,
        title: "Alisado de Aminoácidos sin Formol en Chía",
        description: "Así queda un alisado de aminoácidos real, sin formol: cabello liso, con brillo y manejable en una clienta con mechas. Narbo's Salón Spa, Chía.",
        uploadDate: "2026-08-31T12:24:50-05:00",
        thumbnailUrl: getYouTubeThumbnail('QHgV5Pr6PqM', 'maxresdefault')
    },
    {
        id: 'swn-iS5gujQ',
        orientation: 'horizontal',   // se publicó apaisado: el 9:16 original va con relleno difuminado
        excludeFromGallery: true,    // vive en `nosotros`, no en la parrilla de transformaciones
        title: "Capacitación Wella: Diseño de Color y Corte en Chía",
        description: "Nuestro equipo en una capacitación de Wella Professionals sobre Diseño del Color y Diseño del Corte. Formación continua para llevar cada técnica al salón en Chía.",
        uploadDate: "2026-09-23T05:08:44-05:00",
        thumbnailUrl: getYouTubeThumbnail('swn-iS5gujQ', 'maxresdefault')
    },
    {
        id: 'GD3bWZQSC8A',
        title: "Balayage con Ondas: Antes y Después en Chía",
        description: "Así llegó y así salió: un balayage que ilumina y se funde con su color natural, terminado en ondas para que se vea el movimiento del color. Narbo's Salón Spa, Chía.",
        uploadDate: "2026-10-18T08:25:09-05:00",
        // Como `nDH5jTYxaU8`: relleno desenfocado a los lados, así que `maxresdefault`
        // entra limpio en la parrilla 16:9 y en la tarjeta 9:16 el recorte cae sobre el
        // frame real, con el «antes» y el «después» a la vista.
        thumbnailUrl: getYouTubeThumbnail('GD3bWZQSC8A', 'maxresdefault')
    },
    {
        id: 'ZIA5AIH7xJI',
        title: "Balayage Rubio Beige y Maquillaje: Antes y Después en Chía",
        description: "De un balayage opaco y dorado en las puntas a un rubio beige con la raíz difuminada, terminado en ondas y con maquillaje para estrenarlo. Narbo's Salón Spa, Chía.",
        uploadDate: "2026-10-24T01:34:05-05:00",
        // Mismo caso que `GD3bWZQSC8A`: `hqdefault` recorta el frame y asoma el título por
        // abajo; `maxresdefault` trae el relleno desenfocado y el antes/después limpio.
        thumbnailUrl: getYouTubeThumbnail('ZIA5AIH7xJI', 'maxresdefault')
    },
    {
        id: 'KOCsCYmkV74',
        title: "Mechas Cenizas: de Castaño Oscuro a Rubio Ceniza en Chía",
        description: "De una melena castaño oscuro, lisa y de un solo tono, a mechas finas en rubio ceniza desde la raíz hasta las puntas, terminadas en ondas. Narbo's Salón Spa, Chía.",
        uploadDate: "2026-11-14T01:32:25-05:00",
        // Con miniatura propia (la portada antes/después): `maxresdefault` la trae en el
        // centro con relleno desenfocado, igual que los dos anteriores.
        thumbnailUrl: getYouTubeThumbnail('KOCsCYmkV74', 'maxresdefault')
    },
    {
        id: 'iwFafry7iWk',
        title: "Balayage Rubio: de Raíz Crecida a Rubio Beige en Chía",
        description: "Una raíz castaña crecida y un rubio opaco: aclaramos mechón a mechón en papel para fundir la raíz con el largo y dejar un rubio beige luminoso, sin líneas. Narbo's Salón Spa, Chía.",
        uploadDate: "2026-11-19T01:22:27-05:00",
        // Miniatura propia (la portada antes/después), como `KOCsCYmkV74`.
        thumbnailUrl: getYouTubeThumbnail('iwFafry7iWk', 'maxresdefault')
    },
    {
        id: 'awhFr49nfpI',
        title: "Masaje de Cuero Cabelludo: un Momento de Calma en Chía",
        description: "Mientras tu cabello se cuida, un masajeador recorre todo el cuero cabelludo con movimientos suaves, de la raíz hacia atrás. Tratamientos capilares en Narbo's Salón Spa, Chía.",
        uploadDate: "2026-11-23T02:56:57-05:00",
        // Miniatura propia (una sola foto, «Masaje»).
        thumbnailUrl: getYouTubeThumbnail('awhFr49nfpI', 'maxresdefault')
    },
    {
        id: 'sIE44s_NKvc',
        title: "Balayage Castaño Caramelo: Antes y Después en Chía",
        description: "De una raíz oscura muy marcada y unas puntas desiguales a un balayage castaño con reflejos caramelo, fundido de la raíz a las puntas y con mucho brillo. Narbo's Salón Spa, Chía.",
        uploadDate: "2026-11-27T03:06:43-05:00",
        // Miniatura propia (la portada antes/después), como `iwFafry7iWk`.
        thumbnailUrl: getYouTubeThumbnail('sIE44s_NKvc', 'maxresdefault')
    },
    {
        id: '2e7Ez6TS-lM',
        title: "Botox Capilar: del Frizz a un Liso con Brillo en Chía",
        description: "De unas puntas abiertas, con frizz y sin brillo, a un cabello liso, suave y con brillo tras un botox capilar. Narbo's Salón Spa, Chía.",
        uploadDate: "2026-12-02T02:02:27-05:00",
        // Solo en la galería de la home: tratamientos capilares conserva el del masaje.
        // Miniatura propia (la portada antes/después, «Botox»).
        thumbnailUrl: getYouTubeThumbnail('2e7Ez6TS-lM', 'maxresdefault')
    },
    {
        id: '8lw7XhJX7TU',
        title: "Balayage Caramelo Pintado a Mano con Spa Capilar en Chía",
        description: "Balayage pintado mechón a mechón y un spa capilar con vapor para cerrar: ondas en tono caramelo y miel, con la raíz natural fundida hacia unas puntas luminosas. Narbo's Salón Spa, Chía.",
        uploadDate: "2026-12-05T09:59:26-05:00",
        // Solo en la galería de la home, como los anteriores de balayage.
        // Miniatura propia (la portada de una sola foto, «Balayage»).
        thumbnailUrl: getYouTubeThumbnail('8lw7XhJX7TU', 'maxresdefault')
    },
    {
        id: 'wpW8aBpSB1M',
        title: "Extensiones de Cabello Natural con Color y Masaje Capilar en Chía",
        description: "De una raíz oscura y unas puntas rubias sin cuerpo a una melena larga con ondas: color mechón a mechón, masaje capilar con vapor en el lavacabezas y extensiones de cabello natural. Narbo's Salón Spa, Chía.",
        uploadDate: "2026-12-11T04:11:53-05:00",
        // También es el vídeo de la página de extensiones (sustituye a `tuJcoHSWLDM`,
        // que sigue en la galería). Miniatura propia (la portada antes/después, «Extensiones»).
        thumbnailUrl: getYouTubeThumbnail('wpW8aBpSB1M', 'maxresdefault')
    },
    {
        id: 'JZks6eFBy9Y',
        title: "Maquillaje Profesional con Pestañas Postizas en Chía: Antes y Después",
        description: "Del rostro al natural a una mirada definida: cejas peinadas, pestañas postizas colocadas con pinza, ojos en tonos tierra y labios terracota. Maquillaje profesional en Narbo's Salón Spa, Chía.",
        uploadDate: "2026-12-25T05:49:55-05:00",
        // También es el vídeo de la página de maquillaje.
        // Miniatura propia (la portada antes/después, «Maquillaje»).
        thumbnailUrl: getYouTubeThumbnail('JZks6eFBy9Y', 'maxresdefault')
    },
    {
        id: 'SYkXX95iWMM',
        title: "De Boston a Chía: Dos Hermanas Cuentan su Experiencia de Color",
        description: "Marcela viaja desde Boston a Colombia y vino con su hermana Jimena a hacerse el color en Narbo's Salón Spa, Chía. Cuentan cómo les fue y muestran el resultado: rubios suaves, raíz más oscura y ondas con movimiento.",
        uploadDate: "2026-12-28T01:28:59-05:00",
        // También es el vídeo de la página de color (sustituye a `nDH5jTYxaU8`, que sigue
        // en la galería). Miniatura propia (la portada de las dos hermanas, «Color»).
        thumbnailUrl: getYouTubeThumbnail('SYkXX95iWMM', 'maxresdefault')
    },
    {
        id: 'I77FV_2xeNo',
        title: "Color de Cabello sin Decoloración en Chía: Antes y Después",
        description: "De un castaño oscuro y liso a un castaño miel con luz y ondas, sin decoloración. El color se trabaja mechón a mechón en Narbo's Salón Spa, Chía, y empieza siempre por una valoración.",
        uploadDate: "2027-01-02T03:20:14-05:00",
        // Miniatura propia (la portada antes/después, «Color sin decoloración»).
        thumbnailUrl: getYouTubeThumbnail('I77FV_2xeNo', 'maxresdefault')
    }
];

/**
 * Los vídeos de la galería de la home, del más antiguo al más reciente.
 *
 * Catálogo y galería dejaron de ser lo mismo al publicar formación del equipo: es
 * contenido de marca, no una transformación, y como `YouTubeGallery` invierte el array
 * habría encabezado la sección con el badge «Última publicación». Filtrar aquí y no en
 * cada consumidor evita que la parrilla y el marcado que la describe se separen.
 * @type {Array<VideoItem>}
 */
export const galleryVideos = videoCatalog.filter(video => !video.excludeFromGallery);

/** Tarjetas que la galería pinta al cargar, las más recientes. */
export const GALLERY_INITIAL = 12;

/** Tarjetas que añade cada pulsación de «Ver más videos». */
export const GALLERY_STEP = 6;

/**
 * Los vídeos visibles al cargar la home, el más reciente primero. Son los que declara
 * el `ItemList`: el marcado describe lo que se ve, no lo que hay tras el botón.
 * @type {Array<VideoItem>}
 */
export const initialGalleryVideos = galleryVideos.slice(-GALLERY_INITIAL).reverse();

