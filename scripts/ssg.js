import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { JSDOM } from 'jsdom';

// Importación de componentes y datos (Pre-cargados)
import { ServiceCard } from '../js/components/ServiceCard.js';
import { renderCartaServicios } from '../js/components/CartaServicios.js';
import { cartaFor } from '../js/data/cartasServicios.js';
import { getNavbarHTML } from '../js/components/Navbar.js';
import { getFooterHTML } from '../js/components/Footer.js';
import { getHomeModalsHTML } from '../js/components/HomeModals.js';
import { getHeroHTML } from '../js/components/HeroSection.js';
import { getVideoSectionHTML } from '../js/components/VideoSection.js';
import { resolveRoute, resolveAsset, siteConfig, SITE_URL } from '../js/config.js';
import businessHours from '../js/data/business-hours.js';
import { pagesData } from '../js/data/pagesData.js';
import { getHeroBadgesHTML, getStarSpriteHTML } from '../js/components/HeroBadges.js';
import { Breadcrumbs } from '../js/components/Breadcrumbs.js';
import { migasDePagina, itemsDeBreadcrumbList } from '../js/utils/migas.js';
import googleReviews from '../js/data/google-reviews.js';
import { servicesData } from '../js/data/servicesData.js';
import { hairSalonServices } from '../js/data/hairSalonServices.js';
import { HAIR_SUBPAGES, hairOfferSchema, hairOffersFor, hairServicesFor } from '../js/data/hairPageServices.js';
import { estheticsCardsFor, estheticsServices } from '../js/data/estheticsServices.js';
import { nailsCardsFor } from '../js/data/nailsServices.js';
import { makeupServices } from '../js/data/makeupServices.js';
import articles from '../js/data/articles.js';
import { masterPrices } from '../js/data/masterPrices.js';
import { ArticleCard } from '../js/components/ArticleCard.js';
import { reviewCardHTML } from '../js/components/ReviewsMarquee.js';
import { revisarHorarios } from './horarioTexto.js';
import { aniosEquivocados, resolverAnios } from './aniosExperiencia.js';
import { camposAMano, esPublisherDelSalon, TIPOS_NEGOCIO } from './negocioEnSchema.js';
import { resolverMaps } from './mapsEnlaces.js';
import { enlazarWhatsApp } from '../js/utils/enlacesWhatsApp.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.join(__dirname, '../dist');

/**
 * Registry de fuentes de datos para servicios por página.
 */
const SERVICE_SOURCE_REGISTRY = {
    'peluqueria': { source: hairSalonServices, gridId: 'hair-services-grid', variant: 'standard' },
    'estetica': { source: estheticsServices, gridId: 'aesthetics-services-static', variant: 'standard' },
    'maquillaje': { source: makeupServices, gridId: 'makeup-services-grid', variant: 'standard' },
    'default': { source: servicesData, gridId: 'services-grid', variant: 'overlay' },
    ...Object.fromEntries(['unas-spa', 'manicure-pedicure', 'unas-acrilicas-gel'].map(pagina => [
        pagina,
        { source: nailsCardsFor(pagina), gridId: 'nail-services-grid', variant: 'standard' }
    ])),
    // Tres de estas subpáginas solo tenían tarjetas tras ejecutar JavaScript, así que su
    // texto y sus precios no llegaban en el HTML; spa facial las llevaba copiadas a mano.
    ...Object.fromEntries(['spa-facial-integral', 'masajes-relajantes', 'cejas-y-pestanas', 'depilacion-corporal'].map(pagina => [
        pagina,
        { source: estheticsCardsFor(pagina), gridId: 'aesthetics-services-static', variant: 'standard' }
    ])),
    // Las subpáginas de peluquería llevaban el grid copiado a mano en el HTML: una
    // foto fija que no leía de ningún dato y se quedaba vieja con cada cambio.
    ...Object.fromEntries(HAIR_SUBPAGES.map(pagina => [
        pagina,
        { source: hairServicesFor(pagina), gridId: 'hair-services-grid', variant: 'standard' }
    ]))
};

/**
 * Escanea recursivamente el directorio dist para encontrar todos los archivos HTML.
 */
function getAllHtmlFiles(dir, fileList = []) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const filePath = path.join(dir, file);
        if (fs.statSync(filePath).isDirectory()) {
            if (file !== 'node_modules' && file !== '.git') {
                getAllHtmlFiles(filePath, fileList);
            }
        } else if (file.endsWith('.html') && !file.includes('_templates')) {
            const relativePath = path.relative(DIST_DIR, filePath);
            fileList.push({
                path: relativePath,
                isHome: relativePath === 'index.html',
                key: path.basename(file, '.html') === 'index' 
                     ? (path.basename(path.dirname(filePath)) === 'dist' ? 'home' : path.basename(path.dirname(filePath)))
                     : path.basename(file, '.html')
            });
        }
    });
    return fileList;
}

/**
 * Resuelve el prefijo de ruta relativa según la profundidad del archivo.
 */
function getRelativePrefix(filePath) {
    const dir = path.dirname(filePath);
    // path.dirname retorna '.' para archivos en la raíz
    if (dir === '.' || dir === '') return './';
    
    // Filtramos partes vacías para contar la profundidad real
    const depth = dir.split(/[/\\]/).filter(p => p && p !== '.').length;
    return '../'.repeat(depth);
}

/**
 * Elimina etiquetas HTML de un string.
 */
const stripHtml = (html) => (html ? html.replace(/<[^>]*>?/gm, '') : '');

/**
 * Inyecta Metadatos SEO.
 */
/**
 * Sustituye los tokens que una meta puede tomar de un dato que se sincroniza.
 *
 * `{{reviewCount}}` sale de `google-reviews.js`, que el build actualiza contra Google
 * en cada corrida. Escribir «350 opiniones» a mano en `pagesData` habría creado otra
 * copia que se queda vieja en silencio en cuanto entre la opinión 351, que es la misma
 * deriva de la URL de WhatsApp en `ContactForm` y de los precios de las tarjetas.
 */
function resolverTokens(texto) {
    return texto.replace(/\{\{reviewCount\}\}/g, String(googleReviews.userRatingCount));
}

function injectSEO(document, pageKey, pagePath) {
    const config = pagesData[pageKey];
    if (!config) return;

    // 1. Title
    const titleTag = document.querySelector('title') || document.createElement('title');
    titleTag.textContent = stripHtml(config.metaTitle || (config.hero?.title ? `${config.hero.title} | Narbo's Salón` : ''));
    if (!titleTag.parentNode) document.head.appendChild(titleTag);

    // 2. Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.name = "description";
        document.head.appendChild(metaDesc);
    }
    metaDesc.content = resolverTokens(stripHtml(config.metaDescription || config.hero?.subtitle || ''));

    // 3. Canonical Tag
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
    }
    
    // La barra final solo la llevan las páginas que son un directorio de verdad: los
    // hubs y el blog, que se sirven desde su `index.html`. Una hoja se sirve sin ella
    // —`/contacto` existe y `/contacto/` no—, y ponérsela a todas apuntaba la canónica,
    // que es la señal más fuerte que tiene Google para elegir qué indexar, a una URL
    // que el servidor no sabe resolver. Son los 14 errores 5xx que Search Console
    // reporta sin moverse desde julio, y encima la propia página se contradecía: su
    // `og:url` y el sitemap ya decían la forma buena.
    const esDirectorio = /(^|\/)index\.html$/.test(pagePath);

    let cleanPath = pagePath.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
    if (cleanPath === '/' ) cleanPath = '';
    else if (cleanPath && !cleanPath.startsWith('/')) cleanPath = '/' + cleanPath;
    if (esDirectorio && cleanPath && !cleanPath.endsWith('/')) cleanPath += '/';

    canonical.href = `${SITE_URL}${cleanPath}`;
}

/**
 * Cuelga los badges de confianza del hero de cada página.
 *
 * Se anclan a `section#inicio` y no al componente `HeroSection`, porque solo ocho de
 * los dieciséis heroes salen de él: la home y siete fichas de servicio llevan el suyo
 * escrito a mano. `#inicio` sí lo tienen las dieciséis. La home tiene además su propio
 * hueco `data-hero-badges`, donde van en línea con el texto en vez de flotar.
 *
 * El dato sale de `google-reviews.js` en cada build. Copiar el badge a mano en cada
 * página lo habría congelado: `sync-google-reviews.js` solo reescribe la calificación
 * visible en `index.html`, `nosotros.html` y la ficha de maquillaje.
 */
function injectHeroBadges(document, pageKey) {
    // La condición es `section#inicio` y no `pagesData[...].hero`: cuatro fichas
    // —tratamientos capilares y las tres de uñas y spa— tienen clave en `pagesData`
    // pero sin bloque `hero`, porque su hero nunca se migró al componente. Tienen la
    // sección igual que las demás, y con la condición anterior se quedaron sin badge.
    const seccion = document.querySelector('section#inicio');
    if (!seccion) return;

    const opciones = pagesData[pageKey]?.heroBadges;

    // Por si el HTML trae alguno escrito a mano: se retira para que no queden dos.
    seccion.querySelectorAll('#hero-google-rating, #business-status-root').forEach(el => el.remove());

    // Un hero con hueco propio (`data-hero-badges`, el de la home) los lleva en línea
    // dentro de él; el resto, flotando sobre la foto.
    const hueco = seccion.querySelector('[data-hero-badges]');
    (hueco ?? seccion).insertAdjacentHTML('beforeend', getHeroBadgesHTML({ ...opciones, inline: !!hueco }));

    // El `<use>` necesita su `<symbol>`: la home ya lo declara para el carrusel, el
    // resto de páginas no tenían ninguna estrella hasta ahora.
    if (opciones?.reviews !== false && !document.getElementById('star-icon')) {
        document.body.insertAdjacentHTML('afterbegin', getStarSpriteHTML());
    }
}

/**
 * Pinta la miga de pan y escribe su `BreadcrumbList` con los mismos nombres.
 *
 * Va en el HTML y no por JS: pintada después de la primera pintura empujaba el hero
 * (CLS de hasta 0,115 en móvil). El nombre de la página sale del `data-breadcrumb` de su
 * H1, así que esto corre después de `injectHero`. Si la página ya declara un
 * `BreadcrumbList` (casi siempre dentro de un `@graph`, con un `@id` al que apunta su
 * `WebPage`), se reescriben solo sus niveles; si no, se añade uno.
 */
function injectBreadcrumbs(document, pagePath, prefix) {
    const hueco = document.getElementById('breadcrumbs-root');
    if (!hueco) return;

    const migas = migasDePagina(pagePath, document.querySelector('h1')?.getAttribute('data-breadcrumb'));
    if (!migas.length) return;

    hueco.innerHTML = new Breadcrumbs(migas.map(({ nombre, ruta }) => ({ label: nombre, link: resolveRoute(ruta, prefix) }))).render();

    const items = itemsDeBreadcrumbList(migas);
    const declarados = buscarNodosJsonLd(document, 'BreadcrumbList');
    declarados.forEach(({ script, datos, nodo }) => {
        nodo.itemListElement = items;
        script.textContent = JSON.stringify(datos, null, 2);
    });

    if (declarados.length === 0) {
        const canonica = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || items.at(-1).item;
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            '@id': `${canonica.replace(/\/$/, '')}/#breadcrumb`,
            itemListElement: items
        }, null, 2);
        document.head.appendChild(script);
    }
}

