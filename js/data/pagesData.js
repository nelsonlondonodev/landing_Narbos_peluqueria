import { fotoAlisado } from './fotoAlisado.js';
import { masterPrices } from './masterPrices.js';
import { aniosDeExperiencia } from '../config.js';

// Extensiones con color y masaje capilar (material del 04-12): el Short `wpW8aBpSB1M` y su
// historia de clienta entran juntos en la página de extensiones. Es la hora de publicación
// en YouTube, y de ella cuenta la etiqueta «Nuevo» del vídeo y de la historia.
const ALTA_EXTENSIONES_COLOR = '2026-12-11T04:11:53-05:00';

// El vídeo del maquillaje con pestañas y sus dos fotos de la galería salieron a la vez.
const ALTA_MAQUILLAJE_PESTANAS = '2026-12-25T05:49:55-05:00';

/**
 * @typedef {Object} HeroData
 * @property {string} title - Título H1 de la página.
 * @property {string} subtitle - Subtítulo descriptivo.
 * @property {string} imageSrc - Ruta de la imagen de fondo.
 * @property {string} imageAlt - Texto alternativo de la imagen.
 */

/**
 * @typedef {Object.<string, {hero: HeroData}>} PagesConfig
 */

/**
 * Configuración de contenido específico por página.
 * Utilizado por SSG (Node.js) y scripts del cliente.
 * @type {PagesConfig}
 */