/**
 * Inyecta Hero section.
 */
function injectHero(document, pageKey, prefix) {
    const heroRoot = document.getElementById('hero-root');
    if (!heroRoot || !pageKey || !pagesData[pageKey]?.hero) return;

    const originalHero = pagesData[pageKey].hero;
    const heroData = {
        ...originalHero,
        imageSrc: originalHero.imageSrc ? resolveAsset(originalHero.imageSrc, prefix) : undefined,
        imageSrcMobile: originalHero.imageSrcMobile ? resolveAsset(originalHero.imageSrcMobile, prefix) : undefined
    };

    heroRoot.innerHTML = getHeroHTML(heroData);
    // Un hero sin foto (contacto) no tiene nada que precargar: su LCP es el H1.
    if (heroData.imageSrc) precargarImagenHero(document, heroData.imageSrc, heroData.imageSrcMobile);
}

/**
 * Precarga la foto del hero, candidata a LCP, con su variante móvil si la hay.
 *
 * Retira antes cualquier otra precarga de imagen: venían heredadas en el HTML de las
 * plantillas y competían con la buena por el ancho de banda.
 * @param {Document} document
 * @param {string} imageSrc - Foto de escritorio, ya resuelta para la página.
 * @param {string} [imageSrcMobile] - Variante para pantallas de hasta 768 px.
 */
function precargarImagenHero(document, imageSrc, imageSrcMobile) {
    const head = document.head;
    if (!head) return;

    head.querySelectorAll('link[rel="preload"][as="image"]').forEach(el => el.remove());

    const precarga = (href, media) => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.setAttribute('as', 'image');
        link.href = href;
        if (media) link.media = media;
        link.setAttribute('fetchpriority', 'high');
        link.type = 'image/webp';
        head.insertBefore(link, head.firstChild);
    };

    if (imageSrcMobile) {
        precarga(imageSrcMobile, '(max-width: 768px)');
        precarga(imageSrc, '(min-width: 769px)');
    } else {
        precarga(imageSrc);
    }
}

/**
 * Inyecta la grilla de servicios.
 */
function injectServices(document, pageKey, prefix) {
    const registry = SERVICE_SOURCE_REGISTRY[pageKey] || SERVICE_SOURCE_REGISTRY['default'];
    const grid = document.getElementById(registry.gridId) || document.getElementById('services-grid');
    
    if (!grid || !registry.source.length) return;

    grid.innerHTML = '';
    registry.source.forEach(data => {
        const processedData = {
            ...data,
            variant: data.variant || registry.variant, // Priorizar variante del dato si existe
            link: data.link ? resolveRoute(data.link, prefix) : undefined,
            image: resolveAsset(data.image, prefix)
        };
        grid.appendChild(new ServiceCard(processedData).render());
    });
}

/**
 * Inyecta la carta de precios de las páginas que la tienen (peluquería, uñas, estética).
 */
function injectCarta(document, pageKey) {
    const carta = cartaFor(pageKey);
    const root = document.getElementById('carta-root');
    if (carta && root) root.innerHTML = renderCartaServicios(carta);
}

/**
 * Inyecta la sección de video de una página de servicio.
 *
 * El marcado tiene que salir estático: es el contenido que respalda el `VideoObject`
 * del JSON-LD, y si solo se pintara en cliente el rastreador vería una sección vacía
 * describiendo un video que no encuentra. Por eso devuelve el desajuste en vez de
 * ignorarlo: `runSSG` aborta el build antes que publicar esa situación.
 *
 * @returns {string|null} Descripción del problema, o null si todo encaja.
 */
function injectVideoSection(document, pageKey, pagePath, prefix) {
    const root = document.getElementById('video-section-root');
    const data = pagesData[pageKey]?.video;

    if (!root && !data) return null;

    if (root && !data) {
        return `${pagePath}: tiene #video-section-root pero '${pageKey}' no declara \`video\` en pagesData.`;
    }
    if (data && !root) {
        return `${pagePath}: '${pageKey}' declara \`video\` en pagesData pero falta el <div id="video-section-root">.`;
    }

    root.innerHTML = getVideoSectionHTML(
        data.poster ? { ...data, poster: resolveAsset(data.poster, prefix) } : data
    );
    return null;
}

/**
 * Inyecta la grilla de artículos (Blog).
 */
function injectArticles(document, pageKey, prefix) {
    if (pageKey !== 'blog') return;
    const grid = document.getElementById('articles-grid');
    if (!grid || !articles?.length) return;

    grid.innerHTML = '';
    [...articles].sort((a, b) => new Date(b.isoDate) - new Date(a.isoDate)).forEach(data => {
        const processedData = {
            ...data,
            link: resolveRoute(data.link, prefix),
            image: resolveAsset(data.image, prefix)
        };
        grid.appendChild(new ArticleCard(processedData).render());
    });
}

/**
 * Procesa una sola página para SSG.
 */
/**
 * Propaga el title y la description finales a las etiquetas de Open Graph y Twitter.
 *
 * El SSG reescribe `<title>` y `meta[name=description]` desde `pagesData`, pero og y
 * twitter se escribían a mano en cada HTML, así que cada vez que se afinaba un title
 * quedaban atrás sin que nadie lo viera: no se ven en la página, solo al compartir el
 * enlace. Eran 17 de 44 páginas, la home incluida, que anunciaba en WhatsApp un
 * título retirado hacía meses —con «Salon» sin tilde—, y WhatsApp es el canal por el
 * que se reserva.
 *
 * Va fuera de `injectSEO` a propósito: esa sale temprano cuando la página no está en
 * `pagesData`, que es el caso de los 23 artículos del blog, y son parte del problema.
 * Aquí se lee lo que el documento ya tiene, venga de donde venga.
 *
 * La imagen sigue la misma lógica con el hero: `nosotros` cambió de hero y se siguió
 * compartiendo con la foto del equipo de 2024, y otras siete páginas enseñaban al
 * compartirse una foto distinta de la que se ve al entrar. Si la página tiene un hero
 * con foto, og:image y twitter:image son esa foto, la de escritorio. Las que no lo
 * tienen (el blog y contacto, con el logo) conservan la de su HTML. Las etiquetas de
 * imagen que siguen escritas a mano en el HTML de las demás se sobrescriben aquí.
 *
 * @param {Document} document
 * @param {string} pagePath - Ruta de la página en dist, para resolver la del hero.
 */
function sincronizarMetadatosSociales(document, pagePath) {
    const title = document.querySelector('title')?.textContent?.trim();
    const description = document.querySelector('meta[name="description"]')?.content?.trim();
    const imagen = imagenDelHero(document, pagePath);

    // Si la etiqueta no existe se crea. Saltársela en silencio era el mismo fallo en
    // pequeño: `nosotros` y `contacto` se publicaban sin bloque de Twitter y la
    // sincronización pasaba por encima sin decir nada. Estas cuatro las compone el SSG
    // desde el title y la description finales, así que puede escribirlas de cero; las
    // que no puede inventarse —url, image y el tipo de tarjeta— las vigila
    // `checkMetadatosSociales`.
    const propagar = (propiedad, valor) => {
        if (!valor) return;
        let etiqueta = document.querySelector(`meta[property="${propiedad}"]`);
        if (!etiqueta) {
            etiqueta = document.createElement('meta');
            etiqueta.setAttribute('property', propiedad);
            document.head.appendChild(etiqueta);
        }
        etiqueta.content = valor;
    };

    propagar('og:title', title);
    propagar('twitter:title', title);
    propagar('og:description', description);
    propagar('twitter:description', description);
    propagar('og:image', imagen);
    propagar('twitter:image', imagen);
}

/**
 * URL absoluta de la foto del hero que pinta `injectHero`, o `undefined` si la página no
 * tiene hero con foto. Es el `<img fetchpriority="high">` de `#hero-root` (la tesela
 * principal en el mosaico); su `src` es la de escritorio, la variante móvil va en el
 * `<source>`. El logo no cuenta como foto.
 */
function imagenDelHero(document, pagePath) {
    const src = document.querySelector('#hero-root img[fetchpriority="high"]')?.getAttribute('src');
    if (!src || src.includes('images/brand/')) return undefined;

    const ruta = path.posix.normalize(path.posix.join(path.posix.dirname(pagePath), src));
    return `${SITE_URL}/${ruta}`;
}

/**
 * Ordena el `<head>` por lo que el navegador necesita antes.
 *
 * Tres movimientos, de más a menos urgente:
 *
 * 1. **El `<meta charset>` primero.** La especificación pide la declaración dentro de
 *    los primeros 1024 bytes: hasta ahí lee el navegador antes de decidir con qué
 *    codificación interpreta el documento, y si no la encuentra, adivina y reinicia el
 *    parseo. En diez páginas llegaba tarde —las dos legales en el byte 1268— porque el
 *    script de Clarity va arriba del `<head>` y lo empujaba hacia abajo.
 *
 * 2. **Los `preload` justo detrás.** En `balayage-mechas` la pista de la imagen LCP se
 *    declaraba en el byte 7.898, después de la hoja de estilos que bloquea el
 *    renderizado y con casi 5 KB de JSON-LD por delante. En el grafo de dependencias
 *    que simula Lighthouse eso encola la imagen por detrás del CSS, y ahí están los
 *    380 ms de «retraso de carga del recurso» que marcaba su desglose de LCP. Una
 *    pista crítica declarada después de lo que bloquea deja de ser una pista.
 *
 * 3. **El JSON-LD al final.** Son 4.975 bytes que ningún navegador necesita para
 *    pintar y que separaban el charset de los preloads. Google lo lee igual esté donde
 *    esté dentro del documento.
 *
 * Va en el SSG y no en los 44 HTML a mano porque es una propiedad del documento
 * publicado, no de cada fichero fuente, y así cubre los que se escriban mañana.
 */
function ordenarHead(document) {
    const head = document.head;

    const charset = head.querySelector('meta[charset]');
    if (charset && head.firstElementChild !== charset) {
        head.insertBefore(charset, head.firstChild);
    }

    // Se recolocan en su orden original, encadenando cada uno tras el anterior.
    let ancla = charset;
    for (const pista of head.querySelectorAll('link[rel="preload"]')) {
        head.insertBefore(pista, ancla ? ancla.nextSibling : head.firstChild);
        ancla = pista;
    }

    for (const bloque of head.querySelectorAll('script[type="application/ld+json"]')) {
        head.appendChild(bloque);
    }
}

/**
 * Precarga el logo de la cabecera.
 *
 * En `cortar-cabello-crecimiento-rapido-mitos-chia` el elemento LCP resultó ser el
 * logo, no el hero: 280x56 y 8 KB, porque en móvil no hay nada más grande en la
 * primera pantalla. Por eso cablear la variante móvil de su hero no movió la
 * puntuación —se estaba optimizando una imagen que el navegador ni siquiera
 * esperaba—. El logo no tenía preload, así que lo descubría el parser al llegar a la
 * etiqueta, ya después del CSS: 380 ms de retraso antes de empezar a pedirlo.
 *
 * Es la única imagen presente y visible en las 47 páginas, así que precargarla sale
 * barato y sirve en todas. Va sin `fetchpriority` a propósito: donde el LCP sí es el
 * hero, el suyo lleva prioridad alta y no conviene ponerle un competidor.
 *
 * El `src` se copia tal cual del `<img>` para que la ruta relativa siga siendo válida
 * a cualquier profundidad.
 */
function precargarLogo(document) {
    const logo = document.querySelector('header img[src*="logo_narbos"]')
        || document.querySelector('img[src*="logo_narbos"]');

    const href = logo?.getAttribute('src');
    if (!href) return;

    const yaEsta = [...document.querySelectorAll('link[rel="preload"]')]
        .some(l => l.getAttribute('href') === href);
    if (yaEsta) return;

    const link = document.createElement('link');
    link.setAttribute('rel', 'preload');
    link.setAttribute('as', 'image');
    link.setAttribute('href', href);
    link.setAttribute('type', 'image/webp');
    document.head.appendChild(link);
}

/**
 * Construye el `OfferCatalog` de una subpágina de peluquería con sus propias tarjetas.
 *
 * El catálogo estaba escrito a mano en el JSON-LD de cada página y se había ido
 * separando de lo que se veía: a balayage le faltaba el retoque de raíz, color llamaba
 * «Tinte Global» a la tarjeta de «Aplicación de tintes» y tratamientos no tenía catálogo,
 * solo una `Offer` con «Consultar precios» encima de cuatro tarjetas con precio. Ahora
 * sale del mismo dato que las tarjetas; el resto del `Service` (proveedor, zona) se
 * respeta tal cual.
 *
 * @returns {string|null} Descripción del problema, o null si todo encaja.
 */
function injectOfferCatalog(document, pageKey, pagePath) {
    if (!HAIR_SUBPAGES.includes(pageKey)) return null;

    for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
        let datos;
        try {
            datos = JSON.parse(script.textContent);
        } catch {
            continue; // Lo reporta checkBreadcrumbs, que ya vigila los bloques que no parsean.
        }
        const servicio = [datos, ...(datos['@graph'] || [])]
            .map(nodo => (nodo['@type'] === 'Service' ? nodo : nodo.mainEntity))
            .find(nodo => nodo?.['@type'] === 'Service');
        if (!servicio) continue;

        servicio.hasOfferCatalog = {
            '@type': 'OfferCatalog',
            name: servicio.hasOfferCatalog?.name || `Catálogo de ${servicio.serviceType || servicio.name}`,
            itemListElement: hairOffersFor(pageKey).map(hairOfferSchema)
        };
        // La `Offer` suelta sin precio decía «Consultar precios»: el catálogo la sustituye.
        if (servicio.offers && !servicio.offers.price) delete servicio.offers;

        script.textContent = JSON.stringify(datos, null, 2);
        return null;
    }

    return `${pagePath}: no tiene un Service en su JSON-LD donde colgar el catálogo`;
}

/**
 * El negocio en el schema: una sola entidad, con los datos de una sola fuente.
 *
 * El `BeautySalon` estaba escrito a mano en 24 nodos y cada copia decía una cosa: tres
 * `@id` distintos (para Google, tres negocios aparte del principal), horarios falsos en
 * uñas, un `sameAs` que apuntaba a cuentas de Instagram, Facebook y TikTok que no son de
 * Narbo's, y seis nodos sin teléfono ni rango de precios. Nelson confirmó los datos el
 * 2026-09-27: salen de `siteConfig` y del horario sincronizado con la ficha de Google.
 * Lo propio de cada página (imagen, catálogo, valoración, zona) se respeta.
 */
const ORG_ID = 'https://narbossalon.com/#organization';
// La ubicación sale de `siteConfig.location`, la misma que pinta el footer.
const UBICACION = siteConfig.location;
const DIRECCION = Object.freeze({
    '@type': 'PostalAddress',
    streetAddress: UBICACION.streetAddress,
    addressLocality: UBICACION.locality,
    addressRegion: UBICACION.region,
    postalCode: UBICACION.postalCode,
    addressCountry: UBICACION.countryCode
});
const DIAS_SCHEMA = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const horaSchema = (hora, minuto) => `${String(hora).padStart(2, '0')}:${String(minuto).padStart(2, '0')}`;

/** «9:00 AM» → «09:00». */
function hora12a24(texto) {
    const [, h, m, sufijo] = texto.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    const hora = (Number(h) % 12) + (sufijo.toUpperCase() === 'PM' ? 12 : 0);
    return horaSchema(hora, m);
}

/**
 * Agrupa los días que comparten horario, como lo escribe Google en su ficha.
 * Los festivos van aparte, como `PublicHolidays`.
 */
function horarioSchema() {
    const grupos = new Map();
    for (const { open, close } of businessHours.periods) {
        const clave = `${horaSchema(open.hour, open.minute)}-${horaSchema(close.hour, close.minute)}`;
        if (!grupos.has(clave)) grupos.set(clave, []);
        grupos.get(clave).push(DIAS_SCHEMA[open.day]);
    }
    const horario = [...grupos].map(([clave, dias]) => {
        const [opens, closes] = clave.split('-');
        return { '@type': 'OpeningHoursSpecification', dayOfWeek: dias, opens, closes };
    });

    const festivos = businessHours.schedule?.find(dia => dia.day === 'Festivos');
    if (festivos && !festivos.closed) {
        horario.push({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'PublicHolidays',
            opens: hora12a24(festivos.opens),
            closes: hora12a24(festivos.closes)
        });
    }
    return horario;
}

function datosDelNegocio() {
    return {
        '@id': ORG_ID,
        name: "Narbo's Salón Spa",
        url: 'https://narbossalon.com/',
        telephone: siteConfig.contact.phone,
        email: siteConfig.contact.email,
        address: { ...DIRECCION },
        geo: { '@type': 'GeoCoordinates', latitude: UBICACION.lat, longitude: UBICACION.lng },
        priceRange: '$$',
        openingHoursSpecification: horarioSchema(),
        logo: { '@type': 'ImageObject', url: 'https://narbossalon.com/images/brand/logo_narbos.webp' },
        sameAs: siteConfig.socialLinks.filter(red => red.name !== 'WhatsApp').map(red => red.url)
    };
}

/**
 * Completa cada `BeautySalon` del JSON-LD con los datos del negocio, y alinea la dirección
 * de los `Organization` que la repiten.
 * @returns {number} Cuántos nodos ha tocado.
 */
function unificarNegocio(document) {
    const negocio = datosDelNegocio();
    let tocados = 0;
    // `@id` que traía cada nodo del negocio antes de unificarlo: las referencias a ellos
    // (un `mainEntity` que apuntaba a `.../servicios/barberia/#organization`) se quedaban
    // colgando al pasar el nodo a ORG_ID.
    const idsSustituidos = new Set();

    for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
        let datos;
        try {
            datos = JSON.parse(script.textContent);
        } catch {
            continue; // Lo reporta checkBreadcrumbs.
        }
        let cambiado = false;
        const recorrer = nodo => {
            if (Array.isArray(nodo)) return nodo.forEach(recorrer);
            if (!nodo || typeof nodo !== 'object') return;
            const tipos = [].concat(nodo['@type']);
            if (tipos.some(tipo => TIPOS_NEGOCIO.includes(tipo))) {
                if (nodo['@id'] && nodo['@id'] !== ORG_ID) idsSustituidos.add(nodo['@id']);
                Object.assign(nodo, structuredClone(negocio));
                cambiado = true;
                tocados++;
            } else if (esPublisherDelSalon(nodo)) {
                // El publisher de los artículos: se le corrigen la dirección (algunos la
                // repetían con «Cajica») y el logo (la plantilla citaba uno que no existe);
                // el resto del nodo es el de un publisher.
                if (nodo.address) nodo.address = { ...DIRECCION };
                nodo.logo = structuredClone(negocio.logo);
                cambiado = true;
                tocados++;
            }
            Object.values(nodo).forEach(recorrer);
        };
        recorrer(datos);
        if (cambiado) script.textContent = JSON.stringify(datos, null, 2);
    }

    // Referencias a los `@id` sustituidos, y el negocio en las páginas que lo citan sin
    // definirlo: Google no sigue un `@id` a otra página, así que un `provider` que solo
    // apunta a ORG_ID dejaba el servicio sin proveedor.
    let definido = false;
    let citado = false;
    for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
        let datos;
        try { datos = JSON.parse(script.textContent); } catch { continue; }
        let cambiado = false;
        const recorrer = nodo => {
            if (Array.isArray(nodo)) return nodo.forEach(recorrer);
            if (!nodo || typeof nodo !== 'object') return;
            if (nodo['@id'] === ORG_ID && Object.keys(nodo).length > 1) definido = true;
            if (Object.keys(nodo).length === 1 && idsSustituidos.has(nodo['@id'])) {
                nodo['@id'] = ORG_ID;
                cambiado = true;
            }
            if (Object.keys(nodo).length === 1 && nodo['@id'] === ORG_ID) citado = true;
            Object.values(nodo).forEach(recorrer);
        };
        recorrer(datos);
        if (cambiado) script.textContent = JSON.stringify(datos, null, 2);
    }
    if (citado && !definido) {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BeautySalon', ...negocio }, null, 2);
        document.head.appendChild(script);
        tocados++;
    }
    return tocados;
}

/**
 * Contenedores de las FAQ visibles. Son cuatro ids por historia, no por diseño: las
 * páginas de servicio usan `faq`, los artículos `article-faq`, y hay un artículo y el
 * índice del blog con el suyo propio.
 */
const FAQ_CONTENEDORES = '#faq, #article-faq, #preguntas-frecuentes, #blog-faq';

const limpiarTexto = texto => texto.replace(/\s+/g, ' ').trim();

/**
 * Lee las preguntas y respuestas tal como las ve el visitante.
 * @returns {{pregunta: string, respuesta: string, animable: boolean}[]}
 */
function leerFaqVisible(document) {
    const vistas = new Set();
    const faq = [];

    for (const contenedor of document.querySelectorAll(FAQ_CONTENEDORES)) {
        for (const details of contenedor.querySelectorAll('details')) {
            if (vistas.has(details)) continue; // hay contenedores anidados
            vistas.add(details);

            const summary = details.querySelector('summary');
            const respuesta = [...details.children]
                .filter(hijo => hijo !== summary)
                .map(hijo => hijo.textContent)
                .join(' ');
            faq.push({
                pregunta: limpiarTexto(summary.textContent),
                respuesta: limpiarTexto(respuesta),
                animable: Boolean(details.querySelector('.faq-content'))
            });
        }
    }
    return faq;
}

/**
 * Busca los nodos de un tipo en el JSON-LD de la página, estén en la raíz, en un array o
 * en `@graph`. Devuelve también el script y los datos completos, para poder modificar el
 * nodo y volver a serializar el bloque sin tocar el resto.
 * @param {Document} document
 * @param {string} tipo - `FAQPage`, `BreadcrumbList`…
 * @returns {{script: Element, datos: Object, nodo: Object}[]}
 */