export const pagesData = Object.freeze({
    'home': {
        metaTitle: "Narbo's Salón Spa | Peluquería, Uñas y Estética en Chía",
        metaDescription: "Bienvenida a Narbo's Salón Spa en Chía. Expertos en Balayage, Uñas Spa y Estética Facial. Reserva tu cita hoy y vive una experiencia única.",
        hero: {
            eyebrow: "Peluquería · Spa · Uñas — Chía",
            // El «|» va en sr-only: el H1 se pinta a dos líneas pero su texto sigue siendo
            // «Peluquería y spa en Chía | Narbo's Salón Spa». El &nbsp; une «en Chía».
            title: "Peluquería y spa en&nbsp;Chía<span class=\"sr-only\"> | </span><span class=\"block text-brand-green\">Narbo's Salón Spa</span>",
            subtitle: `Más de ${aniosDeExperiencia()} años de experiencia transformando tu estilo y bienestar.`,
            secondaryCta: { label: "Ver servicios", href: "#servicios" },
            mosaic: true,
            imageSrc: "images/pages/home/mujer-maquillaje-spa-salon-belleza-chia.webp",
            imageSrcMobile: "images/pages/home/mujer-maquillaje-spa-salon-belleza-chia-mobile.webp",
            imageAlt: "Mujer recibiendo maquillaje profesional en Narbo's Salón Spa Chía",
            imageWidth: 1920,
            imageHeight: 1080
        }
    },
    'blog': {
        metaTitle: "Blog de Belleza y Bienestar | Consejos Narbo's Salón Chía",
        metaDescription: "Descubre tips de cuidado capilar, tendencias en coloración, mitos sobre el corte de pelo y mucho más en el blog oficial de Narbo's Salón Spa.",
    },
    'maquillaje': {
        metaTitle: "Maquillaje Profesional en Chía | Novias y Social - Narbo's",
        metaDescription: "Maquillaje social y para novias en Chía. Expertos en belleza para eventos especiales. Luce un maquillaje profesional cerca de ti. ¡Reserva hoy!",
        hero: {
            title: "Maquillaje profesional <span class=\"text-brand-green\">en Chía</span>",
            subtitle: "Realza tu belleza natural para tu evento perfecto.",
            imageSrc: "images/pages/maquillaje/maquillaje-profesional-eventos-chia-narbos.webp",
            imageSrcMobile: "images/pages/maquillaje/maquillaje-profesional-eventos-chia-narbos-mobile.webp",
            imageAlt: "Maquillaje profesional en Narbo's Salon Spa",
            eyebrow: "Maquillaje · Chía",
            ctaMessage: "Hola, vengo de la página de maquillaje de la web de Narbo's y quiero agendar una cita"
        },
        video: {
            id: 'JZks6eFBy9Y',
            // La portada de la edición (antes | después, «Maquillaje»), 9:16 nativa.
            poster: 'images/pages/maquillaje/video-maquillaje-pestanas-postizas-antes-despues.webp',
            // Etiqueta «Nuevo» 28 días desde que salió en YouTube.
            addedAt: ALTA_MAQUILLAJE_PESTANAS,
            badgeDurationDays: 28,
            headingId: 'maquillaje-video-title',
            heading: 'Maquillaje profesional con pestañas postizas: <span class="text-brand-green">antes y después</span>',
            body: 'Peinamos las cejas, colocamos las pestañas postizas con pinza y terminamos con ojos en tonos tierra y labios terracota. Un maquillaje que se nota y sigue pareciéndose a ti.',
            ctaLabel: 'Agendar mi maquillaje',
            ctaMessage: 'Hola, vi el video del maquillaje con pestañas en su web y quiero agendar una cita.',
            alt: "Antes y después de un maquillaje profesional con pestañas postizas en Narbo's Salón Spa Chía",
            ariaLabel: 'Reproducir video: Maquillaje Profesional con Pestañas Postizas en Chía'
        },
        gallery: [
            {
                type: 'image',
                layout: 'featured-video',
                src: 'images/pages/maquillaje/maquillaje-social-chia-trabajo-1.webp',
                title: "Maquillaje de ojos",
                subtitle: "Tonos tierra",
                alt: "Maquillaje social profesional con sombras cálidas"
            },
            // Las dos fotos son del trabajo del vídeo de esta página.
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/maquillaje/maquillaje-pestanas-postizas-labios-terracota-chia-narbos.webp',
                addedAt: ALTA_MAQUILLAJE_PESTANAS,
                badgeDurationDays: 28,
                title: "Labios terracota",
                subtitle: "Pestañas postizas y tonos tierra",
                alt: "Maquillaje profesional con pestañas postizas, ojos en tonos tierra y labios terracota en Narbo's Salón Spa, Chía"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/maquillaje/colocacion-pestanas-postizas-maquillaje-chia-narbos.webp',
                addedAt: ALTA_MAQUILLAJE_PESTANAS,
                badgeDurationDays: 28,
                title: "Pestañas postizas",
                subtitle: "Colocadas con pinza",
                alt: "Colocación de pestañas postizas con pinza durante un maquillaje en Narbo's Salón Spa, Chía"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/maquillaje/peinado-maquillaje-social-chia-narbos.webp',
                addedAt: '2026-12-07T10:44:17-05:00',
                title: "Maquillaje y peinado",
                subtitle: "Trabajo real en Narbo's",
                alt: "Maquillaje social luminoso y recogido con rizos en Narbo's Salón Spa, Chía"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/maquillaje/maquillaje-social-recogido-rizos-chia-narbos.webp',
                addedAt: '2026-12-07T10:44:17-05:00',
                title: "Recogido con rizos",
                subtitle: "Acabado natural",
                alt: "Perfil de peinado recogido con rizos definidos y maquillaje profesional en Chía"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/maquillaje/maquillaje-social-gloss-vino-chia-narbos.webp',
                title: "Gloss vino",
                subtitle: "Trabajo real en Narbo's",
                alt: "Maquilladora aplicando gloss vino a una clienta en Narbo's Salón Spa, Chía"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/maquillaje/maquillaje-ojos-ahumados-narbos-2.webp',
                title: "Smokey Eyes",
                alt: "Maquillaje de noche ahumado intenso en Chía"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/maquillaje/maquillaje-y-pestanas-chia-3.webp',
                title: "Mirada impactante",
                subtitle: "Pestañas & makeup",
                alt: "Extensiones de pestañas y maquillaje profesional"
            },
            {
                type: 'image',
                layout: 'horizontal',
                src: 'images/pages/maquillaje/maquillaje-novias-y-eventos-4.webp',
                title: "Novias y eventos",
                subtitle: "Tonos neutros",
                alt: "Sombras neutras y elegantes para eventos especiales"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/maquillaje/maquillaje-social-tendencia-chia.webp',
                title: "Tendencias sociales",
                alt: "Chica arreglándose para evento social"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/maquillaje/maquillaje-artistico-eventos-chia.webp',
                title: "Look artístico",
                alt: "Maquillaje para fiestas y eventos de noche"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/maquillaje/maquillaje-profesional-chia-narbos-spa.webp',
                title: "Profesionalismo",
                alt: "Estudio de maquillaje profesional Narbo's"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/maquillaje/maquillaje-social-peinado-grados-chia-narbos-salon-spa.webp',
                title: "Para tus grados",
                subtitle: "Combo peinado",
                alt: "Maquillaje especial y peinado para ceremonia de grados"
            },
            {
                type: 'image',
                layout: 'horizontal',
                src: 'images/pages/maquillaje/maquillaje-profesional-peluquerias-en-chia-narbos-salon.webp',
                title: "Centros de belleza",
                subtitle: "Acabados de lujo",
                alt: "Técnicas de preparación de piel previas al maquillaje"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/maquillaje/maquillaje-social-peinado-narbos-salon-spa-chia.webp',
                title: "Armonía facial",
                alt: "Maquillaje de contorno e iluminación profesional"
            },
            {
                type: 'image',
                layout: 'horizontal',
                src: 'images/pages/maquillaje/retoque-maquillaje-mejores-peluquerias-chia-salon-de-belleza.webp',
                title: "El toque final",
                subtitle: "Detalles impecables",
                alt: "Retoque de maquillaje en sala de belleza premium"
            }
        ]
    },
    'peluqueria': {
        metaTitle: "Peluquería en Chía: cortes, color y balayage | Narbo's",
        metaDescription: "Peluquería en Chía y Cajicá, cerca de Fontanar: cortes de dama, color y tinturas, balayage e iluminaciones, alisados y tratamientos capilares.",
        hero: {
            title: "Peluquería en Chía: cortes, color <span class=\"text-brand-green\">y balayage</span>",
            subtitle: `Corte de dama, tintes y retoque de raíz, balayage e iluminaciones, alisados progresivos y recuperación capilar. Más de ${aniosDeExperiencia()} años en Chía.`,
            imageSrc: "images/pages/peluqueria/hair-hero.webp",
            imageSrcMobile: "images/pages/peluqueria/hair-hero-mobile.webp",
            imageAlt: "Servicio de peluquería profesional en Narbo's",
            eyebrow: "Peluquería · Chía",
            ctaMessage: "Hola, vengo de la página de peluquería de la web de Narbo's y quiero agendar una cita"
        },
        video: {
            id: 'T11HZ98B1h4',
            headingId: 'peluqueria-video-title',
            heading: 'Así se vive una visita a <span class="text-brand-green">Narbo\'s</span>',
            body: `Más que un cambio de look. Nuestras clientas llegan con una idea y salen con un estilo pensado para su rostro, su rutina y su tipo de cabello. Asesoría antes de tocar una tijera, marcas premium y un equipo que lleva más de ${aniosDeExperiencia()} años en Chía.`,
            ctaLabel: 'Reservar mi cita',
            ctaMessage: 'Hola, vi el video de peluquería en su web y quiero reservar una cita.',
            alt: "Clienta mostrando su resultado junto a su estilista en Narbo's Salón Spa Chía",
            ariaLabel: 'Reproducir video: Tendencias de Estilo y Belleza en Chía'
        },
        // El vídeo tiene sección propia; el bento queda solo para los casos de éxito.
        gallery: [
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/peluqueria/color-tratamiento.webp',
                title: "Color profundo",
                alt: "Balayage y tintes de color profundo"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/peluqueria/mechas-balayage-detalle.webp',
                title: "Iluminaciones",
                alt: "Detalle de mechas balayage"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/peluqueria/balayage-rubio-iluminado-corte-capas-narbos-salon-spa-chia.webp',
                title: "Rubios",
                alt: "Balayage rubio iluminado"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/peluqueria/estilismo-barba.webp',
                title: "Cortes",
                alt: "Cortes de diseño y estilismo"
            },
            {
                type: 'image',
                layout: 'horizontal',
                src: 'images/pages/peluqueria/narbos-salon-spa-chia-peinado-tendencia-trenzas-laterales-ondas-sueltas-large.webp',
                title: "Peinados",
                alt: "Peinados de tendencia y ondas sueltas"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/peluqueria/lavado-spa-capilar.webp',
                title: "Spa Capilar",
                alt: "Lavado y spa capilar relajante"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/peluqueria/imagen-balayage_chia.webp',
                title: "Babylights",
                alt: "Técnica de babylights en cabello"
            },
            {
                type: 'image',
                layout: 'square', // Originalmente era un bloque de cierre, lo dejaremos square o vertical según ajuste. En el HTML era col-span-2 md:col-span-1. Haremos square para mobile y desktop consistente.
                src: 'images/pages/peluqueria/lavado-spa-capilar.webp', // Nota: imagen repetida en origin, verificar si usar otra.
                title: "Tratamientos",
                alt: "Tratamientos capilares profundos"
            }
        ]
    },
    'nosotros': {
        metaTitle: "Sobre Narbo's Salón Spa | Nuestro equipo y nuestra historia",
        metaDescription: "Narbo's abrió en Chía en 2013. Conoce al equipo, nuestra forma de trabajar y las {{reviewCount}} opiniones de Google que nos respaldan.",
        hero: {
           title: "Nuestra Historia <span class=\"text-brand-green\">desde 2013</span>",
           subtitle: "Pasión por la belleza y el bienestar desde 2013.",
           imageSrc: "images/nosotros/narbos-team-hero.webp",
           imageSrcMobile: "images/nosotros/narbos-team-hero-mobile.webp",
           imageAlt: "Equipo de profesionales de Narbo's Salón Spa Chía",
           eyebrow: "Nuestra historia · Chía",
           ctaMessage: "Hola, vengo de la página Nosotros de la web de Narbo's y quiero agendar una cita"
       },
        video: {
            id: 'swn-iS5gujQ',
            headingId: 'video-title',
            heading: 'Nos formamos con <span class="text-brand-green">Wella Professionals</span>',
            body: 'La técnica no se aprende una vez. Nuestro equipo asiste a las capacitaciones de Wella Professionals en Diseño del Color y Diseño del Corte, y lo que se practica allí es lo que después aplicamos en tu cita.',
            ctaLabel: 'Agendar mi cita',
            ctaMessage: 'Hola, vi el video de la capacitación con Wella en su web y quiero agendar una cita.',
            alt: "Colorista de Narbo's Salón Spa aplicando mechas durante una capacitación de Wella Professionals",
            ariaLabel: 'Reproducir video: Capacitación Wella, Diseño de Color y Corte en Chía'
        }
    },
    'contacto': {
        metaTitle: "Contacto y horarios | Narbo's Salón Spa en Chía",
        metaDescription: "Horarios, dirección y WhatsApp de Narbo's: Bajos del hotel Ibis, Edificio Quantum, Km 2 vía Chía - Cajicá. Parqueadero privado y atención con cita previa.",
        hero: {
            title: "Contacto y <span class=\"text-brand-green\">horarios</span>",
            subtitle: "Conoce nuestros horarios de atención y visítanos en nuestro salón de belleza muy cerca de Cajicá. ¡Agenda tu cita hoy!",
            // Sin foto: quien llega aquí ya quiere actuar, y la dirección y el mapa están en
            // la sección siguiente. Las tres acciones van en la primera pantalla.
            eyebrow: "Contacto · Chía",
            ctaLabel: "Escríbenos por WhatsApp",
            ctaMessage: "Hola, vengo de la página de contacto de la web de Narbo's y quiero agendar una cita",
            actions: ["llamar", "comoLlegar"]
        }
   },
    'cortes-de-pelo': {
        metaTitle: "Cortes de Pelo en Chía y Cajicá | Estilo y Tendencias",
        metaDescription: "¿Buscas un corte de cabello en Chía o Cajicá? Agenda tu cita en Narbo's para lucir las últimas tendencias con asesoría personalizada.",
        hero: {
            eyebrow: "Peluquería · Chía",
            title: "Cortes de Pelo en Chía y Cajicá | <span class=\"text-brand-green\">Estilo y Tendencia</span>",
            subtitle: "Diseños y cortes personalizados por estilistas expertos cerca de Cajicá para realzar tu estilo único.",
            imageSrc: "images/pages/peluqueria/cortes-de-pelo-profesionales-chia.webp",
            imageSrcMobile: "images/pages/peluqueria/cortes-de-pelo-profesionales-chia-mobile.webp",
            imageAlt: "Corte de pelo profesional en Chía",
            breadcrumb: "Cortes",
            ctaMessage: "Hola, vengo de la página de cortes de pelo de la web de Narbo's y quiero agendar una cita"
        },
        video: {
            id: 'ImN8W2AXEJI',
            headingId: 'cortes-video-title',
            heading: 'El corte, <span class="text-brand-green">capa a capa</span>',
            body: 'Un buen corte no se nota: se lleva solo. Trabajamos las capas y el desfilado según la densidad y la caída natural de tu cabello, para que conserve la forma entre visitas y te lo puedas peinar en casa sin pelear con él.',
            ctaLabel: 'Agendar mi Corte',
            ctaMessage: 'Hola, vi el video de cortes en su web y quiero agendar mi corte.',
            alt: "Resultado de un corte en capas con iluminaciones realizado en Narbo's Salón Spa Chía",
            ariaLabel: 'Reproducir video: Corte de Cabello y Estilo de Vanguardia en Chía'
        },
        // El vídeo tiene sección propia; el bento queda solo para los casos de éxito.
        gallery: [
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/peluqueria/corte_pixie_mujer_chia.webp',
                title: "Corte Pixie",
                alt: "Corte Pixie y Pelo Corto"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/peluqueria/cortes-de-pelo-profesionales-chia.webp',
                title: "Cortes Modernos",
                alt: "Resultado de corte profesional en Narbo's"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/peluqueria/corte_bob_chia.webp',
                title: "Corte Bob",
                alt: "Corte Bob en Chía"
            },
            {
                type: 'image',
                layout: 'horizontal',
                src: 'images/pages/peluqueria/corte_capas_chia.webp',
                title: "Corte en Capas",
                alt: "Corte en Capas y Movimiento"
            }
        ]
    },
    'balayage-mechas': {
        hero: {
            eyebrow: "Peluquería · Chía",
            title: "Balayage y Color <span class=\"text-brand-green\">en Chía</span>",
            subtitle: "Técnicas avanzadas de coloración para rubios perfectos y cabello saludable.",
            imageSrc: "images/pages/peluqueria/color-tratamiento.webp",
            imageSrcMobile: "images/pages/peluqueria/color-tratamiento-mobile.webp",
            imageAlt: "Balayage y Color en Chía",
            breadcrumb: "Balayage",
            ctaMessage: "Hola, vengo de la página de balayage de la web de Narbo's y quiero agendar una cita"
        },
        metaTitle: "Balayage y Mechas en Chía | Especialistas en Rubios | Narbo's",
        metaDescription: "Consigue el rubio de tus sueños con nuestras técnicas de Balayage, Mechas y Babylights en Chía. Expertos en iluminación capilar y salud de tu fibra.",
        video: {
            id: 'GD3bWZQSC8A',
            // La portada de la edición, no la miniatura de YouTube: es 9:16 nativa, sin
            // relleno que recortar, y lleva los rótulos «antes» y «después».
            poster: 'images/pages/peluqueria/video-balayage-castano-ondas-antes-despues.webp',
            // Etiqueta «Nuevo» hasta el 15 de noviembre: 28 días desde que salió en YouTube.
            addedAt: '2026-10-18T08:25:09-05:00',
            badgeDurationDays: 28,
            headingId: 'balayage-video-title',
            heading: 'Mira una <span class="text-brand-green">transformación real</span>',
            body: 'Así llegó y así salió. Un balayage que ilumina y se funde con su color natural, terminado en ondas para que se vea el movimiento del color. Cada proceso empieza por una valoración: tu referencia, el color que traes y lo que tu cabello puede recibir.',
            ctaLabel: 'Agendar mi Balayage',
            ctaMessage: 'Hola, vi el video de balayage en su web y quiero agendar mi cita.',
            alt: "Antes y después de un balayage castaño con ondas realizado en Narbo's Salón Spa Chía",
            ariaLabel: 'Reproducir video: Balayage con Ondas, Antes y Después en Chía'
        },
        // El vídeo vive en su sección, no en el bento: la galería queda solo para fotos
        // de antes y después, como en color-tinturas-cabello.
        gallery: [
            {
                type: 'image',
                layout: 'featured-video',
                src: 'images/pages/peluqueria/casos_exito/balayage-castano-ondas-chia-despues.webp',
                srcMobile: 'images/pages/peluqueria/casos_exito/balayage-castano-ondas-chia-despues-mobile.webp',
                title: "Balayage Castaño",
                subtitle: "Del ombré desgastado a las ondas",
                addedAt: '2026-10-18T08:25:09-05:00',
                badgeDurationDays: 28,
                alt: "Resultado final: balayage castaño con ondas que se funde con el color natural.",
                subImages: [
                    {
                        src: 'images/pages/peluqueria/casos_exito/balayage-castano-ondas-chia-antes.webp',
                        alt: 'Antes: ombré desgastado con la raíz oscura y las puntas sin forma.'
                    }
                ]
            },
            // Balayage rubio del 2026-11-18, el mismo del Short iwFafry7iWk. Va segundo y en
            // vertical. Para que la rejilla cierre sin huecos (4×4 en escritorio, 2×7 en
            // móvil), «Hidratación» pasa a vertical y «Rubio Tendencia» a cuadrada.
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/peluqueria/casos_exito/balayage-rubio-raiz-crecida-chia-despues.webp',
                srcMobile: 'images/pages/peluqueria/casos_exito/balayage-rubio-raiz-crecida-chia-despues-mobile.webp',
                title: "Balayage Rubio",
                subtitle: "De raíz crecida a rubio beige",
                // Etiqueta «Nuevo» 28 días desde que el Short salió en YouTube, como el caso destacado.
                addedAt: '2026-11-19T01:22:27-05:00',
                badgeDurationDays: 28,
                alt: "Resultado final: balayage rubio beige luminoso, liso y sin líneas, en Narbo's Salón Spa Chía.",
                subImages: [
                    {
                        src: 'images/pages/peluqueria/casos_exito/balayage-rubio-raiz-crecida-chia-antes.webp',
                        alt: 'Antes: raíz castaña crecida y puntas rubias opacas.'
                    }
                ]
            },
             // Caso Estrella: Corrección Rubio Extremo
             {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/peluqueria/casos_exito/tratamiento-hidratacion-chia-despues.webp',
                srcMobile: 'images/pages/peluqueria/casos_exito/tratamiento-hidratacion-chia-despues-mobile.webp',
                title: "Hidratación Profunda",
                subtitle: "Tratamiento Reparador",
                alt: "Resultado final: Cabello hidratado y saludable.",
                subImages: [
                    {
                        src: 'images/pages/peluqueria/casos_exito/tratamiento-hidratacion-chia-antes.webp',
                        alt: 'Antes: Cabello deshidratado y sin vida.'
                    }
                ]
            },
             {
                type: 'image',
                layout: 'vertical', 
                src: 'images/pages/peluqueria/casos_exito/correccion-rubio-extremo-cabello-danado-despues.webp',
                srcMobile: 'images/pages/peluqueria/casos_exito/correccion-rubio-extremo-cabello-danado-despues-mobile.webp',
                title: "Corrección Total",
                subtitle: "De maltratado a rubio perfecto",
                alt: "Resultado final: Corrección de color exitosa y diseño de balayage rubio luminoso.",
                subImages: [
                    {
                        src: 'images/pages/peluqueria/casos_exito/correccion-rubio-extremo-cabello-danado-antes.webp',
                        alt: 'Antes: Cabello con manchas y daño severo recuperado.'
                    }
                ]
            },
            // Caso 1: Rubio Iluminación
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/peluqueria/casos_exito/balayage-rubio-iluminacion-chia-despues.webp',
                srcMobile: 'images/pages/peluqueria/casos_exito/balayage-rubio-iluminacion-chia-despues-mobile.webp',
                title: "Rubio Soñado",
                subtitle: "Iluminación balayage",
                alt: "Diseño de color rubio con técnica balayage.",
                subImages: [
                    {
                        src: 'images/pages/peluqueria/casos_exito/balayage-rubio-iluminacion-chia-antes.webp',
                        alt: 'Estado inicial antes del diseño de color.'
                    }
                ]
            },
            // Caso 2: Corrección Miel (Logic fixed by file renaming)
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/peluqueria/casos_exito/correccion-color-balayage-miel-chia-despues.webp',
                srcMobile: 'images/pages/peluqueria/casos_exito/correccion-color-balayage-miel-chia-despues-mobile.webp',
                title: "Cambio de Look",
                subtitle: "Renovación total",
                alt: "Renovación de imagen con color y corte.",
                subImages: [
                    {
                        src: 'images/pages/peluqueria/casos_exito/correccion-color-balayage-miel-chia-antes.webp',
                        alt: 'Antes del cambio de look.'
                    }
                ]
            },
            // Caso 3: Rubio Perla
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/peluqueria/casos_exito/balayage-correccion-rubio-claro-chia-despues.webp',
                srcMobile: 'images/pages/peluqueria/casos_exito/balayage-correccion-rubio-claro-chia-despues-mobile.webp',
                title: "Rubio Perla",
                subtitle: "Corrección y diseño",
                alt: "Balayage rubio perla con corrección de color.",
                subImages: [
                    {
                        src: 'images/pages/peluqueria/casos_exito/balayage-correccion-rubio-claro-chia-antes.webp',
                        alt: 'Estado inicial antes del balayage rubio perla.'
                    }
                ]
            },
            // Caso 4: Rubio Dorado
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/peluqueria/casos_exito/balayage-rubio-dorado-chia-despues.webp',
                srcMobile: 'images/pages/peluqueria/casos_exito/balayage-rubio-dorado-chia-despues-mobile.webp',
                title: "Rubio Dorado",
                subtitle: "Luz natural",
                alt: "Balayage en tonos dorados cálidos.",
                subImages: [
                    {
                        src: 'images/pages/peluqueria/casos_exito/balayage-rubio-dorado-chia-antes.webp',
                        alt: 'Estado antes de la iluminación dorada.'
                    }
                ]
            },
            // Caso 5: Rubio Tendencia
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/peluqueria/casos_exito/balayage-rubio-tendencia-chia-despues.webp',
                srcMobile: 'images/pages/peluqueria/casos_exito/balayage-rubio-tendencia-chia-despues-mobile.webp',
                title: "Rubio Tendencia",
                subtitle: "Diseño de autor",
                alt: "Balayage rubio tendencia 2026 realizado por expertos.",
                subImages: [
                    {
                        src: 'images/pages/peluqueria/casos_exito/balayage-rubio-tendencia-chia-antes.webp',
                        alt: 'Antes del cambio de look de tendencia.'
                    }
                ]
            },

        ]
    },
    'color-tinturas-cabello': {
        hero: {
            eyebrow: "Peluquería · Chía",
            title: "Tinturas y Color <span class=\"text-brand-green\">en Chía</span>",
            subtitle: "Coloración profesional, cobertura perfecta de canas y tonos vibrantes que cuidan tu cabello.",
            imageSrc: "images/pages/peluqueria/balayage-rubio-iluminado-corte-capas-narbos-salon-spa-chia.webp",
            imageAlt: "Tinturas y Color en Chía | Narbo's Salón",
            breadcrumb: "Color",
            ctaMessage: "Hola, vengo de la página de color y tinturas de la web de Narbo's y quiero agendar una cita"
        },
        metaTitle: "Coloración y Tinturas en Chía | Cubrimiento de Canas | Narbo's",
        metaDescription: "Especialistas en tintura global, retoque de raíz y matización en Chía. Brindamos cobertura 100% de canas y brillo duradero para tu cabello.",
        video: {
            id: 'SYkXX95iWMM',
            // La portada de la edición (las dos hermanas, «Color»), 9:16 nativa.
            poster: 'images/pages/peluqueria/video-color-cabello-testimonio-hermanas-chia.webp',
            // Etiqueta «Nuevo» 28 días desde que salió en YouTube.
            addedAt: '2026-12-28T01:28:59-05:00',
            badgeDurationDays: 28,
            headingId: 'color-video-title',
            heading: 'Color de cabello en Chía: <span class="text-brand-green">lo cuentan ellas</span>',
            body: 'Marcela viaja desde Boston a Colombia y vino con su hermana Jimena a hacerse el color. «El tiempo fue corto, el color fue el que queríamos y nos sentimos muy felices de estar acá», cuentan. Mira cómo quedaron: rubios suaves, raíz más oscura y ondas con movimiento.',
            ctaLabel: 'Agendar mi Color',
            ctaMessage: 'Hola, vi el video de las hermanas en su web y quiero agendar una valoración de color.',
            alt: "Dos hermanas con su color de cabello rubio y ondas recién hecho en Narbo's Salón Spa Chía",
            ariaLabel: 'Reproducir video: Dos Hermanas Cuentan su Experiencia de Color en Chía'
        },
        // El vídeo de esta página vive en su propia sección, no en el bento: la galería
        // queda solo para fotos de resultados. Tres verticales y dos cuadradas llenan justo
        // 2 filas de 4 columnas: si entra otra pieza, hay que sacar una que ocupe lo mismo.
        gallery: [
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/peluqueria/color-rubio-raiz-oscura-ondas-chia.webp',
                title: "Rubio con Raíz Oscura",
                subtitle: "Color y ondas",
                alt: "Color de cabello rubio con raíz oscura y ondas, clienta de frente en Narbo's Salón Spa Chía"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/peluqueria/tinte-completo-rubio-dorado.webp',
                title: "Tinte Completo",
                subtitle: "Cobertura total",
                alt: "Resultado de tinte completo rubio dorado"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/peluqueria/cubrimiento-de-canas-natural.webp', 
                title: "Cubrimiento Canas",
                subtitle: "Acabado Natural",
                alt: "Cobertura 100% de canas con acabado natural"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/peluqueria/retoque-de-raiz-tinte.webp',
                title: "Retoque de Raíz",
                alt: "Mantenimiento impecable de color en raíz"
            },
            {
                type: 'logo-card',
                layout: 'square',
                src: 'images/brand/logo_narbos.webp',
                title: "Salud Capilar",
                alt: "Cuidado del cabello post-color"
            }
        ]
    },
    'extensiones-cabello': {
        hero: {
            eyebrow: "Peluquería · Chía",
            title: "Extensiones de cabello natural <span class=\"text-brand-green\">en Chía</span>",
            subtitle: "Más largo y más volumen con cabello natural: punto a punto, adhesivo o cortina invisible.",
            imageSrc: "images/pages/peluqueria/extensiones-cabello-natural-largo-chia.webp",
            imageSrcMobile: "images/pages/peluqueria/extensiones-cabello-natural-largo-chia-mobile.webp",
            imageAlt: "Clienta de espaldas con extensiones de cabello natural largo y balayage en Narbo's Salón Spa, Chía",
            breadcrumb: "Extensiones",
            ctaMessage: "Hola, vengo de la página de extensiones de la web de Narbo's y quiero agendar una cita"
        },
        metaTitle: "Extensiones de Cabello Natural en Chía | Narbo's Salón Spa",
        metaDescription: `Extensiones de cabello natural en Chía: punto a punto desde ${masterPrices.hair.extensiones.porPunto} por punto, adhesivo desde ${masterPrices.hair.extensiones.adhesivoPar} el par y cortina invisible. Mantenimiento y retiro.`,
        video: {
            id: 'wpW8aBpSB1M',
            // La portada de la edición (antes/después, «Extensiones»), 9:16 nativa.
            poster: 'images/pages/peluqueria/video-extensiones-color-masaje-capilar-chia.webp',
            // Etiqueta «Nuevo» 28 días desde que salió en YouTube.
            addedAt: ALTA_EXTENSIONES_COLOR,
            badgeDurationDays: 28,
            headingId: 'extensiones-video-title',
            heading: 'Mira una <span class="text-brand-green">transformación real</span>',
            body: 'De una raíz oscura y unas puntas sin cuerpo a una melena larga con ondas: color mechón a mechón, un masaje capilar con vapor y extensiones de cabello natural.',
            ctaLabel: 'Agendar mi valoración',
            ctaMessage: 'Hola, vi el video de extensiones en su web y quiero agendar una valoración.',
            alt: "Antes y después de unas extensiones de cabello natural con color en Narbo's Salón Spa Chía",
            ariaLabel: 'Reproducir video: Extensiones de Cabello Natural con Color y Masaje Capilar en Chía'
        },
        // Una misma clienta de principio a fin (`HistoriaClienta`): comparador antes/después,
        // pasos numerados y el vídeo completo. Fotogramas del Short y una foto del resultado.
        historias: [
            {
                id: 'extensiones-color-2026-12',
                eyebrow: 'Historia de una clienta',
                title: 'Extensiones con color y masaje capilar',
                subtitle: 'La misma clienta, de principio a fin · diciembre de 2026',
                addedAt: ALTA_EXTENSIONES_COLOR,
                videoId: 'wpW8aBpSB1M',
                comparador: {
                    antes: { src: 'images/pages/peluqueria/historia-extensiones-color/antes-espaldas.webp', alt: 'Antes: raíz oscura y puntas rubias con poco cuerpo, de espaldas' },
                    despues: { src: 'images/pages/peluqueria/historia-extensiones-color/despues-espaldas.webp', alt: 'Después: melena larga con ondas y extensiones de cabello natural, de espaldas' }
                },
                pasos: [
                    { etiqueta: 'Antes', texto: 'Raíz oscura y puntas rubias con poco cuerpo.', src: 'images/pages/peluqueria/historia-extensiones-color/antes-frente.webp', alt: 'Clienta antes de las extensiones, con raíz oscura y puntas rubias' },
                    { etiqueta: 'Color', texto: 'Color mechón a mechón, en papel aluminio.', src: 'images/pages/peluqueria/historia-extensiones-color/color.webp', alt: 'Aplicación de color con papel aluminio en Narbo\'s Salón Spa' },
                    { etiqueta: 'Masaje capilar', texto: 'Con vapor, en el lavacabezas.', src: 'images/pages/peluqueria/historia-extensiones-color/masaje.webp', alt: 'Masaje capilar con vapor y masajeador en el lavacabezas' },
                    { etiqueta: 'Colocación', texto: 'Extensiones de cabello natural, por secciones.', src: 'images/pages/peluqueria/historia-extensiones-color/colocacion.webp', alt: 'Estilista colocando extensiones de cabello natural en la nuca de la clienta' },
                    { etiqueta: 'Después', texto: 'Largo, volumen y ondas que se funden con su cabello.', src: 'images/pages/peluqueria/historia-extensiones-color/despues-perfil.webp', alt: 'La clienta de perfil con extensiones de cabello natural largo y ondas rubias' }
                ]
            }
        ],
        // Cuatro verticales: 4 columnas × 2 filas en escritorio y 2 × 4 en móvil, sin
        // huecos. La del hero entra con su recorte vertical de móvil.
        gallery: [
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/peluqueria/extensiones-cabello-natural-largo-balayage-chia.webp',
                srcMobile: 'images/pages/peluqueria/extensiones-cabello-natural-largo-balayage-chia-mobile.webp',
                title: "Largo y volumen",
                subtitle: "Extensiones sobre balayage",
                alt: "Cabello largo con extensiones de cabello natural y balayage rubio en Narbo's Salón Spa Chía"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/peluqueria/extensiones-adhesivas-cabello-natural-colocacion-chia.webp',
                srcMobile: 'images/pages/peluqueria/extensiones-adhesivas-cabello-natural-colocacion-chia-mobile.webp',
                title: "Extensiones adhesivas",
                subtitle: "Cinta cerca de la raíz",
                alt: "Estilista colocando una cinta de extensiones adhesivas de cabello natural"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/peluqueria/extensiones-cabello-natural-chia-narbos-salon.webp',
                srcMobile: 'images/pages/peluqueria/extensiones-cabello-natural-chia-narbos-salon-mobile.webp',
                title: "Colocación a cuatro manos",
                subtitle: "Por secciones",
                alt: "Dos estilistas de Narbo's Salón Spa colocando extensiones de cabello natural a una clienta"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/peluqueria/extensiones-cabello-natural-largo-chia.webp',
                srcMobile: 'images/pages/peluqueria/extensiones-cabello-natural-largo-chia-mobile.webp',
                title: "Cabello natural",
                subtitle: "Resultado final",
                alt: "Clienta de espaldas con extensiones de cabello natural largo en Narbo's Salón Spa Chía"
            }
        ]
    },
    // Foto provisional (un botox capilar): ver `fotoAlisado`.
    'alisados': {
        hero: {
            eyebrow: "Peluquería · Chía",
            title: "Alisados sin formol <span class=\"text-brand-green\">en Chía</span>",
            subtitle: "Aminoácidos y keratina orgánica para un liso natural, en cabello natural o con color.",
            imageSrc: fotoAlisado.hero,
            imageSrcMobile: fotoAlisado.heroMobile,
            imageAlt: fotoAlisado.alt,
            breadcrumb: "Alisados",
            ctaMessage: "Hola, vengo de la página de alisados de la web de Narbo's y quiero agendar una valoración"
        },
        metaTitle: "Alisados sin Formol en Chía | Narbo's Salón Spa",
        metaDescription: `Alisados sin formol en Chía con aminoácidos y keratina orgánica, para cabello natural o con color. Desde ${masterPrices.hair.tratamientos.alisadoProgresivo} según largo y abundancia; de 2 a 4 horas.`,
        video: {
            id: 'QHgV5Pr6PqM',
            headingId: 'alisados-video-title',
            heading: 'Así queda un <span class="text-brand-green">alisado real</span>',
            body: 'Un alisado de aminoácidos sin formol en una clienta con mechas: cabello liso, con brillo y manejable desde el primer peinado.',
            ctaLabel: 'Agendar mi valoración',
            ctaMessage: 'Hola, vi el video del alisado en su web y quiero agendar una valoración.',
            alt: "Alisado de aminoácidos sin formol en Narbo's Salón Spa Chía",
            ariaLabel: 'Reproducir video: Alisado de Aminoácidos sin Formol en Chía'
        }
    },
    'tratamientos-capilares': {
        hero: {
            eyebrow: "Peluquería · Chía",
            title: "Tratamientos Capilares y <span class=\"text-brand-green\">Recuperación</span>",
            subtitle: "Recupera la salud y el brillo de tu cabello con nuestras terapias profundas.",
            imageSrc: "images/pages/peluqueria/lavado-spa-capilar.webp",
            imageSrcMobile: "images/pages/peluqueria/lavado-spa-capilar-mobile.webp",
            imageAlt: "Tratamientos Capilares en Chía",
            breadcrumb: "Tratamientos",
            ctaMessage: "Hola, vengo de la página de tratamientos capilares de la web de Narbo's y quiero agendar una cita"
        },
        metaTitle: "Tratamientos capilares en Chía: keratina y botox | Narbo's",
        metaDescription: "Recuperación capilar en Chía y Cajicá: keratina, botox capilar y tratamientos intensivos. Diagnóstico del cabello antes de tratar.",
        video: {
            id: 'awhFr49nfpI',
            // La portada de la edición (una sola foto, «Masaje»), 9:16 nativa.
            poster: 'images/pages/peluqueria/video-masaje-cuero-cabelludo-tratamiento-capilar.webp',
            // Etiqueta «Nuevo» 28 días desde que salió en YouTube.
            addedAt: '2026-11-23T02:56:57-05:00',
            badgeDurationDays: 28,
            headingId: 'tratamientos-video-title',
            heading: 'Un momento de <span class="text-brand-green">calma</span> en tu tratamiento',
            body: 'Mientras tu cabello se cuida, un masajeador recorre todo el cuero cabelludo con movimientos suaves, de la raíz hacia atrás. Es la pausa que acompaña nuestros lavados y tratamientos capilares.',
            ctaLabel: 'Agendar mi Tratamiento',
            ctaMessage: 'Hola, vi el video del masaje capilar en su web y quiero agendar un tratamiento.',
            alt: "Masaje de cuero cabelludo con masajeador de varillas durante un tratamiento capilar en Narbo's Salón Spa Chía",
            ariaLabel: 'Reproducir video: Masaje de Cuero Cabelludo en Chía'
        },
        gallery: [
             {
                type: 'logo-card',
                layout: 'vertical',
                src: 'images/brand/logo_narbos.webp',
                title: "Spa Capilar",
                subtitle: "Relajación y Salud",
                alt: "Lavado y masaje capilar profundo"
            },
            {
                type: 'logo-card',
                layout: 'vertical',
                src: 'images/brand/logo_narbos.webp',
                title: "Nutrición",
                alt: "Aplicación de tratamiento nutritivo"
            },
            {
                type: 'logo-card',
                layout: 'horizontal',
                src: 'images/brand/logo_narbos.webp',
                title: "Brillo Extremo",
                alt: "Cabello sano y brillante"
            },
            {
                type: 'logo-card', 
                layout: 'horizontal',
                src: 'images/brand/logo_narbos.webp', 
                title: "Resultados Visibles",
                subtitle: "Salud Capilar",
                alt: "Cabello recuperado tras tratamiento"
            }
        ]
    },
    'estetica': {
        metaTitle: "Spa y Estética en Chía y Cajicá | Narbo's",
        metaDescription: "¿Buscas un spa en Chía o Cajicá? Disfruta de masajes relajantes, limpiezas faciales profundas y tratamientos corporales en Narbo's.",
        hero: {
            title: "Spa y Estética <span class=\"text-brand-green\">en Chía y Cajicá</span>",
            subtitle: "Relájate y renueva tu piel con nuestros masajes y tratamientos faciales en Chía, muy cerca de Cajicá.",
            imageSrc: "images/pages/estetica/cabina-doble-spa-estetica-chia.webp",
            imageSrcMobile: "images/pages/estetica/cabina-doble-spa-estetica-chia-mobile.webp",
            imageAlt: "Cabina profesional doble para masajes y spa en Narbo's Chía",
            eyebrow: "Estética y spa · Chía",
            ctaMessage: "Hola, vengo de la página de estética y spa de la web de Narbo's y quiero agendar una cita"
        },
        gallery: [
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/estetica/limpieza-facial-profunda-proceso.webp',
                title: "Limpieza Facial",
                subtitle: "Procedimiento Profesional",
                alt: "Limpieza facial profunda realizada por experta"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/estetica/masaje-relajante-profesional-chia.webp',
                title: "Masaje Relajante",
                subtitle: "Relax Total",
                alt: "Masaje relajante profesional en cabina"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/estetica/masaje-relajante-piedras-calientes-espalda-chia.webp',
                title: "Relax Total",
                subtitle: "Espalda",
                alt: "Masaje de piedras calientes espalda"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/estetica/tratamiento-despigmentante-mascarilla-facial.webp',
                title: "Despigmentante",
                subtitle: "Mascarilla",
                alt: "Tratamiento con mascarilla facial"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/estetica/radiofrecuencia-reduccion-corporal-chia.webp',
                title: "Moldeamiento Corporal",
                alt: "Radiofrecuencia para reducción y moldeo"
            },
            {
                type: 'image',
                layout: 'horizontal',
                src: 'images/pages/estetica/masaje-descontracturante-cuerpo-chia.webp',
                title: "Descontracturante",
                subtitle: "Alivio y Bienestar",
                alt: "Masaje descontracturante profesional"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/estetica/antes-despues-moldeamiento-corporal-chia.webp',
                title: "Resultados Reales",
                subtitle: "Moldeo Corporal",
                alt: "Testimonio visual antes y después de moldeamiento corporal y reducción en Narbo's Chía"
            }
        ]
    },
    'limpieza-facial': {
        hero: {
            eyebrow: "Estética · Chía",
            title: "Limpieza Facial Profunda <span class=\"text-brand-green\">en Chía</span>",
            subtitle: "Tu piel merece un respiro. Elimina impurezas y recupera tu brillo natural con nuestro protocolo experto.",
            imageSrc: "images/pages/estetica/limpieza-facial-profunda-spa-chia.webp",
            imageSrcMobile: "images/pages/estetica/limpieza-facial-profunda-spa-chia-mobile.webp",
            imageAlt: "Limpieza Facial Profunda en Chía",
            breadcrumb: "Limpieza Facial",
            ctaMessage: "Hola, vengo de la página de limpieza facial de la web de Narbo's y quiero agendar una cita"
        },
        metaTitle: "Limpieza Facial Profunda en Chía | Extracción e Impurezas | Narbo's",
        metaDescription: "Recupera la pureza de tu piel con nuestra limpieza facial profunda en Chía. Alta frecuencia, extracción de puntos negros y nutrición para tu cutis.",
        gallery: [
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/estetica/alta-frecuencia-facial-narbos.webp',
                title: "Alta Frecuencia",
                subtitle: "Tecnología Facial",
                alt: "Tratamiento facial con alta frecuencia"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/estetica/terapia-led-facial-chia.webp',
                title: "Terapia LED",
                subtitle: "Rejuvenecimiento",
                alt: "Mascarilla LED para tratamiento facial avanzado"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/estetica/limpieza-facial-profunda-proceso.webp',
                title: "Limpieza Profunda",
                alt: "Proceso de extracción y limpieza facial"
            },
            {
                type: 'image',
                layout: 'horizontal',
                src: 'images/pages/estetica/microdermoabrasion-hidrofacial-equipos-chia.webp',
                title: "Tecnología Avanzada",
                subtitle: "Resultados visibles",
                alt: "Equipos de hidrofacial y microdermoabrasión"
            }
        ]
    },
    'depilacion-corporal': {
        metaTitle: "Depilación con cera en Chía y Cajicá | Narbo's Salón Spa",
        metaDescription: "Depilación corporal con cera en Chía y Cajicá: piernas, axilas y bikini, con protocolo higiénico y cera de alta calidad. Reserva por WhatsApp.",
        hero: {
            title: "Depilación Corporal <span class=\"text-brand-green\">con Cera</span>",
            subtitle: "Experimenta la máxima suavidad con técnicas profesionales y productos de alta calidad para el cuidado de tu piel.",
            imageSrc: "images/pages/estetica/experiencia-spa-depilacion-sin-dolor.webp",
            imageSrcMobile: "images/pages/estetica/experiencia-spa-depilacion-sin-dolor-mobile.webp",
            imageAlt: "Experiencia de depilación spa en Narbo's Salón Chía",
            eyebrow: "Depilación · Chía",
            breadcrumb: "Depilación Corporal con Cera",
            ctaMessage: "Hola, vengo de la página de depilación de la web de Narbo's y quiero agendar una cita"
        },
        gallery: [
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/estetica/limpieza-facial-profunda-proceso.webp',
                title: "Higiene Total",
                alt: "Protocolos de bioseguridad en depilación"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/estetica/spa-hero.webp',
                title: "Piel Suave",
                alt: "Resultado de piel suave post-depilación"
            },
            {
                type: 'logo-card',
                layout: 'horizontal',
                src: 'images/brand/logo_narbos.webp',
                title: "Narbo's Estética",
                alt: "Logo Narbo's Salon"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/estetica/depilacion-cera-piernas-chia.webp',
                title: "Piel de Seda",
                subtitle: "Piernas Perfectas",
                alt: "Depilación profesional de piernas con cera en Narbo's Salón Spa"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/estetica/experiencia-spa-depilacion-sin-dolor.webp',
                title: "Experiencia Spa",
                subtitle: "Máximo Confort",
                alt: "Depilación de axilas en ambiente relajante y profesional"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/estetica/servicio-depilacion-integral-chia.webp',
                title: "Suavidad Integral",
                subtitle: "Cuidado Profesional",
                alt: "Servicio de depilación integral con cera de alta calidad"
            }
        ]
    },
    'cejas-y-pestanas': {
        galleryOptions: { isolateItems: true }, // Aísla cada item de la galería (comportamiento solicitado)
        metaTitle: "Cejas y pestañas en Chía | Laminado, lifting y henna - Narbo's",
        metaDescription: "Diseño de cejas y pestañas en Chía y Cajicá: laminado de cejas, henna, lifting y extensiones de pestañas. Reserva por WhatsApp.",
        hero: {
            title: "Cejas y <span class=\"text-brand-green\">Pestañas</span>",
            subtitle: "Tu mirada es tu carta de presentación. Diseños personalizados para realzar tu belleza natural con elegancia.",
            imageSrc: "images/pages/estetica/microblading-cejas-despues.webp",
            imageSrcMobile: "images/pages/estetica/microblading-cejas-despues-mobile.webp",
            imageAlt: "Cejas y pestañas perfectas en Narbo's Salon",
            eyebrow: "Estética · Chía",
            breadcrumb: "Cejas y Pestañas",
            ctaMessage: "Hola, vengo de la página de cejas y pestañas de la web de Narbo's y quiero agendar una cita"
        },
        gallery: [
             {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/estetica/microblading-cejas-despues.webp',
                title: "Diseño Microblading",
                subtitle: "Resultado Final",
                alt: "Cejas pelo a pelo resultado final",
                subImages: [
                    {
                        src: 'images/pages/estetica/microblading-cejas-antes.webp',
                        alt: 'Cejas antes del procedimiento'
                    }
                ]
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/estetica/masaje-facial-relajante-narbos.webp', // Fallback/Existing image
                title: "Lifting de Pestañas",
                alt: "Pestañas naturales curvadas"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/estetica/depilacion-hilo-facial-estetica-chia.webp', 
                title: "Depilación con Hilo",
                alt: "Técnica milenaria de depilación con hilo para una definición perfecta de cejas"
            },
            {
                type: 'logo-card',
                layout: 'logo-filler',
                src: 'images/brand/logo_narbos.webp',
                title: "Narbo's Excellence",
                alt: "Sello de calidad Narbo's Salon"
            },
            {
                type: 'image',
                layout: 'horizontal',
                src: 'images/pages/estetica/spa-hero.webp',
                title: "Mirada Impactante",
                subtitle: "Belleza Natural",
                alt: "Cliente satisfecha con diseño de cejas"
            },
            {
                type: 'logo-card',
                layout: 'logo-filler',
                src: 'images/brand/logo_narbos.webp',
                title: "Cuidado Experto",
                alt: "Branding Narbo's Salon Spa"
            }
        ]
    },
    'spa-facial-integral': {
        hero: {
            eyebrow: "Estética · Chía",
            title: "Limpieza Facial y Spa Facial <span class=\"text-brand-green\">en Chía</span>",
            subtitle: "Renueva tu piel y relaja tu cuerpo con nuestros servicios profesionales.",
            imageSrc: "images/pages/estetica/spa-hero.webp",
            imageAlt: "Spa y Estética en Chía",
            breadcrumb: "Spa Facial",
            ctaMessage: "Hola, vengo de la página de spa facial de la web de Narbo's y quiero agendar una cita"
        },
        metaTitle: "Limpieza Facial y Spa Facial en Chía | Narbo's",
        metaDescription: "Vive una experiencia de lujo con nuestro Spa Facial Integral en Chía. Hidratación, masajes faciales y terapias de rejuvenecimiento en un ambiente único.",
        video: {
            id: 'b5hfY4Cuc2w',
            // Portada con el estilo de los Shorts (PortadaNarbos, una sola foto, «Facial») sobre
            // el fotograma de los 8 s del propio Short (alta frecuencia encendida). Su miniatura
            // `oar2` de YouTube cae en un fundido con dos caras superpuestas.
            poster: 'images/pages/estetica/video-limpieza-facial-alta-frecuencia-chia.webp',
            headingId: 'spa-facial-video-title',
            heading: 'Conoce la experiencia <span class="text-brand-green">en cabina</span>',
            body: 'Así es la limpieza facial profunda: después de la extracción, la alta frecuencia calma, desinflama y desinfecta la piel. Todo en cabina privada y con protocolos de bioseguridad.',
            ctaLabel: 'Agendar mi Spa Facial',
            ctaMessage: 'Hola, vi el video del spa facial en su web y quiero agendar mi cita.',
            alt: "Limpieza facial con alta frecuencia en cabina en Narbo's Salón Spa Chía",
            ariaLabel: 'Reproducir video: Limpieza Facial con Alta Frecuencia en Chía'
        },
        gallery: [
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/estetica/masaje-facial-relajante-narbos.webp',
                title: "Masaje Facial",
                subtitle: "Relajación Profunda",
                alt: "Masaje facial relajante en Narbo's"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/estetica/limpieza-facial-profunda-spa-chia.webp',
                title: "Alta Frecuencia",
                subtitle: "Limpieza Profunda",
                alt: "Limpieza facial con alta frecuencia"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/estetica/microdermoabrasion-hidrofacial-equipos-chia.webp',
                title: "Hidrofacial",
                alt: "Sesión de hidrofacial profesional"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/estetica/tratamiento-despigmentante-mascarilla-facial.webp',
                title: "Mascarilla",
                subtitle: "Nutrición Intensiva",
                alt: "Mascarilla facial nutritiva"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/estetica/spa-hero.webp',
                title: "Ambiente Spa",
                alt: "Cabina de estética y spa"
            },
            {
                type: 'image',
                layout: 'horizontal',
                src: 'images/pages/estetica/microdermoabrasion-hidrofacial-equipos-chia.webp',
                title: "Equipos de Vanguardia",
                subtitle: "Tecnología Estética",
                alt: "Equipamiento de hidrofacial y estética"
            }
        ]
    },

    'masajes-relajantes': {
        hero: {
            eyebrow: "Spa · Chía",
            title: "Masajes <span class=\"text-brand-green\">en Chía</span>",
            subtitle: "Desconecta del mundo y reconecta contigo mismo. Una experiencia sensorial única para cuerpo y mente.",
            imageSrc: "images/pages/estetica/masaje-relajante-profesional-chia.webp",
            imageAlt: "Masaje relajante profesional en Chía",
            breadcrumb: "Masajes Relajantes",
            ctaMessage: "Hola, vengo de la página de masajes de la web de Narbo's y quiero agendar una cita"
        },
        metaTitle: "Masajes en Chía: relajante, descontracturante y drenaje | Narbo's",
        metaDescription: "Masajes en Chía: relajante de 1 hora con piedras calientes, descontracturante de espalda o de cuerpo completo y drenaje linfático. Agenda tu cita en Narbo's.",
        gallery: [
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/estetica/zona-de-masajes-relajantes-spa-chia.webp',
                title: "Zona de Relax",
                subtitle: "Máximo Bienestar",
                alt: "Ambiente exclusivo de spa y masajes relajantes en Narbo's Chía"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/estetica/masaje-relajante-profesional-chia.webp',
                title: "Masaje Profesional",
                subtitle: "Alivio de Tensión",
                alt: "Masaje descontracturante y relajante profesional"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/estetica/terapia-piedras-calientes-spa-chia.webp',
                title: "Terapia de Piedras",
                subtitle: "Relajación Profunda",
                alt: "Terapia con piedras calientes volcánicas en Narbo's Chía"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/estetica/cabinas-spa-estetica-narbos.webp',
                title: "Nuestras Cabinas",
                subtitle: "Ambiente Controlado",
                alt: "Cabinas de spa privadas y relajantes"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/estetica/masaje-relajante-piedras-calientes-espalda-chia.webp',
                title: "Alivio de Tensión",
                subtitle: "Masaje de Espalda",
                alt: "Masaje enfocado en espalda con piedras calientes"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/estetica/masaje-descontracturante-cuerpo-chia.webp',
                title: "Descontracturante",
                alt: "Masaje profundo de cuerpo completo"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/estetica/radiofrecuencia-reduccion-corporal-chia.webp',
                title: "Moldeamiento",
                subtitle: "Cuidado Corporal",
                alt: "Tratamiento corporal estético"
            },
            {
                type: 'image',
                layout: 'horizontal',
                src: 'images/pages/estetica/masaje_reductor.webp',
                title: "Técnicas Especializadas",
                subtitle: "Bienestar Corporal",
                alt: "Masaje reductor y técnicas de spa"
            }
        ]
    },
    'unas-spa': {
        hero: {
            eyebrow: "Uñas y spa · Chía",
            title: "Salón de Uñas <span class=\"text-brand-green\">en Chía</span>",
            subtitle: "Elige tu servicio: manicure y pedicure, uñas acrílicas y en gel, o diseños de nail art.",
            imageSrc: "images/pages/unas/diseno-unas-elegantes-chia-narbos-spa.webp",
            imageAlt: "Diseño de uñas elegantes y sofisticadas en Narbo's Chía",
            ctaMessage: "Hola, vengo de la página de uñas de la web de Narbo's y quiero agendar una cita"
        },
        metaTitle: "Uñas en Chía y Cajicá | Salón de Uñas - Narbo's Salón Spa",
        metaDescription: "Salón de uñas en Chía y Cajicá, cerca de Fontanar: manicure, pedicure, uñas acrílicas, gel, polygel y nail art. Mira cada servicio y reserva por WhatsApp.",
        gallery: [
            // Trabajo real, el mismo del post de la ficha del 2026-12-30. Lo más
            // reciente va primero: «Ver más fotos» esconde el final. En grande, junto a la de
            // Papá Noel, para que la rejilla y el corte queden sin huecos.
            {
                type: 'image',
                layout: 'featured-video',
                src: 'images/pages/unas/manicure-francesa-unas-cortas-chia-narbos.webp',
                srcMobile: 'images/pages/unas/manicure-francesa-unas-cortas-chia-narbos-mobile.webp',
                title: "Manicure Francesa",
                subtitle: "Uñas cortas, punta blanca clásica",
                addedAt: '2026-12-30T08:00:00-05:00',
                badgeDurationDays: 28,
                alt: "Manicure francesa en uñas cortas con base rosa translúcida y punta blanca fina en Narbo's Salón Spa, Chía"
            },
            // Trabajo real del 2026-12-11, el mismo del post de la ficha del 2026-12-23. Va en grande
            // (2×2 en escritorio, 1×2 en móvil).
            {
                type: 'image',
                layout: 'featured-video',
                src: 'images/pages/unas/unas-navidenas-papa-noel-reno-chia-narbos.webp',
                srcMobile: 'images/pages/unas/unas-navidenas-papa-noel-reno-chia-narbos-mobile.webp',
                title: "Uñas de Navidad",
                subtitle: "Papá Noel, reno y copos de nieve",
                addedAt: '2026-12-23T08:00:00-05:00',
                badgeDurationDays: 19,
                alt: "Uñas almendra decoradas para Navidad con Papá Noel, reno de cuernos dorados, copos de nieve y lazos en Narbo's Salón Spa, Chía"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/unas/manicure-spa.webp',
                title: "Manicure Spa",
                subtitle: "Relajación total",
                alt: "Servicio de Manicure Spa completo"
            },
            {
                type: 'image',
                layout: 'featured-video', // Movidó aquí para encajar con el vertical en móvil (1+1 cols) y escritorio (1+2+1 cols de squares)
                src: 'images/pages/unas/unas-acrilicas-tendencia-2026-chia.webp', // Actualizado a la imagen tendencia 2026
                title: "Extensiones & Nail Art",
                subtitle: "Diseños exclusivos",
                alt: "Uñas acrílicas y diseños artísticos personalizados"
            },
            // Trabajo real del 2026-11-21, el mismo del post de la ficha. Dos verticales tras
            // el destacado (la rejilla se cuadra con las dos navideñas de abajo).
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/unas/unas-decoradas-espirales-estrella-chia-narbos.webp',
                title: "Uñas Decoradas",
                subtitle: "Trabajo real en Narbo's",
                addedAt: '2026-11-21T08:00:00-05:00',
                badgeDurationDays: 28,
                alt: "Uñas almendra decoradas a mano alzada con espirales vino, puntos, caritas y una estrella en Narbo's Salón Spa, Chía"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/unas/unas-decoradas-espirales-caritas-chia-narbos.webp',
                title: "Nail Art a Mano Alzada",
                subtitle: "Cada uña distinta",
                alt: "Manos cruzadas con uñas decoradas: espirales color vino, puntos negros sobre nude y caritas sobre blanco"
            },
            // Uñas navideñas reales (fotos del 2026-12-05): la francesa va con el post de la ficha
            // del 2026-12-14 y el nail art con el del 16. Entran las dos juntas para que la rejilla
            // pase a 4×5 en escritorio sin huecos.
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/unas/manicure-francesa-navidena-copos-nieve-chia-narbos.webp',
                title: "Francesa Navideña",
                subtitle: "Azul hielo y copos de nieve",
                addedAt: '2026-12-14T08:00:00-05:00',
                badgeDurationDays: 28,
                alt: "Manicure francesa almendra con base nude, punta azul hielo y copos de nieve blancos en Narbo's Salón Spa, Chía"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/unas/unas-navidenas-nail-art-chia-narbos.webp',
                title: "Nail Art Navideño",
                subtitle: "Un diseño en cada uña",
                addedAt: '2026-12-14T08:00:00-05:00',
                badgeDurationDays: 28,
                alt: "Uñas cortas con nail art navideño a mano alzada en vino, amarillo y naranja, con espiral y detalles de temporada"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/unas/pedicure-spa.webp',
                title: "Pedicure Spa",
                subtitle: "Bienestar para tus pies",
                alt: "Pedicure Spa con masaje relajante"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/unas/esmaltado-semi.webp',
                title: "Esmaltado Semipermanente",
                alt: "Uñas con esmaltado de larga duración"
            },
            {
                type: 'image',
                layout: 'horizontal',
                src: 'images/pages/unas/disenos-nailart.webp',
                title: "Tendencias Nail Art",
                subtitle: "Creatividad sin límites",
                alt: "Variedad de diseños de uñas modernos"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/unas/retiro-semi.webp',
                title: "Cuidado de Uñas",
                alt: "Retiro profesional de esmalte y cuidado"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/unas/diseno-unas-arte-mano-alzada-chia.webp',
                title: "Arte a Mano Alzada",
                subtitle: "Diseño exclusivo",
                alt: "Diseño de uñas a mano alzada en Chía"
            }
        ]
    },
    'unas-acrilicas-gel': {
        hero: {
            eyebrow: "Uñas y spa · Chía",
            title: "Uñas Acrílicas y Gel en Chía: <span class=\"text-brand-green\">Diseños que Enamoran</span>",
            subtitle: "Luce unas manos impecables con nuestras técnicas avanzadas en Polygel, Acrílico y Nail Art exclusivo. Calidad y belleza en cada detalle.",
            imageSrc: "images/pages/unas/unas-decoradas-personalizadas-narbos-salon-spa-chia-cundinamarca.webp",
            imageAlt: "Diseños de Uñas Personalizadas en Narbos Salon Spa",
            breadcrumb: "Acrílicas y Gel",
            ctaMessage: "Hola, vengo de la página de uñas acrílicas y gel de la web de Narbo's y quiero agendar una cita"
        },
        metaTitle: "Uñas acrílicas y en gel en Chía | Narbo's Salón Spa",
        metaDescription: "Uñas acrílicas, polygel y uñas en gel en Chía y Cajicá: esculpidas a medida, diseños personalizados y mantenimiento. Reserva por WhatsApp.",
        gallery: [
            {
                type: 'image',
                layout: 'featured-video',
                src: 'images/pages/unas/manicure-peluqueria-en-chia-narbos-salon.webp',
                srcMobile: 'images/pages/unas/manicure-peluqueria-en-chia-narbos-salon-mobile.webp',
                title: "Efecto Cat-Eye Borgoña",
                subtitle: "Uñas Esculpidas & Brillo Magnético",
                alt: "Manicure profesional con efecto cat eye borgoña brillante en Narbo's Chía",
                addedAt: '2026-08-01'
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/unas/estudios-de-manicure-chia-diseno-unas-narbos.webp',
                srcMobile: 'images/pages/unas/estudios-de-manicure-chia-diseno-unas-narbos-mobile.webp',
                title: "Manicure Ruso Blanco Milk",
                subtitle: "Elegancia & Acabado Impecable",
                alt: "Manicure blanco lechoso de alta precisión en Narbo's Salón Spa Chía",
                addedAt: '2026-08-01'
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/unas/manicure-diseno-flores-vino-tinto-chia-narbos.webp',
                srcMobile: 'images/pages/unas/manicure-diseno-flores-vino-tinto-chia-narbos-mobile.webp',
                title: "Diseño Vino & Flores",
                subtitle: "Nail Art Elegante & Delicado",
                alt: "Manicure con diseño floral en tono vino tinto realizado en Narbo's Chía",
                addedAt: '2026-08-01'
            },
            // Trabajo real del 2026-11-25, el mismo del post de la ficha. Horizontal (2×1):
            // cierra la rejilla en 4×5 en escritorio (20 celdas) y 2×9 en móvil (18), sin huecos.
            {
                type: 'image',
                layout: 'horizontal',
                src: 'images/pages/unas/unas-polygel-francesa-mono-3d-chia-narbos.webp',
                title: "Uñas Polygel",
                subtitle: "Francesa con moño 3D · Trabajo real",
                addedAt: '2026-11-25T12:00:00-05:00',
                badgeDurationDays: 28,
                alt: "Uñas polygel en forma almendra con base rosada, manicure francesa blanca, moño 3D y glitter iridiscente en Narbo's Salón Spa, Chía"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/unas/manicure-spa.webp',
                title: "Manicure Spa",
                subtitle: "Limpieza profunda",
                alt: "Servicio de Manicure Spa completo"
            },
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/unas/unas-decoradas-personalizadas-narbos-salon-spa-chia-cundinamarca.webp',
                title: "Nail Art & Diseño",
                subtitle: "Arte a mano alzada",
                alt: "Uñas acrílicas y diseños artísticos personalizados"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/unas/manicure-ruso-detalle-perfecto-narbos.webp',
                title: "Manicure Ruso",
                alt: "Detalle de manicure ruso con acabado impecable"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/unas/manicure-diseno-unas-glitter-elegantes-narbos-salon-spa-chia.webp',
                title: "Diseño con Glitter",
                alt: "Uñas decoradas con glitter y destellos"
            },
            {
                type: 'image',
                layout: 'horizontal',
                src: 'images/pages/unas/disenos-nailart.webp',
                title: "Tendencias 2026",
                subtitle: "Creatividad extrema",
                alt: "Variedad de diseños de uñas modernos"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/unas/diseno-unas-arte-mano-alzada-chia.webp',
                title: "Nail Art",
                alt: "Diseños personalizados hechos a mano"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/unas/esmaltado-semi.webp',
                title: "Esmaltado Semipermanente",
                alt: "Uñas con brillo de larga duración"
            }
        ]
    },
    'manicure-pedicure': {
        hero: {
            eyebrow: "Uñas y spa · Chía",
            title: "Manicure y Pedicure Spa <span class=\"text-brand-green\">en Chía</span>",
            subtitle: "Disfruta de una experiencia relajante con nuestros rituales de spa. Cuidado, higiene y esmaltado perfecto en un ambiente exclusivo.",
            imageSrc: "images/pages/unas/IMG_3645.webp",
            imageAlt: "Pedicura profesional spa de alta calidad en Narbo's Chía",
            breadcrumb: "Manicure y Pedicure",
            ctaMessage: "Hola, vengo de la página de manicure y pedicure de la web de Narbo's y quiero agendar una cita"
        },
        metaTitle: "Spa de Uñas en Chía y Cajicá | Manicure y Pedicure - Narbo's",
        metaDescription: "¿Buscas spa de uñas en Chía o Cajicá? Disfruta de manicure, pedicure y rituales de relajación con esmaltado semipermanente en Narbo's.",
        gallery: [
            {
                type: 'image',
                layout: 'vertical',
                src: 'images/pages/unas/manicure-spa.webp',
                title: "Manicure Spa",
                subtitle: "Relajación total",
                alt: "Sesión de manicure spa relajante"
            },
            {
                type: 'image',
                layout: 'featured-video',
                src: 'images/pages/unas/pedicure-spa-relax-experiencia-chia.webp',
                title: "Pedicure Spa",
                subtitle: "Bienestar para tus pies",
                alt: "Experiencia completa de pedicure spa"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/unas/servicio-pedicura-spa-profesional-chia.webp',
                width: 1051,
                height: 1280,
                title: "Pedicura Profesional",
                subtitle: "Salud y Bienestar",
                alt: "Pedicura profesional spa en Narbo's Chía"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/unas/esmaltado-semi.webp',
                title: "Brillo Duradero",
                alt: "Uñas perfectas por 21 días"
            },
            {
                type: 'image',
                layout: 'horizontal',
                src: 'images/pages/unas/manicura-perfecta-tono-vino-elegante-narbos-salon-spa-chia.webp',
                title: "Clásicos Elegantes",
                subtitle: "Tono vino profundo",
                alt: "Manicura elegante en color vino"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/unas/retiro-semi.webp',
                title: "Cuidado Técnico",
                alt: "Retiro seguro de semipermanente"
            },
            {
                type: 'image',
                layout: 'square',
                src: 'images/pages/unas/manicure-diseno-premium-narbos-salon-spa-chia-cundinamarca-belleza-integral.webp',
                title: "Belleza Integral",
                alt: "Detalle de manicura de alta calidad"
            }
        ]
    }
});