function buscarNodosJsonLd(document, tipo) {
    const encontrados = [];
    for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
        let datos;
        try {
            datos = JSON.parse(script.textContent);
        } catch {
            continue; // Lo reporta checkBreadcrumbs.
        }
        const recorrer = nodo => {
            if (Array.isArray(nodo)) return nodo.forEach(recorrer);
            if (!nodo || typeof nodo !== 'object') return;
            const tipos = [].concat(nodo['@type']);
            if (tipos.includes(tipo)) encontrados.push({ script, datos, nodo });
            Object.values(nodo).forEach(recorrer);
        };
        recorrer(datos);
    }
    return encontrados;
}

/**
 * Genera las preguntas del `FAQPage` a partir de la FAQ visible.
 *
 * El marcado estaba escrito a mano en cada página y se había separado de lo que se ve:
 * preguntas redactadas de otra forma, respuestas antiguas, en manicure siete desajustes.
 * Google pide que el marcado de una FAQ repita lo que ve el visitante, así que se
 * reconstruye en el build desde el propio HTML y ya no puede desviarse. Solo se
 * sustituye `mainEntity`; el resto del nodo (`@id`, `name`, su sitio en el `@graph`) se
 * respeta. Las respuestas van en texto plano: los enlaces de la versión visible se
 * quedan en la página.
 *
 * También vigila que cada pregunta lleve su `.faq-content`: sin él, `FAQAccordion` no
 * tiene qué animar. Así estuvieron muertas las seis de color-tinturas.
 *
 * @returns {string[]} Un mensaje por problema; vacío si todo encaja.
 */
function sincronizarFaqPage(document, pagePath) {
    const visible = leerFaqVisible(document);
    const marcados = buscarNodosJsonLd(document, 'FAQPage');
    if (visible.length === 0 && marcados.length === 0) return [];

    if (marcados.length > 1) return [`${pagePath}: ${marcados.length} nodos FAQPage`];
    if (visible.length === 0) return [`${pagePath}: FAQPage sin FAQ visible`];

    const issues = visible
        .filter(item => !item.animable)
        .map(item => `${pagePath}: «${item.pregunta}» no tiene .faq-content`);

    const preguntas = visible.map(({ pregunta, respuesta }) => ({
        '@type': 'Question',
        name: pregunta,
        acceptedAnswer: { '@type': 'Answer', text: respuesta }
    }));

    // Seis páginas de servicio mostraban su FAQ sin marcado: se les crea el bloque.
    if (marcados.length === 0) {
        const script = document.createElement('script');
        script.setAttribute('type', 'application/ld+json');
        script.textContent = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: preguntas
        }, null, 2);
        document.head.appendChild(script);
        return issues;
    }

    const { script, datos, nodo } = marcados[0];
    nodo.mainEntity = preguntas;
    script.textContent = JSON.stringify(datos, null, 2);
    return issues;
}

/**
 * Pinta la marquesina de opiniones con las reseñas reales del build. Antes cada página
 * traía una tarjeta escrita a mano como respaldo para el rastreador, y era una reseña
 * que no existe en la ficha de Google.
 */
function injectReviewsMarquee(document) {
    const track = document.querySelector('.marquee-track');
    const reviews = googleReviews.reviews || [];
    if (!track || reviews.length === 0) return;

    track.innerHTML = reviews.map(reviewCardHTML).join('');
}

const IMAGEN_GRANDE = 'max-image-preview:large';

/**
 * Autoriza a Google a enseñar la imagen de la página a tamaño grande.
 *
 * Sin esta directiva Google usa como mucho una miniatura, y Discover casi no muestra
 * tarjetas sin imagen grande: la propiedad llevaba tres meses a cero clics y cero
 * impresiones (línea base del 7 de agosto al 6 de noviembre de 2026). Se pone en el
 * build y no en cada HTML para que las páginas nuevas de las plantillas la lleven sin
 * acordarse. Si la página ya trae una meta robots se amplía su content en vez de
 * añadir otra, y las `noindex` se dejan como están, porque ahí no aporta nada.
 */
function permitirImagenGrande(document) {
    const meta = document.querySelector('meta[name="robots"]');

    if (!meta) {
        const nueva = document.createElement('meta');
        nueva.name = 'robots';
        nueva.content = IMAGEN_GRANDE;
        document.head.appendChild(nueva);
        return;
    }

    const content = meta.getAttribute('content') || '';
    if (/noindex/i.test(content) || content.includes(IMAGEN_GRANDE)) return;
    meta.setAttribute('content', content.trim() ? `${content}, ${IMAGEN_GRANDE}` : IMAGEN_GRANDE);
}

/** El importe de un `Offer` del JSON-LD: `price` si es fijo, `minPrice` si es «Desde». */
const OFFER_PRECIO_RE = /"(?:price|minPrice)"\s*:\s*"(\d+)"/g;

/**
 * Un precio solo con sus cifras: '$120.000' en `masterPrices` y "120000" en el JSON-LD
 * son el mismo precio escrito de dos formas.
 */
const aDigitos = texto => texto.replace(/\D/g, '');

/**
 * Sustituye cada `{{precio:ruta}}` de los `Offer` escritos a mano por la cifra de
 * `masterPrices`, y rechaza los que siguen trayendo el número a mano.
 *
 * `checkPreciosMarcado` solo puede comprobar que el número exista en la lista, porque
 * en el JSON-LD no hay nada que diga de qué servicio es: si el masaje relajante sube y
 * el `Offer` se queda en la cifra vieja, que coincide con la de otro servicio, pasa.
 * Con la ruta escrita en el propio `Offer`, el precio publicado es el de ese servicio
 * por construcción. Se mira el HTML tal como llega del repo: los catálogos de
 * peluquería se inyectan después, ya con su cifra, desde los mismos datos.
 *
 * @returns {{ html: string, issues: string[] }}
 */
function resolverPreciosOffer(html, pagePath) {
    const issues = [...html.matchAll(OFFER_PRECIO_RE)].map(([, precio]) =>
        `${pagePath}: Offer con price "${precio}" escrito a mano; usa "{{precio:ruta}}"`
    );

    const resuelto = html.replace(/\{\{precio:([\w.]+)\}\}/g, (token, ruta) => {
        const precio = precioMaestro(ruta);
        if (typeof precio === 'string') return aDigitos(precio);
        issues.push(`${pagePath}: ${token} no existe en masterPrices`);
        return token;
    });

    return { html: resuelto, issues };
}

async function processPage(pageConfig) {
    const fullPath = path.join(DIST_DIR, pageConfig.path);
    if (!fs.existsSync(fullPath)) return;

    const { html: conPrecios, issues: precioIssues } = resolverPreciosOffer(
        fs.readFileSync(fullPath, 'utf8'), pageConfig.path
    );
    const { html: conAnios, aMano } = resolverAnios(conPrecios);
    const aniosIssues = aMano.map(frase => `${pageConfig.path}: «${frase}» escrito a mano; usa {{anios_experiencia}}`);
    const { html, aMano: mapsAMano } = resolverMaps(conAnios);
    const mapsIssues = mapsAMano.map(url => `${pageConfig.path}: ${url.slice(0, 60)}… escrito a mano; usa {{maps_enlace}} o {{maps_mapa}}`);
    const dom = new JSDOM(html);
    const { document } = dom.window;

    // Entorno global para componentes JSDOM
    global.document = document;
    global.window = dom.window;
    global.HTMLElement = dom.window.HTMLElement;

    const prefix = getRelativePrefix(pageConfig.path);

    // Antes de unificarNegocio, que rellena estos mismos campos.
    const negocioIssues = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(script => {
        try {
            return camposAMano(JSON.parse(script.textContent)).map(campo => `${pageConfig.path}: «${campo}» del salón escrito a mano; bórralo`);
        } catch {
            return []; // Lo reporta checkBreadcrumbs.
        }
    });

    // Antes del layout: aquí solo están los enlaces que trae escritos la página.
    const whatsappIssues = [...document.querySelectorAll('a[href*="wa.me"], a[href*="api.whatsapp.com"]')]
        .map(enlace => `${pageConfig.path}: «${enlace.textContent.trim()}» lleva el enlace a mano; usa data-whatsapp="mensaje"`);
    enlazarWhatsApp(document);

    // Inyección de Layout Base
    const navbar = document.getElementById('navbar-root');
    const footer = document.getElementById('footer-root');
    if (navbar) navbar.innerHTML = getNavbarHTML(prefix, pageConfig.isHome);
    if (footer) footer.innerHTML = getFooterHTML(prefix);
    
    if (pageConfig.isHome) {
        const modals = document.getElementById('modals-root');
        if (modals) modals.innerHTML = getHomeModalsHTML();
    }

    injectHero(document, pageConfig.key, prefix);
    injectHeroBadges(document, pageConfig.key);
    injectBreadcrumbs(document, pageConfig.path, prefix);
    injectServices(document, pageConfig.key, prefix);
    injectCarta(document, pageConfig.key);
    const videoIssue = injectVideoSection(document, pageConfig.key, pageConfig.path, prefix);
    const catalogIssue = injectOfferCatalog(document, pageConfig.key, pageConfig.path);
    const faqIssues = sincronizarFaqPage(document, pageConfig.path);
    unificarNegocio(document);
    injectArticles(document, pageConfig.key, prefix);
    injectReviewsMarquee(document);
    injectSEO(document, pageConfig.key, pageConfig.path);
    sincronizarMetadatosSociales(document, pageConfig.path);
    permitirImagenGrande(document);
    precargarLogo(document);
    ordenarHead(document);

    fs.writeFileSync(fullPath, dom.serialize(), 'utf8');

    return { videoIssue, catalogIssue, faqIssues, precioIssues, whatsappIssues, aniosIssues, negocioIssues, mapsIssues, breadcrumbIssues: checkBreadcrumbs(document, pageConfig.path) };
}


/**
 * Resuelve una URL del sitio al fichero que la serviría en dist, replicando el
 * .htaccess: una ruta con barra final busca su index.html y una sin barra final
 * busca el .html homónimo.
 */
function resolveUrlToFile(url) {
    const route = url.slice(SITE_URL.length).split(/[?#]/)[0];
    const clean = route.replace(/^\//, '');
    if (clean === '') return path.join(DIST_DIR, 'index.html');
    return clean.endsWith('/')
        ? path.join(DIST_DIR, clean, 'index.html')
        : path.join(DIST_DIR, `${clean}.html`);
}

/**
 * El 403 de /servicios/ nació así: la página se retiró al crear los hubs de
 * categoría, pero cuatro BreadcrumbList siguieron declarándola como nivel
 * intermedio. Google los siguió durante meses hacia un directorio sin
 * index.html, y un 403 lo reintenta en vez de descartarlo.
 *
 * Un breadcrumb es una promesa de que cada nivel es una página real. Aquí se
 * comprueba contra dist, que es lo que se publica.
 *
 * @returns {string[]} Un mensaje por cada nivel que no resuelve a un fichero.
 */
function checkBreadcrumbs(document, pagePath) {
    const issues = [];

    for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
        let parsed;
        try {
            parsed = JSON.parse(script.textContent);
        } catch {
            issues.push(`${pagePath}: un bloque JSON-LD no parsea`);
            continue;
        }

        const nodes = parsed['@graph'] ?? (Array.isArray(parsed) ? parsed : [parsed]);
        for (const node of nodes) {
            if (node?.['@type'] !== 'BreadcrumbList') continue;
            for (const { item, name } of node.itemListElement ?? []) {
                if (typeof item !== 'string' || !item.startsWith(SITE_URL)) continue;
                if (fs.existsSync(resolveUrlToFile(item))) continue;
                issues.push(`${pagePath}: el nivel «${name}» apunta a ${item}, que no existe en dist`);
            }
        }
    }

    return issues;
}

/**
 * Orquestador principal de SSG.
 */
const JSON_LD_RE = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;

/**
 * Recorre los HTML publicados y entrega cada uno ya leído.
 *
 * Las guardas comprueban cosas distintas pero todas sobre lo mismo: lo que acaba en
 * dist, y no las páginas de `pagesData`, porque un fallo puede vivir en cualquiera de
 * las 47. Cada una traía su propio `walk` recursivo idéntico.
 *
 * @param {(relPath: string, html: string) => void} visitar
 */
function forEachDistFile(ext, visitar) {
    const walk = dir => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) { walk(full); continue; }
            if (!entry.name.endsWith(ext)) continue;
            visitar(path.relative(DIST_DIR, full), fs.readFileSync(full, 'utf8'));
        }
    };
    walk(DIST_DIR);
}

function forEachDistPage(visitar) {
    forEachDistFile('.html', visitar);
}

/**
 * Aborta si vuelven las dos combinaciones de color que Lighthouse marcó por
 * contraste insuficiente.
 *
 * `text-brand-gray-dark/60` sobre blanco da 3.40 y `text-red-500` sobre `bg-gray-50`
 * da 3.60; AA pide 4.5 para texto normal. Se cambiaron por `/80` (5.86) y
 * `text-brand-red` (9.58). Las dos venían copiadas en varios ficheros —el conteo de
 * opiniones estaba en la home, en nosotros, en el badge del hero de las veinte
 * páginas y en el legal del formulario—, así que reaparecen con facilidad al copiar
 * un bloque existente.
 *
 * No es un auditor de contraste: solo impide que vuelvan estas dos. El `<svg>` de
 * `cabello-sabana-*` se queda en `text-red-500` a propósito, porque como icono le
 * basta con 3:1 y da 3.76.
 */
function checkContrasteConocido() {
    const COMBINACIONES = [
        { clase: 'text-brand-gray-dark/60', ratio: '3.40', alternativa: 'text-brand-gray-dark/80' },
        { clase: 'text-red-500', ratio: '3.60', alternativa: 'text-brand-red' }
    ];
    const issues = [];

    forEachDistPage((relPath, html) => {
        for (const { clase, ratio, alternativa } of COMBINACIONES) {
            // El icono del blog es el único uso legítimo que queda de text-red-500.
            const usos = html.split(clase).length - 1;
            const enIconos = clase === 'text-red-500'
                ? (html.match(/<svg[^>]*text-red-500/g) || []).length
                : 0;
            if (usos > enIconos) {
                issues.push(`${relPath} — ${clase} (${ratio}:1, AA pide 4.5) → usar ${alternativa}`);
            }
        }
    });

    return issues;
}

/**
 * Aborta si algún bundle vuelve a consultar un servicio de geo-IP.
 *
 * `_isRegulatedZone` decidía con `freeipapi.com` cuando la zona horaria no era
 * `Europe/*`: mandaba la IP del visitante —dato personal— a un tercero que no
 * figura en la política de cookies, y encima antes de que hubiera consentido nada,
 * que es justo lo que el banner existe para pedir. La zona horaria da la misma
 * respuesta sin salir del dispositivo.
 */
function checkGeoIpLookup() {
    const SERVICIOS = /freeipapi|ipapi\.co|ip-api\.com|ipinfo\.io|geolocation-db|geoplugin/;
    const issues = [];

    forEachDistFile('.js', (relPath, js) => {
        if (SERVICIOS.test(js)) issues.push(relPath);
    });

    return issues;
}

/**
 * Aborta si un HTML vuelve a cargar por su cuenta Clarity o Google Analytics.
 *
 * Clarity iba incrustado en el `<head>` de 49 archivos y grababa a los visitantes europeos
 * antes de que eligieran, y también si rechazaban. Solo `AnalyticsService` los carga, y
 * solo cuando `CookieConsentService` lo permite.
 */
function checkAnaliticaIncrustada() {
    const issues = [];

    forEachDistPage((relPath, html) => {
        if (/clarity\.ms|googletagmanager\.com/.test(html)) issues.push(relPath);
    });

    return issues;
}

/**
 * Aborta si el banner de cookies vuelve a depender de un CDN, o si el fichero que
 * el bundle pide no está publicado.
 *
 * La librería se servía desde `cdn.jsdelivr.net/gh/...`, que resuelve un tag de git:
 * a diferencia de un tarball de npm, un tag se puede mover, así que el script que
 * pedía consentimiento en las 47 páginas podía cambiar de contenido sin que nadie
 * tocara el repo. Ahora vive en `vendor/` (ver su README) y no sale del dominio.
 *
 * La segunda comprobación es la que de verdad importa: si el fichero falta —una
 * versión que sube en el código y no en `vendor/`—, el banner no aparece y el sitio
 * deja de cumplir en la UE sin un solo error visible. Se recorren los bundles de
 * dist y no el fuente, porque es el JS ya empaquetado el que el navegador ejecuta.
 */
function checkVendoredConsent() {
    const issues = [];
    const RUTA_VENDOR = /vendor\/cookieconsent\/cookieconsent-[\d.]+\.(?:umd\.js|css)/g;
    const pedidas = new Set();

    forEachDistFile('.js', (relPath, js) => {
        if (js.includes('cookieconsent') && /cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com/.test(js)) {
            issues.push(`${relPath} — vuelve a pedir la librería a un CDN`);
        }
        for (const ruta of js.match(RUTA_VENDOR) || []) pedidas.add(ruta);
    });

    if (pedidas.size === 0) {
        issues.push('ningún bundle referencia vendor/cookieconsent — el banner no se cargaría');
    }

    for (const ruta of pedidas) {
        if (!fs.existsSync(path.join(DIST_DIR, ruta))) {
            issues.push(`${ruta} — referenciada por el bundle pero ausente de dist`);
        }
    }

    return issues;
}

/**
 * Aborta si un HTML vuelve a pedir código a un CDN, o si pide un fichero de `vendor/`
 * que no está en dist.
 *
 * GLightbox venía de jsdelivr en las páginas con galería: un origen ajeno que recibía la
 * IP de cada visitante y podía ejecutar lo que quisiera en la web. Vive en `vendor/`, y
 * si faltara, cada foto se abriría suelta en la pestaña sin que nada avisara.
 *
 * Lo mismo con animate.css, que venía de cdnjs. Las cinco animaciones que
 * el sitio usa viven ahora en `css/input.css` y viajan dentro de styles.css: una
 * etiqueta nueva reintroduciría un origen externo entero —DNS, TCP y TLS— para
 * servir un CSS que ya está descargado. Se comprueba sobre dist, y no sobre las
 * páginas de pagesData, porque el CDN estaba en las 47 y no solo en las plantilladas.
 */
function checkExternalCdn() {
    const issues = [];

    forEachDistPage((relPath, html) => {
        const cdn = html.match(/cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|unpkg\.com/);
        if (cdn) issues.push(`${relPath} — pide algo a ${cdn[0]}`);

        for (const [, ruta] of html.matchAll(/(?:src|href)="[^"]*?(vendor\/[^"?#]+)/g)) {
            if (!fs.existsSync(path.join(DIST_DIR, ruta))) issues.push(`${relPath} — ${ruta} no está en dist`);
        }
    });

    return issues;
}

/**
 * Aborta si el NAP vuelve a separarse: la dirección del pie (`siteConfig`) distinta de
 * la del schema, la dirección escrita de otra forma en cualquier página, o un nodo del
 * negocio con otro `@id` u otro teléfono.
 *
 * El 2026-09-27 había 31 «Chía - Cajica» sin tilde en 25 páginas y tres `@id` para el
 * mismo salón. La ficha de Google es la referencia, y una dirección escrita de dos formas
 * es justo lo que resta coherencia a la señal de negocio local.
 */
function checkNap() {
    const issues = [];

    const VARIANTE_RE = /Km 2 vía Chía - Cajic[^\s<",.;:)]*/g;
    forEachDistPage((relPath, html) => {
        for (const [variante] of html.matchAll(VARIANTE_RE)) {
            if (variante !== 'Km 2 vía Chía - Cajicá') {
                issues.push(`${relPath}: la dirección dice «${variante}»`);
            }
        }
        for (const [, json] of html.matchAll(JSON_LD_RE)) {
            let parsed;
            try {
                parsed = JSON.parse(json);
            } catch {
                continue; // Lo reporta checkFechasSchema.
            }
            const recorrer = nodo => {
                if (Array.isArray(nodo)) return nodo.forEach(recorrer);
                if (!nodo || typeof nodo !== 'object') return;
                const tipos = [].concat(nodo['@type']);
                if (tipos.some(tipo => TIPOS_NEGOCIO.includes(tipo))) {
                    if (nodo['@id'] !== ORG_ID) issues.push(`${relPath}: negocio con @id «${nodo['@id']}»`);
                    if (nodo.telephone !== siteConfig.contact.phone) issues.push(`${relPath}: negocio con teléfono «${nodo.telephone}»`);
                }
                Object.values(nodo).forEach(recorrer);
            };
            recorrer(parsed);
        }
    });

    return [...new Set(issues)];
}

/**
 * Aborta si alguna fecha publicada en el schema no es un ISO 8601 completo con zona horaria.
 *
 * Search Console avisó de las dos caras del mismo dato —«falta la zona horaria» y
 * «el valor de fecha y hora no es válido»— por un `uploadDate` que era solo el día.
 * Es el tercer desfase de estas fechas: antes fueron redondeos a las 08:00 y dos días
 * de más en `ImN8W2AXEJI`. `sync-video-dates.js` mantiene al día el catálogo, pero no
 * alcanza a los `VideoObject` escritos a mano, que es donde siempre se ha torcido.
 *
 * Se recorre dist entero, y no las páginas de `pagesData`, por lo mismo que el CDN:
 * un JSON-LD puede vivir en cualquiera de las 47.
 *
 * Vigila también las fechas de los artículos: la Prueba de resultados enriquecidos daba
 * el mismo aviso en `datePublished`, que 16 de 23 artículos publicaban como solo el
 * día, y ocho no declaraban `dateModified`.
 */
/**
 * Referencias rotas dentro del JSON-LD de cada página publicada: un `{"@id": …}` que no
 * apunta a ningún nodo de la misma página (Google no lo sigue a otra) y las imágenes del
 * propio dominio que no existen. Las dos pasaban en silencio: logos de publisher a un
 * fichero borrado, imágenes de BlogPosting con espacios en el nombre, un `mainEntity` a
 * un `@id` que la unificación del negocio había retirado.
 */
function checkReferenciasSchema() {
    const CLAVES_DE_IMAGEN = new Set(['image', 'thumbnailUrl', 'logo', 'contentUrl', 'url']);
    const issues = [];

    forEachDistPage((relPath, html) => {
        const definidos = new Set();
        const citados = [];
        const imagenes = [];
        const recorrer = (nodo, clave) => {
            if (Array.isArray(nodo)) return nodo.forEach(hijo => recorrer(hijo, clave));
            if (typeof nodo === 'string') {
                if (CLAVES_DE_IMAGEN.has(clave) && nodo.startsWith(`${SITE_URL}/`) && /\.(webp|jpe?g|png|svg)$/i.test(nodo)) imagenes.push(nodo);
                return;
            }
            if (!nodo || typeof nodo !== 'object') return;
            const claves = Object.keys(nodo);
            if (nodo['@id'] && claves.length > 1) definidos.add(nodo['@id']);
            if (nodo['@id'] && claves.length === 1) citados.push(nodo['@id']);
            for (const [k, v] of Object.entries(nodo)) recorrer(v, k);
        };
        for (const [, json] of html.matchAll(JSON_LD_RE)) {
            try { recorrer(JSON.parse(json)); } catch { /* Lo reporta checkFechasSchema. */ }
        }
        for (const id of new Set(citados)) {
            if (!definidos.has(id)) issues.push(`${relPath}: referencia a ${id}, que la página no define`);
        }
        for (const url of new Set(imagenes)) {
            if (!fs.existsSync(path.join(DIST_DIR, decodeURI(url.slice(SITE_URL.length + 1))))) {
                issues.push(`${relPath}: el JSON-LD cita ${url}, que no existe en dist`);
            }
        }
    });

    return issues;
}

function checkFechasSchema() {
    const ISO_CON_OFFSET = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/;
    const CLAVES_DE_FECHA = new Set(['uploadDate', 'datePublished', 'dateModified']);
    const issues = [];

    // Las fechas aparecen anidadas a distinta profundidad: `uploadDate` suelto en las
    // fichas de servicio y dentro de cada `ListItem` del `ItemList` de la home, las de
    // los artículos en el `BlogPosting` de su `@graph`.
    const recorrer = (nodo, onFecha, onNodo) => {
        if (Array.isArray(nodo)) { nodo.forEach(hijo => recorrer(hijo, onFecha, onNodo)); return; }
        if (!nodo || typeof nodo !== 'object') return;
        onNodo(nodo);
        for (const [clave, valor] of Object.entries(nodo)) {
            if (CLAVES_DE_FECHA.has(clave)) onFecha(clave, valor);
            else recorrer(valor, onFecha, onNodo);
        }
    };

    forEachDistPage((relPath, html) => {
        for (const [, json] of html.matchAll(JSON_LD_RE)) {
            let parsed;
            try {
                parsed = JSON.parse(json);
            } catch {
                // `checkBreadcrumbs` ya reporta el JSON-LD que no parsea, y solo
                // recorre las páginas de pagesData: aquí se avisa de las demás.
                issues.push(`${relPath}: un bloque JSON-LD no parsea`);
                continue;
            }

            recorrer(parsed, (clave, fecha) => {
                if (typeof fecha !== 'string' || !ISO_CON_OFFSET.test(fecha)) {
                    issues.push(`${relPath}: ${clave} «${fecha}» no es ISO 8601 con zona horaria`);
                }
            }, nodo => {
                // Solo en la página del artículo: el índice del blog lista resúmenes
                // que remiten a ella, sin fecha de modificación propia.
                if (relPath.startsWith('blog/articles/') && nodo['@type'] === 'BlogPosting'
                    && !('dateModified' in nodo)) {
                    issues.push(`${relPath}: BlogPosting sin dateModified`);
                }
            });
        }
    });

    return issues;
}

/**
 * Aborta si una calificación visible o marcada no coincide con la que trajo el sync.
 *
 * El badge del hero pasa de una página a dieciséis, y la calificación es el dato que
 * más caro sale equivocado: contradecir con el JSON-LD lo que el usuario ve escrito es
 * justo lo que Google penaliza. Aquí se comprueba que las tres fuentes —el badge, el
 * `ratingValue` y el `reviewCount`— digan lo mismo que `google-reviews.js`.
 *
 * Así se descubrió que la ficha de maquillaje declaraba 4.9 con 124 opiniones para el
 * mismo `@id` del negocio que el resto del sitio da como 5.0 con 339.
 */
function checkRatingConsistency() {
    const rating = Number(googleReviews.rating).toFixed(1);
    const count = String(googleReviews.userRatingCount);
    const issues = [];

    // Solo el del negocio: `@id` .../#organization. Una ficha puede declarar la
    // calificación de un servicio suelto, que es otra cosa y no se compara.
    const DEL_NEGOCIO = '"@id":\\s*"https:\\/\\/narbossalon\\.com\\/#organization"[\\s\\S]{0,1200}?';

    forEachDistPage((relPath, html) => {
        const comprobar = (re, esperado, que) => {
            for (const [, encontrado] of html.matchAll(re)) {
                if (encontrado !== esperado) {
                    issues.push(`${relPath}: ${que} dice ${encontrado} y el sync trae ${esperado}`);
                }
            }
        };

        comprobar(/data-google-rating[^>]*>([\d.]+)/g, rating, 'el badge');
        comprobar(new RegExp(`${DEL_NEGOCIO}"ratingValue":\\s*"([\\d.]+)"`, 'g'), rating, 'el aggregateRating del negocio');
        comprobar(new RegExp(`${DEL_NEGOCIO}"reviewCount":\\s*"(\\d+)"`, 'g'), count, 'el reviewCount del negocio');
    });

    return issues;
}

/**
 * Aborta si una página con hero se queda sin el badge de reseñas.
 *
 * Es el fallo que se coló en la primera pasada: la inyección se condicionó a que la
 * página tuviera bloque `hero` en `pagesData`, y cuatro fichas que no lo tienen
 * —tratamientos capilares y las tres de uñas y spa— salieron sin badge. Se descubrió
 * a ojo, mirando páginas de una en una, que es justo lo que una guarda evita.
 *
 * `section#inicio` es la definición de «página con hero»: la tienen las veinte y ningún
 * artículo del blog. Si alguna vez hace falta una sin badge, que salte esta guarda y se
 * decida a propósito.
 */
function checkHeroBadges() {
    const issues = [];

    forEachDistPage((relPath, html) => {
        if (!html.includes('id="inicio"')) return;
        if (html.includes('hero-google-rating')) return;
        issues.push(relPath);
    });

    return issues;
}

/**
 * Resuelve una ruta con puntos dentro de `masterPrices`: 'esthetics.corporal.X'.
 */
function precioMaestro(ruta) {
    return ruta.split('.').reduce(
        (nodo, clave) => (nodo == null ? undefined : nodo[clave]),
        masterPrices
    );
}

/**
 * Todos los precios de la lista maestra, en dígitos (ver `aDigitos`).
 */
function catalogoDePrecios() {
    const precios = new Set();
    const recorrer = nodo => {
        if (typeof nodo === 'string') { precios.add(aDigitos(nodo)); return; }
        if (nodo && typeof nodo === 'object') Object.values(nodo).forEach(recorrer);
    };
    recorrer(masterPrices);
    return precios;
}

/**
 * Aborta si un precio visible no coincide con el de `masterPrices` en su ruta.
 *
 * Los artículos del blog no pasan por `pagesData` ni por el SSG: su HTML es estático,
 * así que un precio escrito ahí es una copia que nadie vuelve a mirar.
 * `guia-relajacion` es la página con más tráfico del blog —4.389 impresiones en el
 * trimestre—, o sea que la copia que se queda vieja es justo la que más gente lee.
 *
 * Cada `data-precio` nombra su ruta en la lista maestra, así que aquí la comparación
 * es exacta: o dice lo mismo, o el build nombra los dos valores.
 */
function checkPreciosVisibles() {
    const ETIQUETA_RE = /<span[^>]*data-precio="([^"]+)"[^>]*>([^<]*)<\/span>/g;
    const issues = [];

    forEachDistPage((relPath, html) => {
        for (const [, ruta, visible] of html.matchAll(ETIQUETA_RE)) {
            const esperado = precioMaestro(ruta);

            if (typeof esperado !== 'string') {
                issues.push(`${relPath} — data-precio="${ruta}" no existe en masterPrices`);
                continue;
            }

            if (visible.trim() !== esperado) {
                issues.push(`${relPath} — ${ruta}: dice "${visible.trim()}" y masterPrices tiene "${esperado}"`);
            }
        }
    });

    return issues;
}

/**
 * Aborta si un `Offer` del JSON-LD publica un precio que ya no existe en la lista.
 *
 * En el marcado no hay ruta que seguir —el `Offer` solo trae el número—, así que
 * esto es una comprobación de pertenencia, no de correspondencia: no verifica que
 * cada servicio tenga el suyo, porque dos servicios pueden costar lo mismo. Lo que
 * caza es el caso real: se sube una tarifa en `masterPrices` y el JSON-LD sigue
 * anunciando la vieja, que ya no existe en ningún sitio.
 *
 * Con eso aparecieron los tres precios huérfanos que llevaban publicados desde antes:
 * el `price: "0"` de maquillaje de novias —que declaraba el servicio como gratuito— y
 * el corte y el arreglo de barba, que nunca llegaron a la lista maestra.
 */
function checkPreciosMarcado() {
    const catalogo = catalogoDePrecios();
    const issues = [];

    forEachDistPage((relPath, html) => {
        for (const [, precio] of html.matchAll(OFFER_PRECIO_RE)) {
            if (!catalogo.has(precio)) {
                issues.push(`${relPath} — Offer con price "${precio}", que no está en masterPrices`);
            }
        }
    });

    return issues;
}

/**
 * Aborta si un precio escrito en el texto ya no existe en `masterPrices`.
 *
 * `checkPreciosVisibles` compara con exactitud, pero solo lo que lleva `data-precio`.
 * El resto —meta descriptions, FAQ, artículos del blog, `llms.txt`— eran copias a mano
 * que nadie vigilaba: la página de alisados salió con «$420.000» escrito en siete
 * sitios. Como en los `Offer`, es pertenencia y no correspondencia: caza la tarifa que
 * se cambia en la lista maestra y sigue vieja en el texto.
 *
 * Las cifras que no son tarifas van en EXENTAS con su página, para que cada excepción
 * sea una decisión y no un hueco.
 */
function checkPreciosEnTexto() {
    const PRECIO_RE = /\$\s?(\d{1,3}(?:\.\d{3})+)/g;
    const EXENTAS = new Set([
        // Ticket promedio de las transacciones digitales: un dato del sector, no una tarifa.
        'blog/articles/spa-amor-amistad-chia.html|116641'
    ]);
    const catalogo = catalogoDePrecios();
    const issues = new Set();

    const revisar = (relPath, texto) => {
        for (const [, cifra] of texto.matchAll(PRECIO_RE)) {
            const precio = aDigitos(cifra);
            if (catalogo.has(precio) || EXENTAS.has(`${relPath}|${precio}`)) continue;
            issues.add(`${relPath} — "$${cifra}" no está en masterPrices`);
        }
    };

    forEachDistPage(revisar);
    revisar('llms.txt', fs.readFileSync(path.join(__dirname, '../llms.txt'), 'utf8'));

    return [...issues];
}

/**
 * Aborta si un horario escrito en el texto no es el de la ficha de Google.
 *
 * El footer, el badge y el `openingHoursSpecification` salen del horario sincronizado,
 * pero la portada, contacto, nosotros y varios artículos lo llevan escrito a mano: al
 * cambiarlo en la ficha seguirían anunciando el viejo sin que nada avisara.
 */
function checkHorariosEnTexto() {
    const issues = [];
    const revisar = (relPath, texto) => {
        for (const fallo of revisarHorarios(texto, businessHours).fallos) issues.push(`${relPath} — ${fallo}`);
    };

    forEachDistPage(revisar);
    revisar('llms.txt', fs.readFileSync(path.join(__dirname, '../llms.txt'), 'utf8'));

    return issues;
}

/**
 * Aborta si una página publica unos años de experiencia que no son los de hoy, o un
 * marcador `{{…}}` sin rellenar: la clienta lo leería tal cual.
 */
function checkAniosExperiencia() {
    const issues = [];

    forEachDistPage((relPath, html) => {
        for (const frase of aniosEquivocados(html)) issues.push(`${relPath} — «${frase}»`);
        for (const [marcador] of html.matchAll(/\{\{[\w.:]+\}\}/g)) issues.push(`${relPath} — ${marcador} sin rellenar`);
    });

    return issues;
}

/**
 * Aborta si un enlace de WhatsApp se publica sin destino, con otro número o sin mensaje.
 *
 * El mensaje es lo único que dice de qué página viene cada clienta. Dos enlaces estuvieron
 * sin él hasta el 2026-12-26.
 */
function checkEnlacesWhatsApp() {
    const issues = [];
    const DESTINO = `https://wa.me/${siteConfig.contact.whatsapp}?text=`;

    forEachDistPage((relPath, html) => {
        for (const [etiqueta] of html.matchAll(/<a\s[^>]*(?:data-whatsapp=|wa\.me)[^>]*>/g)) {
            const href = etiqueta.match(/\shref="([^"]*)"/)?.[1] ?? '';
            if (!href.startsWith(DESTINO) || href.length === DESTINO.length) {
                issues.push(`${relPath} — ${href || 'enlace sin destino'}`);
            }
        }
    });

    return issues;
}

/**
 * Aborta si una página se publica sin `<title>`, o si dos comparten el mismo.
 *
 * `injectSEO` compone el title como `metaTitle || hero.title`, así que una entrada de
 * `pagesData` escrita con otras claves deja las dos ramas en `undefined` y el title se
 * escribe vacío. Pasó en dos páginas y nadie lo vio en meses: en el navegador se ven
 * perfectas, el fallo solo está en el `<head>`. `tratamientos-capilares` usaba `title`
 * y `description` sueltos y acabó en la posición 45 con 90 impresiones;
 * `unas-acrilicas-gel` no tenía ninguna de las dos.
 *
 * El duplicado se vigila por lo contrario: la home y el hub de peluquería abrían los
 * dos por «Peluquería … Chía», Google se quedaba con la home y mandaba al hub a la
 * página 2 de resultados. Dos páginas con el mismo title compiten entre ellas.
 *
 * Las páginas legales y el 404 quedan fuera: no se indexan y su title da igual.
 */
function checkTitles() {
    const EXENTAS = /^(404\.html|legal\/)/;
    const issues = [];
    const vistos = new Map();

    forEachDistPage((relPath, html) => {
        if (EXENTAS.test(relPath)) return;

        const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [, ''])[1].trim();

        if (!title) {
            issues.push(`${relPath} — se publica sin <title>; revisa que su entrada de pagesData use metaTitle`);
            return;
        }

        if (vistos.has(title)) {
            issues.push(`${relPath} — mismo title que ${vistos.get(title)}: "${title}"`);
            return;
        }

        vistos.set(title, relPath);
    });

    return issues;
}

/**
 * Aborta si una página indexable se publica sin sus etiquetas de Open Graph o Twitter.
 *
 * `sincronizarMetadatosSociales` compone og:title, og:description y sus dos gemelas de
 * Twitter desde el title y la description finales, pero el resto —la url canónica, la
 * imagen y el tipo de tarjeta— vive en el HTML de cada página y el SSG no puede
 * inventárselo. Nadie lo vigilaba: `nosotros` y `contacto` llevaban publicándose sin
 * bloque de Twitter entero, y al no tener `twitter:card` se comparten con miniatura
 * pequeña en vez de imagen grande. En la página no se nota; solo al pegar el enlace.
 *
 * Las mismas exentas que `checkTitles`: las legales y el 404 no se comparten.
 */
function checkMetadatosSociales() {
    const EXENTAS = /^(404\.html|legal\/)/;
    const REQUERIDAS = [
        'og:title', 'og:description', 'og:image', 'og:url',
        'twitter:card', 'twitter:title', 'twitter:description', 'twitter:image'
    ];
    const issues = [];

    forEachDistPage((relPath, html) => {
        if (EXENTAS.test(relPath)) return;

        const faltan = REQUERIDAS.filter(
            propiedad => !new RegExp(`property=["']${propiedad}["']`).test(html)
        );

        if (faltan.length) {
            issues.push(`${relPath} — sin ${faltan.join(', ')}`);
        }
    });

    return issues;
}

/**
 * Aborta si una entrada de `pagesData` no declara `metaTitle` y `metaDescription`.
 *
 * `injectSEO` compone el title como `metaTitle || hero.title` y la description como
 * `metaDescription || hero.subtitle`, así que una entrada sin esas claves publica su
 * hero como metadatos de SEO sin que nadie lo vea: en la página se lee como el
 * titular que es, y el fallo solo está en el fragmento de Google. Eran cuatro de
 * veinte, y entre ellas el hub de barbería, que con 1.518 impresiones anunciaba «El
 * espacio que mereces para cuidar tu imagen» —ni Chía, ni Cajicá, ni el servicio—.
 *
 * Es el mismo fallo que dejó a `tratamientos-capilares` sin `<title>`: entradas
 * escritas con otra forma que el resto. `checkTitles` caza el title vacío una vez
 * publicado; esta caza la causa antes, y cubre también la description, que nunca
 * queda vacía porque el hero siempre tiene subtítulo.
 */
function checkMetadatosPagesData() {
    return Object.entries(pagesData)
        .filter(([, config]) => !config.metaTitle || !config.metaDescription)
        .map(([clave, config]) => {
            const faltan = [
                !config.metaTitle && 'metaTitle',
                !config.metaDescription && 'metaDescription'
            ].filter(Boolean);
            return `pagesData['${clave}'] — sin ${faltan.join(' ni ')}`;
        });
}

/**
 * Aborta si el sitemap anuncia una URL que no se puede indexar.
 *
 * Son dos promesas contradictorias en la misma corrida: el sitemap dice «indexa esto»
 * y la página responde `noindex`, o directamente no existe. `limpieza-facial` llevaba
 * meses así —es un sello de redirección hacia `spa-facial-integral`, con noindex,
 * canónica y meta refresh— y Search Console lo reportaba como «Excluida por una
 * etiqueta noindex» sin que nadie atara el cabo.
 *
 * Se mira contra dist y con el mismo `resolveUrlToFile` que usan los breadcrumbs,
 * porque lo que cuenta es lo que se publica, no lo que dice el generador.
 */
function checkSitemapIndexable() {
    const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
    if (!fs.existsSync(sitemapPath)) return ['no se generó dist/sitemap.xml'];

    const xml = fs.readFileSync(sitemapPath, 'utf8');
    const issues = [];

    for (const [, loc] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
        const fichero = resolveUrlToFile(loc);

        if (!fs.existsSync(fichero)) {
            issues.push(`${loc} — está en el sitemap y no existe en dist`);
            continue;
        }

        const html = fs.readFileSync(fichero, 'utf8');
        if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) {
            issues.push(`${loc} — está en el sitemap y la página lleva noindex`);
        }
    }

    return issues;
}

/**
 * Aborta si una URL del sitemap se publica sin `max-image-preview:large`.
 *
 * La pone `permitirImagenGrande` en el build; esta guarda vigila que ninguna página
 * se quede fuera de esa pasada, que es lo que la sacaría de Discover sin avisar.
 */
function checkImagenGrande() {
    const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
    if (!fs.existsSync(sitemapPath)) return ['no se generó dist/sitemap.xml'];

    const xml = fs.readFileSync(sitemapPath, 'utf8');
    const issues = [];

    for (const [, loc] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
        const fichero = resolveUrlToFile(loc);
        if (!fs.existsSync(fichero)) continue; // ya lo reporta checkSitemapIndexable

        const meta = fs.readFileSync(fichero, 'utf8').match(/<meta[^>]+name=["']robots["'][^>]*>/i);
        if (!meta || !meta[0].includes(IMAGEN_GRANDE)) {
            issues.push(`${loc} — sin meta robots ${IMAGEN_GRANDE}`);
        }
    }

    return issues;
}

/**
 * Aborta si una canónica apunta a una URL que no existe en dist.
 *
 * La canónica es la señal con la que Google decide qué URL indexar, así que apuntarla
 * a algo que el servidor no sirve es el peor sitio donde tener este fallo. Pasó:
 * `injectSEO` le ponía barra final a todas las rutas y las 14 páginas hoja acabaron
 * declarando `/contacto/` en vez de `/contacto`. Search Console lo reportó durante
 * tres meses como «Error de servidor (5xx)» y nadie ató el cabo, porque el síntoma
 * sale en el informe de cobertura y la causa estaba en el generador.
 */
function checkCanonicalResuelve() {
    const issues = [];

    forEachDistPage((relPath, html) => {
        const m = html.match(/rel=["\']canonical["\'][^>]*href=["\']([^"\']+)["\']/i);
        if (!m) return;

        const url = m[1];
        if (!url.startsWith(SITE_URL)) {
            issues.push(`${relPath} — canónica fuera del sitio: ${url}`);
            return;
        }

        // La raíz sin barra es válida: la sirve el index.html de dist.
        if (url === SITE_URL || url === `${SITE_URL}/`) return;

        if (!fs.existsSync(resolveUrlToFile(url))) {
            issues.push(`${relPath} — canónica a ${url}, que no existe en dist`);
        }
    });

    return issues;
}

/**
 * Aborta si alguna página declara su codificación fuera de los primeros 1024 bytes.
 *
 * Es el límite que lee el navegador antes de decidir la codificación: más allá,
 * adivina y reinicia el parseo del documento. `adelantarCharset` lo coloca el primero,
 * así que esta guarda vigila que nada vuelva a colarse por delante —un script nuevo
 * arriba del `<head>`, por ejemplo, que es justo como pasó con Clarity—.
 */
function checkCharsetTemprano() {
    const LIMITE = 1024;
    const issues = [];

    forEachDistPage((relPath, html) => {
        const pos = html.toLowerCase().indexOf('charset');
        if (pos < 0) {
            issues.push(`${relPath} — no declara charset`);
        } else if (pos >= LIMITE) {
            issues.push(`${relPath} — declara charset en el byte ${pos}, pasado el límite de ${LIMITE}`);
        }
    });

    return issues;
}

/**
 * Aborta si una pista de `preload` se declara después de lo que bloquea el renderizado.
 *
 * Es la condición que hace útil un `preload`: llegar antes que la hoja de estilos, para
 * que la petición no quede encolada tras ella en el grafo de dependencias. Cuando se
 * invierte, el preload sigue ahí y parece correcto, pero ya no adelanta nada: es como
 * estaba `balayage-mechas`, con la pista de su imagen LCP en el byte 7.898 y el CSS en
 * el 7.538.
 *
 * `ordenarHead` lo garantiza; esta guarda vigila que nada vuelva a colarse en medio.
 */
function checkPreloadsAntesDelCss() {
    const issues = [];

    forEachDistPage((relPath, html) => {
        const head = (html.match(/<head[\s\S]*?<\/head>/i) || [''])[0];
        if (!head) return;

        const css = head.search(/<link[^>]*rel=["']stylesheet["'][^>]*>/i);
        if (css < 0) return;

        for (const m of head.matchAll(/<link[^>]*rel=["']preload["'][^>]*>/gi)) {
            if (m.index > css) {
                const href = (m[0].match(/href=["']([^"']+)["']/i) || [, '?'])[1];
                issues.push(`${relPath} — preload de ${href.split('/').pop()} declarado después de la hoja de estilos`);
            }
        }
    });

    return issues;
}

/**
 * Imprime todas las guardas que fallaron y corta el deploy una sola vez.
 *
 * Antes cada una traía su propio bloque idéntico de seis líneas y su propio
 * `process.exit(1)`, así que un build con dos problemas solo enseñaba el primero: se
 * arreglaba, se reconstruía, y aparecía el siguiente. Ahora salen juntos.
 *
 * @param {{titulo: string, issues: string[], motivo: string}[]} guardas
 */
function reportarGuardas(guardas) {
    const fallidas = guardas.filter(guarda => guarda.issues.length > 0);
    if (fallidas.length === 0) return;

    for (const { titulo, issues, motivo } of fallidas) {
        console.error(`\n❌ ${titulo}:`);
        issues.forEach(issue => console.error(`   • ${issue}`));
        console.error(`   ↳ ${motivo}`);
    }

    console.error('\n   El deploy se aborta.\n');
    process.exit(1);
}

async function runSSG() {
    console.log('\n🚀 Iniciando SSG (Static Site Generation)...');
    const pages = getAllHtmlFiles(DIST_DIR);
    const videoIssues = [];
    const catalogIssues = [];
    const faqIssues = [];
    const breadcrumbIssues = [];
    const precioIssues = [];
    const whatsappIssues = [];
    const aniosIssues = [];
    const negocioIssues = [];
    const mapsIssues = [];

    for (const page of pages) {
        try {
            const { videoIssue, catalogIssue, faqIssues: faqs, precioIssues: precios, whatsappIssues: enlaces, aniosIssues: anios, negocioIssues: negocio, mapsIssues: maps, breadcrumbIssues: crumbs } = await processPage(page);
            faqIssues.push(...faqs);
            precioIssues.push(...precios);
            whatsappIssues.push(...enlaces);
            aniosIssues.push(...anios);
            negocioIssues.push(...negocio);
            mapsIssues.push(...maps);
            if (videoIssue) videoIssues.push(videoIssue);
            if (catalogIssue) catalogIssues.push(catalogIssue);
            breadcrumbIssues.push(...crumbs);
            console.log(`✅ Procesado: ${page.path}`);
        } catch (err) {
            console.error(`❌ Error en ${page.path}:`, err.message);
        }
    }

    reportarGuardas([
        {
            titulo: 'Secciones de video mal cableadas',
            issues: videoIssues,
            motivo: 'publicar un VideoObject sin su sección visible deja el marcado describiendo un video que no está en la página.'
        },
        {
            titulo: 'Subpáginas de peluquería sin Service para su catálogo',
            issues: catalogIssues,
            motivo: 'las tarjetas se publicarían con precio y el marcado sin ninguno: Google leería una página distinta de la que ve el cliente.'
        },
        {
            titulo: 'FAQ visibles que el marcado o el acordeón no pueden seguir',
            issues: faqIssues,
            motivo: 'el FAQPage se genera desde la FAQ visible; si no la encuentra entera, el marcado vuelve a contar otra cosa que la página, o la pregunta no se abre.'
        },
        {
            titulo: 'Breadcrumbs que apuntan a páginas inexistentes',
            issues: breadcrumbIssues,
            motivo: 'Google sigue esos niveles y encuentra un 403, que reintenta indefinidamente en vez de descartarlo.'
        },
        {
            titulo: 'NAP distinto entre páginas o respecto a la ficha',
            issues: checkNap(),
            motivo: 'el nombre, la dirección y el teléfono tienen que decir lo mismo en todas partes: es la señal con la que Google ata la web al negocio local.'
        },
        {
            titulo: 'Referencias rotas en el schema',
            issues: checkReferenciasSchema(),
            motivo: 'un @id que la página no define o una imagen que no existe dejan el nodo incompleto para Google, sin ningún aviso en Search Console hasta semanas después.'
        },
        {
            titulo: 'Fechas del schema mal formadas o ausentes',
            issues: checkFechasSchema(),
            motivo: 'Search Console marca como inválida toda fecha sin hora ni zona horaria: el vídeo pierde su rich result y el artículo, la señal de frescura.'
        },
        {
            titulo: 'Páginas con hero pero sin el badge de reseñas',
            issues: checkHeroBadges(),
            motivo: 'la prueba social se publica en unas páginas y en otras no, y la que falta solo se descubre mirándolas a ojo.'
        },
        {
            titulo: 'Calificaciones que no cuadran con el sync de Google',
            issues: checkRatingConsistency(),
            motivo: 'un número visible que contradice al JSON-LD es lo que Google trata como marcado engañoso.'
        },
        {
            titulo: 'Analítica cargada desde el HTML, sin pasar por el consentimiento',
            issues: checkAnaliticaIncrustada(),
            motivo: 'mide a quien no ha aceptado las cookies: tiene que cargarla AnalyticsService.'
        },
        {
            titulo: 'Banner de cookies sin autohospedar',
            issues: checkVendoredConsent(),
            motivo: 'si la librería del consentimiento no se publica con el sitio, el banner desaparece en la UE sin dar un error.'
        },
        {
            titulo: 'Texto con contraste por debajo de AA',
            issues: checkContrasteConocido(),
            motivo: 'Lighthouse ya marcó estas combinaciones: con menos de 4.5:1 el texto pequeño resulta ilegible para mucha gente.'
        },
        {
            titulo: 'Consulta a un servicio de geo-IP antes del consentimiento',
            issues: checkGeoIpLookup(),
            motivo: 'manda la IP del visitante a un tercero que no está en la política de cookies, y antes de que haya aceptado nada.'
        },
        {
            titulo: 'Preloads declarados después de lo que bloquea el renderizado',
            issues: checkPreloadsAntesDelCss(),
            motivo: 'un preload que llega después del CSS no adelanta nada: la petición queda encolada igual.'
        },
        {
            titulo: 'Páginas que declaran su codificación demasiado tarde',
            issues: checkCharsetTemprano(),
            motivo: 'pasado el byte 1024 el navegador adivina la codificación y reinicia el parseo del documento.'
        },
        {
            titulo: 'Canónicas que apuntan a una URL inexistente',
            issues: checkCanonicalResuelve(),
            motivo: 'la canónica decide qué URL indexa Google; si esa URL no se sirve, la página compite consigo misma o desaparece.'
        },
        {
            titulo: 'URLs del sitemap que no se pueden indexar',
            issues: checkSitemapIndexable(),
            motivo: 'pedirle a Google que indexe lo que la propia página le prohíbe gasta rastreo y ensucia el informe de cobertura.'
        },
        {
            titulo: 'URLs del sitemap sin max-image-preview:large',
            issues: checkImagenGrande(),
            motivo: 'sin ella Google solo enseña una miniatura y Discover casi no saca tarjetas sin imagen grande.'
        },
        {
            titulo: 'Entradas de pagesData que publican su hero como metadatos',
            issues: checkMetadatosPagesData(),
            motivo: 'sin metaTitle y metaDescription el fragmento de Google lo escribe el hero, que está redactado para quien ya entró en la página.'
        },
        {
            titulo: 'Páginas sin las etiquetas de Open Graph o Twitter completas',
            issues: checkMetadatosSociales(),
            motivo: 'el enlace se comparte sin imagen grande ni tarjeta, y WhatsApp es el canal por el que se reserva.'
        },
        {
            titulo: 'Páginas sin title o con el title repetido',
            issues: checkTitles(),
            motivo: 'sin title Google se inventa el fragmento, y dos páginas con el mismo compiten entre ellas en vez de sumar.'
        },
        {
            titulo: 'Precios visibles que no cuadran con masterPrices',
            issues: checkPreciosVisibles(),
            motivo: 'el artículo anuncia una tarifa que ya se cambió en la lista maestra, y quien la lee llega al salón esperando ese precio.'
        },
        {
            titulo: 'Offers del JSON-LD con un precio que ya no existe',
            issues: checkPreciosMarcado(),
            motivo: 'ese número es el que Google publica en el fragmento de producto, donde se lee antes de entrar en la página.'
        },
        {
            titulo: 'Offers escritos a mano sin ruta en masterPrices',
            issues: precioIssues,
            motivo: 'sin la ruta, el precio del Offer no está atado a su servicio y puede quedarse viejo con un número que la lista todavía tiene para otro.'
        },
        {
            titulo: 'Precios escritos en el texto que ya no están en masterPrices',
            issues: checkPreciosEnTexto(),
            motivo: 'la meta description o la FAQ siguen anunciando una tarifa vieja, y es lo primero que se lee en Google antes de reservar.'
        },
        {
            titulo: 'Enlaces de WhatsApp escritos a mano, sin destino o sin mensaje',
            issues: [...whatsappIssues, ...checkEnlacesWhatsApp()],
            motivo: 'el número sale de siteConfig, y el mensaje es lo que dice de qué página viene la clienta.'
        },
        {
            titulo: 'Datos del salón copiados en el JSON-LD de una página',
            issues: negocioIssues,
            motivo: 'dirección, horario, teléfono y redes los escribe el build desde js/config.js y la ficha de Google.'
        },
        {
            titulo: 'Direcciones de Google Maps escritas a mano',
            issues: mapsIssues,
            motivo: 'el enlace y el mapa del salón están solo en js/config.js.'
        },
        {
            titulo: 'Años de experiencia a mano o desfasados, o marcadores sin rellenar',
            issues: [...aniosIssues, ...checkAniosExperiencia()],
            motivo: 'la cifra se calcula con el año de apertura de js/config.js; en pagesData, con aniosDeExperiencia().'
        },
        {
            titulo: 'Horarios escritos en el texto que no son los de la ficha de Google',
            issues: checkHorariosEnTexto(),
            motivo: 'la clienta llega con el salón cerrado. Si cambió en la ficha, corrige el texto; los festivos se comparan con scripts/sync-google-hours.js.'
        },
        {
            titulo: 'Páginas que piden código a un CDN o un fichero de vendor/ que falta',
            issues: checkExternalCdn(),
            motivo: 'las librerías viven en vendor/ y las animaciones en styles.css: un CDN puede ejecutar código ajeno en la web, y sin el visor las fotos se abren sueltas.'
        }
    ]);

    console.log('\n✨ SSG finalizado con éxito.\n');
}

runSSG().catch(err => console.error('❌ Error crítico en SSG:', err));

