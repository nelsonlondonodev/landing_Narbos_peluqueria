# Changelog

Todos los cambios notables de este proyecto se documentan en este archivo, en orden cronológico inverso (más reciente arriba).

> Este historial se centra en el *qué y por qué* de cada release. Para el estado de arquitectura actual, ver [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

---

## 🕐 El horario ya no se consulta desde el navegador v2.8.106 (2 de enero de 2027)

*   **Horario**: la web lee `datos/horario.json` de nuestro servidor en lugar de llamar a Google en cada visita, que se facturaba. Conserva los festivos y calcula «abierto/cerrado» con la hora de Bogotá.
*   **Tarea diaria**: el workflow «Horario diario» consulta la ficha a las 00:10 de Bogotá y sube solo ese archivo. Si falla, queda el último horario bueno.
*   **Seguridad**: la clave de Google para el navegador sale del código.
*   **Versión**: `v2.8.106`.

---

## 🍯 Color sin decoloración en la home v2.8.105 (2 de enero de 2027)

*   **Home**: el Short del color sin decoloración (`I77FV_2xeNo`) encabeza la galería de vídeos, con su `VideoObject`. La página de color conserva el testimonio de las dos hermanas.
*   **Reseñas**: la cifra de Google pasa a 403.
*   **Versión**: `v2.8.105`.

---

## 💅 Galerías con «Ver más fotos» v2.8.104 (30 de diciembre de 2026)

*   **Galerías de fotos**: las largas (uñas, maquillaje y, en móvil, acrílicas y gel) enseñan hasta 4 filas en escritorio y 6 en móvil, y el resto se abre con «Ver más fotos». El corte es automático y sin huecos (`js/utils/rejillaBento.js`). Evento de Clarity `ver_mas_fotos`.
*   **Página de uñas**: entra la manicure francesa en uñas cortas del post de la ficha, y las dos fotos más recientes pasan al principio.
*   **Refactor**: el botón «Ver más» se comparte con la galería de vídeos de la home (`VerMasButton.js`).
*   **Versión**: `v2.8.104`.

---

## 💬 Dos hermanas cuentan su color v2.8.103 (28 de diciembre de 2026)

*   **Página de color**: el vídeo pasa a ser el testimonio de Marcela y Jimena (Short `SYkXX95iWMM`), con portada, etiqueta «Nuevo» y mensaje de WhatsApp propios. Sustituye al antes y después de agosto, que sigue en la galería de la home.
*   **Galería de color**: entra la foto de un rubio con raíz oscura en lugar de la tarjeta grande del logo.
*   **Home**: el testimonio encabeza la galería de vídeos.
*   **Versión**: `v2.8.103`.

---

## 🛡️ Privacidad y datos en un solo sitio v2.8.102 (26 de diciembre de 2026)

*   **Consentimiento**: Clarity ya no se carga por su cuenta en cada página. En Europa espera al «Aceptar»; en Colombia sigue activo salvo que se rechace. El footer permite cambiar la elección, y el banner de cookies se lee mejor.
*   **Política de privacidad**: teléfono corregido y mención de Formspree.
*   **«Más de 12 años»**: la cifra se calcula con el año de apertura (2013) y sube sola cada enero, con el primer despliegue. Decía 11 desde 2025.
*   **Un solo origen**: horario, WhatsApp, Google Maps y los datos del salón en el JSON-LD salen de `js/config.js` y de la ficha de Google. El build aborta si alguien los escribe a mano o no cuadran.
*   **Mapas**: corregido el nombre del salón en los de limpieza facial y manchas en las uñas.
*   **Visor de galerías**: GLightbox se sirve desde la propia web.
*   **Interno**: el despliegue pasa las pruebas antes de compilar, `pnpm new-post` vuelve a crear artículos completos y parse5 sube a 8.1.1.
*   **Versión**: `v2.8.102`.

---

## 🕒 El horario empieza por hoy v2.8.101 (25 de diciembre de 2026)

*   **Sin mezcla de semanas**: el badge de la home y el footer ordenan los horarios en vivo de Google por fecha, empezando por «Hoy» según la hora de Chía. Antes iban de lunes a domingo, y el jueves 31 salía encima del viernes 25.
*   **Móvil**: los dos puntos del footer ya no caen solos a otra línea y la hora del badge no se parte en dos.
*   **Pruebas**: `tests/hoursRows.test.js`, con el cambio de año y la zona horaria.
*   **Versión**: `v2.8.101`.

---

## 💄 Vídeo de maquillaje con pestañas postizas v2.8.100 (25 de diciembre de 2026)

*   **Vídeo en `/servicios/maquillaje/`**: el antes y después del Short del 25 de diciembre, entre los servicios y la galería, con su `VideoObject` y un WhatsApp propio. También encabeza la galería de la home.
*   **Dos fotos del mismo trabajo** en la galería de maquillaje: el resultado y la colocación de las pestañas. La rejilla sigue sin huecos (4×7 en escritorio, 2×13 en móvil).
*   **Enlace desde cejas y pestañas**: quien busca pestañas solo para un evento llega a maquillaje, donde las postizas van incluidas.
*   **Interno**: `initSeccionVideo` pinta la sección de vídeo y retira su etiqueta «Nuevo» caducada en todas las páginas que la usan.
*   **Reseñas**: 400 en la ficha de Google.
*   **Versión**: `v2.8.100`.

---

## 🎅 Uñas de Navidad con Papá Noel v2.8.99 (23 de diciembre de 2026)

*   **Foto real en la galería de uñas**: Papá Noel, reno, copos de nieve y lazos, el mismo trabajo del post de la ficha del 23 de diciembre. Va en grande en `/servicios/unas-spa/`, con recorte propio para móvil, y la rejilla sigue sin huecos (4×6 en escritorio, 2×10 en móvil).
*   **Etiqueta «Nuevo»** hasta el 11 de enero, como las otras dos navideñas.
*   **Versión**: `v2.8.99`.

---

## 🏷️ Etiquetas «Nuevo» que caducan siempre v2.8.98 (14 de diciembre de 2026)

*   **Nail art navideño con «Nuevo»**: entró en la v2.8.97 sin fecha de alta y no mostraba la etiqueta. Ahora la lleva como la francesa, y las dos la pierden el 11 de enero.
*   **Fuera las etiquetas perpetuas**: tres fotos de uñas acrílicas del 1 de agosto (Cat-Eye Borgoña, Ruso Blanco Milk y Vino & Flores) llevaban `isNew: true` y seguían diciendo «Nuevo» cuatro meses y medio después. Se quita la marca y la opción de `newBadge.js`: toda etiqueta lleva `addedAt` y caduca sola en el navegador.
*   **Guarda**: `tests/newBadge.test.js` comprueba la caducidad y falla si algún dato usa `isNew` o una fecha de alta que no se lee.
*   **Versión**: `v2.8.98`.

---

## 💅 Uñas navideñas en la galería v2.8.97 (14 de diciembre de 2026)

*   **Trabajo real de temporada**: dos fotos nuevas en la galería de `/servicios/unas-spa/`, en vertical detrás de las de espirales: una manicure francesa almendra con punta azul hielo y copos de nieve (la del post de la ficha del 14), con «Nuevo» 28 días, y un nail art navideño con un diseño distinto en cada uña (su post va el 16). Entran juntas para que la rejilla pase a 4×5 en escritorio sin huecos.
*   **Datos de Google**: sync de reseñas y horarios; la cifra sube a 392.
*   **Versión**: `v2.8.97`.

---

## 🖼️ Visor de fotos en todas las galerías v2.8.96 (13 de diciembre de 2026)

*   **Galerías sin visor**: en las cinco páginas de estética y en el hub de uñas, al pulsar una foto el navegador abría el `.webp` suelto, sin flechas ni botón de cerrar. En estética, el visor (GLightbox) se creaba antes de que el controlador pintara la galería tras un `import()` asíncrono. Al hub de uñas le faltaban el CSS y el JS de GLightbox. Ahora las 13 galerías abren el visor.
*   **GLightbox fijado**: cejas, depilación y limpieza facial lo cargaban del repo de GitHub, sin versión ni `defer`. Pasan a la 3.3.1 con `defer`, como el resto.
*   **Un solo camino para las galerías**: `pintarGaleria()` (`js/utils/galeria.js`) pinta el bento y engancha el visor después, también si la galería ya llega pintada. Sustituye las cinco copias del pintado y las siete de la configuración del visor. Fuera el código muerto de alrededor: `GalleryController`, `initBentoGallery` y el `renderGallery` del hub de peluquería.
*   **Guarda**: `tests/visorGalerias.test.js` falla si una página con galería no carga GLightbox 3.3.1 con `defer` antes de sus módulos, o si otro archivo pinta una galería o crea el visor por su cuenta.
*   **Datos de Google**: sync de reseñas y horarios; la cifra sube a 391.
*   **Versión**: `v2.8.96`.

---

## 📍 Ubicación exacta en el schema v2.8.95 (12 de diciembre de 2026)

*   **Schema del negocio**: el `geo` del JSON-LD ponía el salón en el centro de Chía (4.8617, -74.0539), a unos 2,8 km del local. Ahora usa el pin de la ficha de Google (4.880794, -74.0369066), el mismo que se dio en Bing y Foursquare. Las 29 páginas que llevan `geo` lo publican con la coordenada nueva.
*   **Ubicación en un solo sitio**: dirección y coordenadas salen de `siteConfig.location`. De ahí se arman el texto del footer y el `PostalAddress` y el `geo` que el SSG escribe en cada `BeautySalon`. Los 14 HTML fuente ya no llevan `geo` escrito a mano y sobra la guarda que comparaba las dos copias de la dirección. Refactor comprobado contra el build anterior: mismas páginas, mismo HTML salvo los hashes de los assets.
*   **Datos de Google**: sync de reseñas y horarios; la cifra sube a 390.
*   **Versión**: `v2.8.95`.

---

## 💇‍♀️ Extensiones con color y masaje capilar v2.8.94 (11 de diciembre de 2026)

*   **Página de extensiones**: su vídeo pasa a ser el Short de extensiones con color y masaje capilar (`wpW8aBpSB1M`), con la portada antes/después como póster y la etiqueta «Nuevo» durante 28 días.
*   **Historia de clienta**: componente nuevo (`HistoriaClienta`) que enseña a una misma clienta de principio a fin, encima de la galería: comparador antes/después que se arrastra, cinco pasos numerados (antes, color, masaje capilar, colocación y después) en un carril deslizable con su línea de pasos, y botón al vídeo completo. Se alimenta de `pagesData[clave].historias` y mide en Clarity el comparador, los pasos y el vídeo. Estrena en extensiones; las cuatro fotos que ya tenía siguen debajo, en el bento.
*   **Tarjeta de punto a punto**: deja la foto genérica repetida por una real del resultado, en 4:3.
*   **Galería de vídeos de la home**: el Short encabeza la galería y el `ItemList`; el vídeo apaisado de extensiones (`tuJcoHSWLDM`) sigue en ella.
*   **Build**: las carpetas que no son del sitio (`seo_tracking/` incluida) salen de una sola lista compartida por `build.js` y `utils.js`. Los informes locales en HTML se colaban en `dist/` y en el sitemap, y el build en local se abortaba.
*   **Datos de Google**: sync de reseñas y horarios; la cifra sube a 388.
*   **Versión**: `v2.8.94`.

---

## 💄 Fotos reales de maquillaje y recogido v2.8.93 (7 de diciembre de 2026)

*   **Galería de maquillaje**: dos fotos reales de maquillaje social con recogido de rizos, de frente y de perfil, en la primera fila del bento (`0ef81e4`). Llevan la etiqueta «Nuevo», que caduca sola el 6 de enero de 2027 (`465fef0`).
*   **Datos de Google**: sync de reseñas y horarios; la cifra sigue en 386.
*   **Versión**: `v2.8.93`.

---

## 🎬 Balayage caramelo en la galería y prueba de humo v2.8.92 (5 de diciembre de 2026)

*   **Galería de vídeos**: el Short del balayage caramelo pintado a mano con spa capilar encabeza la galería de la home y su `ItemList`; el más antiguo de los 12 pasa a «Ver más videos».
*   **Datos de Google**: la cifra de reseñas sube a 386 en la web y en el schema.
*   **Prueba de humo**: `pnpm smoke` recorre el sitemap de producción y comprueba estado, H1, canonical, og:image, JSON-LD y recursos de cada página, más redirecciones, 404 y cabeceras de seguridad (`10068b0`).
*   **Versión**: `v2.8.92`.

---

## 💇‍♀️ Extensiones con precio por unidad en el schema v2.8.91 (3 de diciembre de 2026)

*   **Schema**: las extensiones punto a punto, de adhesivo y su mantenimiento publican su precio como precio por unidad (`UnitPriceSpecification`, por punto o por par), no como el mínimo del servicio completo. Las cifras y el texto de las tarjetas no cambian (`fdeff1d`).
*   **Versión**: `v2.8.91`.

---

## 🔗 La imagen para compartir sigue al hero v2.8.90 (3 de diciembre de 2026)

*   **Imágenes para compartir automáticas**: el build escribe `og:image` y `twitter:image` con la foto del hero de cada página, igual que ya hacía con el título y la descripción; si un hero cambia, lo que se ve al compartir el enlace cambia con él. El blog y contacto, con el logo de hero, conservan la suya (`fe20830`).
*   **Versión**: `v2.8.90`.

---

## 🖼️ Imágenes para compartir al día v2.8.89 (3 de diciembre de 2026)

*   **Nosotros**: al compartir la página salía la foto del equipo de cuando se abrió la sede en 2024; ahora sale la recepción con el logo, que es su hero. La foto de 2024 pasa a la línea de tiempo «Nuestra Historia», en el hito de la nueva sede (`f584120`).
*   **Siete páginas más**: spa facial, balayage y mechas, cortes, peluquería, uñas, manicure y pedicure, y acrílicas comparten ahora la foto de su hero, la misma que se ve al entrar (`11c03c7`).
*   **Versión**: `v2.8.89`.

---

## 🎞️ Miniaturas de vídeo más ligeras v2.8.88 (3 de diciembre de 2026)

*   **Rendimiento**: los vídeos apaisados de las páginas de servicio usan la miniatura `sddefault` de YouTube (640x480, ~70 KB) en vez de `maxresdefault` (1280x720, ~200 KB); la tarjeta recorta las franjas negras y los verticales no cambian. Le quita a la página de alisados los ~170 KiB que PageSpeed marcaba en entrega de imágenes y caché (`4300365`).
*   **Versión**: `v2.8.88`.

---

## 💇‍♀️ Página de alisados y precios que no se quedan viejos v2.8.87 (2 de diciembre de 2026)

*   **Página nueva de alisados** (`/servicios/peluqueria/alisados`): sin formol, con aminoácidos y keratina orgánica, de 2 a 4 horas y desde $420.000, con preguntas frecuentes, el vídeo del alisado real y enlaces desde el menú, el hub, tratamientos capilares y el artículo de alisados (`0df7295`).
*   **Alisados, diseño**: foto real del salón (provisional) en el hero y las tarjetas, con un texto alternativo que no la presenta como alisado; en escritorio el texto y la tarjeta van en dos columnas y la página alterna las imágenes a un lado y a otro (`14cd873`, `bee46ab`, `2f5e9ad`, `1aab038`).
*   **Galería del inicio**: la encabeza el Short del botox capilar (`f8d040a`).
*   **Precios siempre al día**: la publicación se cancela si un precio escrito en el texto, en un `Offer` del schema o en una tarjeta deja de coincidir con la lista maestra; las tarjetas y los `Offer` toman su precio de ella (`0a16f72`, `5a5f3b1`, `66baeeb`).
*   **Schema**: los precios «Desde» se publican como mínimo (`minPrice`), no como tarifa exacta (`191079f`).
*   **Datos**: horarios y reseñas (384) sincronizados con Google (`470e51d`); la foto del alisado y el formato «Desde» en un solo sitio (`4f594bf`).
*   **Versión**: `v2.8.87`.

---

## 🖼️ Imagen para compartir de contacto v2.8.86 (28 de noviembre de 2026)

*   **Fallo corregido**: al compartir la página de contacto no salía foto, porque la imagen enlazada ya no existía; ahora es la de la recepción (`dbba404`).
*   **Versión**: `v2.8.86`.

---

## 🛡️ Publicación y servidor más seguros v2.8.85 (28 de noviembre de 2026)

*   **Servidor limpio**: la publicación borra lo que ya no forma parte del sitio, y se cancela si la compilación sale incompleta (`69c76d9`).
*   **Publicación**: acciones fijadas por commit, permiso de solo lectura y verificación de la identidad del servidor (`2f396e5`).
*   **Herramientas**: de 44 avisos de seguridad a ninguno; `html-minifier-terser` y `sharp` sustituyen a las librerías antiguas, y las páginas legales se publican minificadas (`d0f63ec`).
*   **Dominio**: `www` redirige a `narbossalon.com`.
*   **Cabeceras**: `Strict-Transport-Security` y `Permissions-Policy`; sin `no-store` en el HTML para que «atrás» sea instantáneo (`aaf5ee5`).
*   **Versión**: `v2.8.85`.

---

## 🧭 Menú de servicios rehecho v2.8.84 (28 de noviembre de 2026)

*   **Fallo corregido**: en la sección de servicios del inicio, «Peluquería» se pintaba de blanco sobre el panel blanco y desaparecía del menú (`e1aafa9`).
*   **Desplegable**: abre con ratón, clic, toque y teclado, no se cierra al cruzar hasta el panel, resalta cada enlace y señala la página actual.
*   **Móvil en horizontal**: el panel se desplaza por dentro; antes dejaba hasta siete enlaces fuera de la pantalla (`b98011c`).
*   **Etiquetas**: «Limpieza y Spa Facial» y «Social y novias».
*   **Código**: rutas, estilos del panel y alto del header definidos en un solo sitio (`769ca72`).
*   **Versión**: `v2.8.84`.

---

## 🧖 Cada página de estética, su propia búsqueda v2.8.83 (28 de noviembre de 2026)

*   **Hub de estética**: título y encabezado «Spa y Estética en Chía y Cajicá»; los masajes quedan en su propia página y la guía de spa enlaza al hub con «spa en Chía» (`e76be53`).
*   **Spa facial**: título, encabezado y textos de entrada orientados a limpieza facial y spa facial.
*   **Enlaces del blog**: los artículos de novias y de amor y amistad dejan de apuntar a la ficha de limpieza facial, que no se indexa.
*   **Versión**: `v2.8.83`.

---

## ▶️ Botón «Ver más videos» en la galería de la home v2.8.82 (27 de noviembre de 2026)

*   **Galería de vídeos de la home**: pinta los 12 más recientes y desde tablet «Ver más videos» añade el resto de 6 en 6; en móvil la fila lateral se queda en 12. El tope pasa a ser automático, así que los 3 vídeos que se habían excluido a mano vuelven a estar accesibles (`050d5fe`).
*   **SEO y rendimiento**: el `ItemList` declara solo las tarjetas visibles al cargar y las miniaturas pasan a carga diferida.
*   **Medición**: cada pulsación envía a Clarity el evento `ver_mas_videos_home`.
*   **Versión**: `v2.8.82`.

---

## 🎬 Short del balayage castaño caramelo en la home v2.8.81 (27 de noviembre de 2026)

*   **Galería de vídeos de la home**: la encabeza el Short «Balayage Castaño Caramelo: Antes y Después en Chía» (`sIE44s_NKvc`); para mantener el tope de 12 sale de la parrilla «Corte de Cabello y Estilo de Vanguardia», que sigue en `cortes-de-pelo` (`0424034`).
*   **Datos de Google**: sincronización de reseñas (382) y horarios.
*   **Versión**: `v2.8.81`.

---

## 💅 Foto real de uñas polygel en tarjeta y galería v2.8.80 (25 de noviembre de 2026)

*   **Uñas Acrílicas y Gel**: la tarjeta de «Uñas Polygel» estrena foto real del salón en formato WebP 4:3 (`48 KB`, `960×720`) con `width`/`height` explícitos y `alt` descriptivo, y entra en la galería de `/servicios/unas-spa/unas-acrilicas-gel` como bloque horizontal con badge «Nuevo» (28 días), cerrando la rejilla sin huecos (4×5 en escritorio, 2×9 en móvil) y sumándose al array `image` del JSON-LD (`1c7a3ed`).
*   **Versión**: `v2.8.80`.

---

## 💅 Uñas Polygel desde $130.000 y tarjetas separadas v2.8.79 (25 de noviembre de 2026)

*   **Uñas Acrílicas y Gel**: «Uñas Polygel» pasa a «Desde $130.000» (básicas, diseño aparte) y se separa en su propia tarjeta frente a «Uñas Acrílicas» («Desde $160.000»), leyendo ambas desde `masterPrices` (`b1f5044`).
*   **Schema Markup**: `unas-acrilicas-gel.html` añade importes en `COP` a las ofertas del `OfferCatalog` (Acrílicas $160.000, Polygel $130.000, Press On $130.000 y Nail Art $3.000) (`1a99e54`).
*   **Versión**: `v2.8.79`.

---

## 🧴 Precio del shampoo y fechas del sitemap v2.8.78 (24 de noviembre de 2026)

*   **Tratamientos capilares**: el shampoo pasa a «Desde $12.000» (anunciaba $10.000) y la tarjeta lee el precio de `masterPrices` (`6eb44e3`).
*   **Sitemap**: los artículos llevan como `lastmod` el `dateModified` de su JSON-LD y las 19 páginas fijas van sin él, porque la fecha del build no decía cuándo habían cambiado (`f41b100`).
*   **Versión**: `v2.8.78`.

---

## 💆 Shorts de masaje y limpieza facial, laminado de cejas y depilación de caballero v2.8.77 (23 de noviembre de 2026)

*   **Tratamientos capilares**: la página estrena sección de vídeo con el Short del masaje de cuero cabelludo (`awhFr49nfpI`), con póster de la portada de la edición y su `VideoObject` generado desde el catálogo. En la home encabeza la galería de vídeos; `MC-SPNzjk0E` sale de la parrilla para no pasar de 12 (`433da68`).
*   **Spa facial**: el Short de limpieza facial con alta frecuencia (`b5hfY4Cuc2w`) pasa del iframe antiguo a la sección estándar de vídeo, con póster «Facial» sobre un fotograma real del propio Short. Sale del artículo de amor y amistad (iframe y `VideoObject`), que ahora enlaza a la sección y actualiza su `dateModified`: el vídeo ya no compite consigo mismo en dos URLs (`f2a7b56`).
*   **Cejas y pestañas**: el laminado es de cejas ($100.000), no de pestañas, y el lifting de pestañas queda en $115.000. La carta pasa a «Lifting, Laminado y Henna» y el schema suma «Laminado de Cejas» (`71de667`).
*   **Depilación corporal**: nueva carta «Depilación para Caballero» con 19 zonas con cera (rostro, torso y espalda, brazos y manos, y combos), con las ofertas en el schema (`71de667`).
*   **Datos**: horarios, reseñas (381) y sitemap sincronizados con Google (`adc36a3`, `066f1d7`, `70c263a`).
*   **Versión**: `v2.8.77`.

---

## 💅 Uñas decoradas en la galería v2.8.76 (21 de noviembre de 2026)

*   **Galería de `/servicios/unas-spa/`**: entran dos fotos reales del 21 de noviembre (uñas almendra a mano alzada con espirales vino, puntos, caritas y estrella), las mismas del post de la ficha. Verticales tras el destacado, la primera con «Nuevo» durante 28 días; la rejilla cierra sin huecos (4×4 en escritorio, 2×7 en móvil) (`7876b15`).
*   **Versión**: `v2.8.76`.

---

## 💅 Precios nuevos de uñas, depilación y corte v2.8.75 (21 de noviembre de 2026)

*   **Uñas**: manicura tradicional, secado rápido y semipermanente pasan a 25/37/58 mil y la pedicura a 32/43/63 mil; la decoración baja a «desde $3.000» y la tarjeta de diseños lee el precio de `masterPrices`. El JSON-LD de manicure-pedicure y el artículo de San Valentín se actualizan con las mismas cifras (`93c1603`).
*   **Depilación**: suben axilas, piernas y bikini. Cejas y bigote se separan (cejas 22/27 mil con cera o hilo, bigote 14 mil) y entran «Otras zonas del rostro» desde $7.000 y los pies (`16b9616`).
*   **Carta de servicios sin foto**: la carta de precios deja de ser solo de peluquería (`cartaFor()`). Entra en acrílicas y gel (dipping, rubber, gel), en manicure-pedicure (cambios de esmalte, reparación, alargamiento, efectos, decoración) y en cejas y pestañas (lifting, laminado de pestañas, henna) (`7f3e3bb`).
*   **Corte de dama**: desde $38.000; las tarjetas de corte y cepillado leen el precio de `masterPrices` (`33687b7`).
*   **Datos**: horarios, reseñas (380) y sitemap sincronizados con Google (`c5f59e9`, `39c6fe7`, `5fb4574`).
*   **Versión**: `v2.8.75`.

---

## ✨ Balayage rubio: Short y caso real v2.8.74 (19 de noviembre de 2026)

*   **Galería de vídeos de la home**: entra primero el Short del balayage rubio del 18 de noviembre (`iwFafry7iWk`), con la etiqueta «Última publicación». Para no pasar de 12 vídeos, `sz-uA1RgpVs` sale de la parrilla; sigue en el catálogo por su `VideoObject` (`36233ed`).
*   **Galería de `/servicios/peluqueria/balayage-mechas`**: el mismo trabajo entra como caso antes/después en segunda posición, con la etiqueta «Nuevo» durante 28 días. «Hidratación» pasa a vertical y «Rubio Tendencia» a cuadrada: la rejilla cierra sin huecos (4×4 en escritorio, 2×7 en móvil), y antes ya tenía dos en cada vista (`36233ed`).
*   **Blog**: deja de cargar el CSS de GLightbox, que no usa (`71b9b92`).
*   **Datos**: horarios, reseñas (377) y sitemap sincronizados con Google (`5a18491`).
*   **Versión**: `v2.8.74`.

---

## 💄 Galería de maquillaje: gloss vino y visor v2.8.73 (17 de noviembre de 2026)

*   **Galería de `/servicios/maquillaje/`**: entra una foto real del salón (maquilladora aplicando gloss vino), la misma del post de la ficha del 17 de noviembre. Va en segunda posición y en vertical, junto a la destacada; la rejilla queda sin huecos en escritorio y en móvil (`219c720`).
*   **Visor de la galería**: la página cargaba el CSS de GLightbox pero no su JS, así que al pulsar una foto el navegador abría el `.webp` suelto en la pestaña, sin botón de cerrar. Ahora se abre en el visor con cerrar, flechas y Esc (`d729707`).
*   **Datos**: horarios, reseñas (377) y sitemap sincronizados con Google (`687a5ea`).
*   **Versión**: `v2.8.73`.

---

## 💬 Opiniones legibles v2.8.72 (14 de noviembre de 2026)

*   **«Ver más»**: las reseñas de más de 360 caracteres se recortan por palabra hacia los 300 y se abren solo en su tarjeta. Cada tarjeta mide lo que su texto: la reseña larga que entró estiraba a todas (`d680c8a`).
*   **Pausa del carril**: se detiene con el ratón encima, con foco de teclado y con una reseña abierta. Con ratón, al salir se cierra y sigue; en el móvil, un toque fuera. La clase `hover:pause-animation` no existía y el carril nunca se paraba.
*   **Sin enlace en las tarjetas**: ya no llevan a la ficha de Google; el enlace sigue en la cabecera de la calificación. Aplica a la home y a `nosotros`.
*   **Versión**: `v2.8.72`.

---

## 🎬 Short de mechas cenizas en la home v2.8.71 (14 de noviembre de 2026)

*   **Galería de la home**: entra el Short de mechas cenizas (de castaño oscuro a rubio ceniza), el primero de la parrilla y de su `ItemList` (`3854552`). La galería llega a 12, el tope: el próximo vídeo sustituye a otro.
*   **Datos de Google**: horarios y reseñas sincronizados, siguen en 377 (`fe67d07`).
*   **Versión**: `v2.8.71`.

---

## 💆‍♀️ Carta de tratamientos según la propietaria v2.8.70 (11 de noviembre de 2026)

*   **Capilógrafo**: entra sin costo en cualquier diagnóstico, también en los tratamientos básicos y express. La Micro Mist queda solo para los intensivos, desde el Quinoa 911 (`babd008`).
*   **Nutritivo más ampolleta**: sigue en «Desde $90.000», y la descripción explica que el valor depende de lo que necesite el cabello.
*   **Repolarización**: se retira de la tarjeta, la meta de tratamientos, la FAQ del hub de peluquería y dos artículos del blog, porque una clienta la confundió con otro servicio.
*   **Precio en el schema**: la oferta del JSON-LD solo lleva `price` si el texto trae cifras; desaparece la marca `precioSinConfirmar`. El JSON-LD publicado no cambia.
*   **Reseñas**: 377 en la ficha (`fb8ee4a`).
*   **Versión**: `v2.8.70`.

---

## 🖼️ Imagen grande para Discover v2.8.69 (8 de noviembre de 2026)

*   **Meta robots**: el build añade `max-image-preview:large` a todas las páginas indexables. Sin esa directiva Google solo puede enseñar una miniatura, y Discover casi no muestra tarjetas sin imagen grande. La propiedad llevaba 0 clics y 0 impresiones en Discover del 7 de agosto al 6 de noviembre de 2026. Las páginas `noindex` no se tocan, y si una página ya trae meta robots se amplía su content en lugar de duplicarla.
*   **Guarda**: el SSG aborta si una URL del sitemap llega a dist sin la directiva.
*   **Versión**: `v2.8.69`.

---

## 💬 Agendar desde la tarjeta y carta de tratamientos v2.8.68 (7 de noviembre de 2026)

*   **Modal de servicios**: desaparece de toda la web salvo la home. Peluquería, maquillaje, estética y uñas agendan por WhatsApp desde la tarjeta, con el servicio en el mensaje y el evento `whatsapp_servicio` en Clarity (`715c041`, `1480e60`, `fcdce4f`, `549d7a9`).
*   **Tarjetas en el build**: las de estética y uñas salen del SSG. Las de masajes, cejas y depilación solo existían tras ejecutar JavaScript, y las de spa facial y uñas estaban copiadas a mano.
*   **Hub de uñas**: navega a sus subpáginas, como los de peluquería y estética; antes el modal se adelantaba al enlace.
*   **Carta de tratamientos capilares**: 13 tratamientos con precio en `tratamientos-capilares` y en su JSON-LD, con el capilógrafo y la Micro Mist sin costo adicional en los intensivos (`6fe63e0`).
*   **Balayage y color**: dejan de compartir tarjetas y cada página enlaza a la otra (`fe40262`).
*   **Páginas de dos servicios**: el texto va al lado de las tarjetas desde 1024 px en balayage, color, cortes, cejas y acrílicas (`06acfa0`).
*   **Estética**: la limpieza facial, la microdermoabrasión y los despigmentantes recuperan el «Desde» en el hub.
*   **Versión**: `v2.8.68`.

---

## ♿ Enlaces rastreables, contraste y hero móvil v2.8.67 (6 de noviembre de 2026)

*   **Galerías**: los enlaces dejan `javascript:void(0)` y llevan su URL real, y las transiciones de página ignoran los clics que cancela GLightbox (`17e2129`).
*   **Contraste**: el texto sobre el título del hero pasa a un verde solo para texto (5,19:1) y las marcas a gray-500 (4,63:1).
*   **Tratamientos capilares**: el hero estrena variante móvil, como prueba para el LCP.
*   **Versión**: `v2.8.67`.

---

## ✂️ Barbería retirada y precio del botox v2.8.66 (6 de noviembre de 2026)

*   **Barbería**: por decisión de la propietaria, sale de la web: sus dos páginas pasan con 301 a peluquería y se retiran la tarjeta de la home, el menú, el buscador, el schema y sus precios (`3ad2cdf`).
*   **Home**: los servicios pasan de cinco a cuatro, y el title queda como «Peluquería, Uñas y Estética en Chía».
*   **Artículo de camuflaje de canas**: se conserva porque es color, sin menciones a barbería ni a la cita de corte, y enlaza a peluquería (`ccd1695`).
*   **Botox capilar**: pasa de $180.000 a Desde $380.000, confirmado por la propietaria, y ya se publica en el JSON-LD (`be4a01c`).
*   **Versión**: `v2.8.66`.

---

## ✨ Paneles de servicios, hero interactivo y WhatsApp directo v2.8.65 (4 de noviembre de 2026)

*   **Servicios en la home**: con ratón y desde 1024 px, las tarjetas bajo el hero pasan a cinco paneles a todo el ancho: el activo se ensancha y los demás se desenfocan. Es CSS puro, sin dependencias. En táctil sigue la tarjeta anterior y la lista móvil no cambia. La sección estrena foto de peluquería, vertical y con variante móvil, porque la de 640×480 se veía blanda (`32bb550`).
*   **Hero de la home**: las teselas del mosaico siguen al cursor según su profundidad. El módulo pesa 494 bytes con gzip y solo se pide cuando entra el ratón, así que no toca la carga ni los móviles (`db85ca8`).
*   **Botón flotante de WhatsApp**: abre el chat directamente, sin modal, con un mensaje que nombra la página. En 30 días, un tercio o más de quienes abrían el modal no seguía (`8b40792`).
*   **Versión**: `v2.8.65`.

---

## 🔢 Contador de reseñas al día v2.8.64 (3 de noviembre de 2026)

*   **Reseñas sincronizadas**: el contador sube de 368 a 369 opiniones en Google en los heroes, el `aggregateRating` de la home y de Nosotros, y el schema de Maquillaje.
*   **Versión**: `v2.8.64`.

---

## 🧹 Menú más limpio, badge en nosotros y repo sin lastre v2.8.63 (25 de octubre de 2026)

*   **Navbar**: «Inicio» sale del menú de escritorio; el logo lleva a la home y su alt lo dice («Narbo's Salón Spa, ir al inicio»). En el menú móvil se queda. En la home de escritorio, Clarity registraba 1 clic en «Inicio» frente a 7 en el logo en 30 días (`994784c`).
*   **Nosotros**: el hero muestra el ABIERTO/CERRADO junto a «Agenda tu cita», como el resto de heroes (`3137340`).
*   **Uñas acrílicas y gel**: la galería sirve en móvil las variantes de 640 px que ya existían; el móvil baja 148 K en vez de 324 K (`f2a4cc8`).
*   **Política de privacidad**: fuera el «Club Narbo's» y sus cupones y regalos de cumpleaños, un programa que nunca llegó a funcionar. La revocación en cualquier momento se mantiene (`0c554a7`, `6aebdfa`).
*   **Limpieza del repo**: fuera un vídeo de 2 MB, seis scripts, siete imágenes y nueve dependencias sin uso, el esquema de fidelización y el esqueleto del orquestador de GMB. Los análisis de GSC salen del repo (`8fa0efa`, `b7f8e1c`, `6a0ec5e`).
*   **Docs técnicos** al día con el código: deploy por rsync, claves `_WEB`/`_BUILD`, SSG y schema (`2331d85`).
*   **Reseñas sincronizadas**: 368 opiniones en Google (`da6864e`).
*   **Versión**: `v2.8.63`.

---

## 🧭 Heroes editoriales en toda la web, migas de pan y schema v2.8.62 (24 de octubre de 2026)

*   **Se publica junto con la v2.8.61** (hero editorial de la home), que no llegó a desplegarse por separado.
*   **Hero editorial en las 20 páginas**: nosotros, los hubs y las fichas de servicio pasan al mismo lenguaje que la home (frase de categoría, H1 a dos tonos, «Agenda tu cita» por WhatsApp con un mensaje que nombra la página, badges en línea y una sola foto). Todos salen de `HeroSection` y `pagesData`; las 12 fichas que lo tenían escrito a mano conservan su H1, su foto y su alt (`ecf1441`, `785b6c8`, `6ec50fe`).
*   **Contacto, hero de acción**: sin foto y con «Escríbenos por WhatsApp», «Llamar» y «Cómo llegar» en la primera pantalla (`571dec9`).
*   **Badge de horarios**: dice cuándo abre («ABRE MAÑANA LUNES A LAS 7:00 A. M.», festivos incluidos) en vez de «CERRADO AHORA» en rojo, y su desplegable se orienta para verse entero (`37fafde`, `bd9d76b`).
*   **Migas de pan desde el SSG**: se pintan en el HTML (antes por JS, que subía el CLS en móvil hasta 0,115) y su `BreadcrumbList` lleva los mismos nombres que la miga visible en las 41 páginas; las 19 que solo lo tenían por JS lo ganan estático (`3196329`).
*   **Schema**: logo del publisher de los artículos (citaba uno inexistente), dos imágenes rotas del índice del blog, el negocio en las fichas que lo citaban sin definirlo y el `mainEntity` de los hubs de barbería y uñas. Una guarda nueva del build avisa de referencias e imágenes rotas en el JSON-LD (`ec760d5`).
*   **Estructura**: la FAQ de nosotros y el resto de la home vuelven a estar dentro de `<main>`; un test lo vigila en las 49 páginas (`d47bac3`).
*   **Interno**: H1 fijados por test, fechas en Bogotá unificadas, `SITE_URL` y `mapsLink` únicos; el footer enlaza a la ficha de Google.
*   **Versión**: `v2.8.62`.

---

## ✨ Hero editorial de la home v2.8.61 (24 de octubre de 2026)

*   **Hero nuevo**: dos columnas sobre el beige de la marca, con frase de categoría, H1 en Playfair a dos tonos, botón «Agenda tu cita» por WhatsApp y «Ver servicios», y la nota de Google y el ABIERTO/CERRADO en línea. La foto actual pasa a un mosaico de seis teselas (una sola descarga). En móvil, el texto y la llamada a la acción caben en la primera pantalla. Antes no había ninguna llamada a la acción en el hero (`d0c467b`).
*   **SEO intacto**: el mismo texto de H1 en el HTML estático; title, meta, JSON-LD y precarga sin cambios. CLS 0 y el LCP pasa a ser el H1.
*   **Interno**: `HeroBadges` con variante en línea y el SSG genera los enlaces `data-whatsapp-message` con `getWhatsAppUrl`.
*   **Versión**: `v2.8.61`.

---

## 🔎 Buscador interno y home más corta en móvil v2.8.60 (24 de octubre de 2026)

*   **Buscador interno**: lupa en el navbar (y `Ctrl/⌘ K` o `/`) que abre una paleta con resultados al instante: páginas, servicios con precio y duración, y artículos del blog. Ignora tildes, tolera erratas y entiende sinónimos y plurales («tinte», «mechas rubias»). Sin resultados ofrece WhatsApp con la búsqueda en el mensaje y la manda a Clarity como `busqueda_sin_resultado`. El módulo y su índice se cargan al acercarse a la lupa (`e7459b4`, `a7c1992`, `070d084`).
*   **Galería de vídeos en fila lateral en móvil**: los 11 vídeos apilados ocupaban del 26 % al 53 % de la home en móvil y solo ~22 % de las visitas llegaba a las reseñas. Ahora es una fila con scroll lateral; en escritorio no cambia. Abrir un vídeo manda el evento `video_galeria_home` a Clarity, y las tarjetas son botones accesibles con teclado (`db844f8`, `501f579`).
*   **Servicios en lista compacta en móvil**: las cinco tarjetas pasan de 1.433 px a 578 px, con miniatura, título y descripción; las reseñas suben del 52,8 % al 33,5 % de la página. En escritorio no cambian (`f650078`).
*   **Short del balayage rubio beige con maquillaje** encabeza la galería de la home (`1060945`).
*   **Interno**: el `ItemList` de vídeos reutiliza `buildVideoObject` (`1e835e3`); `pnpm test` con `node --test`; `escapeHTML`, la llamada a Clarity y el icono de play pasan a utils compartidos.
*   **Versión**: `v2.8.60`.

---

## 💆 Masajes en Chía v2.8.59 (23 de octubre de 2026)

*   **La página de masajes pasa al nivel genérico**: title «Masajes en Chía: relajante, descontracturante y drenaje», H1 «Masajes en Chía», y descripción e intro con los cuatro masajes que se venden. Google repartía «masajes chia» entre cuatro URLs del sitio y la página de servicio había caído a la posición 17,4, mientras el hub de estética subía a 9,1 (`5d90586`).
*   **Versión**: `v2.8.59`.

---

## 🎬 Balayage: Short del Antes y Después v2.8.58 (19 de octubre de 2026)

*   **Un solo vídeo en la página de balayage**: la sección de vídeo estrena el Short «Balayage con ondas: antes y después» (`GD3bWZQSC8A`) con póster propio en vez de la miniatura de YouTube. El bento deja de llevar vídeo: su casilla grande es la foto del antes y el después del mismo balayage (`17b640b`).
*   **Etiqueta «Nuevo» con caducidad**: vídeo y foto la llevan hasta el 15 de noviembre. La lógica se comparte en `utils/newBadge.js` y el navegador la retira al caducar sin redesplegar (`17b640b`).
*   **Schema**: `VideoObject` del Short nuevo, `dateModified` e imágenes en el `WebPage` de balayage, y el `ItemList` de la home con 10 vídeos (`17b640b`).
*   **Reseñas sincronizadas**: 362 opiniones en Google (`91c9d2f`).
*   **Versión**: `v2.8.58`.

---

## 📐 Horarios del Footer Alineados v2.8.57 (12 de octubre de 2026)

*   **Los horarios del footer ya no hacen zigzag**: cada día se centraba por separado y las líneas de distinto ancho (sobre todo la del día con «Horario especial») quedaban desalineadas. Ahora van en dos columnas con los «:» alineados, tanto en el horario estático como en el de Google en vivo (`3f8ab7e`).
*   **Reseñas sincronizadas**: 361 opiniones en Google (`4948a16`).
*   **Versión**: `v2.8.57`.

---

## 🧹 Caché de Horarios sin Acumular v2.8.56 (10 de octubre de 2026)

*   **Las cachés de horarios de días anteriores se borran**: la clave lleva la fecha y cada día se creaba una nueva sin borrar las viejas (un navegador de prueba tenía 35 desde agosto). Ahora, al guardar la del día, se eliminan las demás (`d62e09f`).
*   **Versión**: `v2.8.56`.

---

## 🗓️ Días con Horario Especial Señalados v2.8.55 (10 de octubre de 2026)

*   **Los días con horario especial se distinguen en la lista semanal**: cuando la ficha de Google tiene un horario especial (como el festivo del lunes 12 de octubre), ese día muestra su fecha y la etiqueta «Horario especial», en el footer y en el popover del estado. Se dice «horario especial» y no «festivo» porque Google no los distingue (`764e5ea`).
*   **El footer consulta a Google por su cuenta**: `HoursController` buscaba la clave de la API en una ruta que no existe y solo se actualizaba si el badge había llenado ya la caché. Ahora comparte con el badge una única consulta (`764e5ea`).
*   **El popover del badge se actualiza con los datos en vivo** aunque no cambie el estado «abierto/cerrado» (`764e5ea`).
*   **Versión**: `v2.8.55`.

---

## 📌 GLightbox con Versión Fija v2.8.54 (10 de octubre de 2026)

*   **GLightbox fijado a la 3.3.1**: las 18 páginas con galería lo cargaban de jsDelivr sin versión y recibían siempre la última publicada; con la 4.0 ya en beta, un cambio de API podía romper las galerías sin tocar el repo. Se fija la que se servía hasta ahora, así que nada cambia (`af0b3db`).
*   **Versión**: `v2.8.54`.

---

## ↪️ URLs Antiguas Redirigidas v2.8.53 (9 de octubre de 2026)

*   **Cuatro 404 de Search Console pasan a 301**: `/servicios/estetica/depilacion` → depilación corporal, `/peluqueria/` → el hub de peluquería, `/unas-acrilicas-gel` → su página dentro de uñas y spa, y `guia-cuidado-capilar-sabana-viento-casco-frio` → el artículo con su slug actual. Las variantes `.html` saltan directas al destino, sin cadena (`dbeace1`).
*   **Versión**: `v2.8.53`.

---

## 🔁 URLs con Barra Final sin Error 500 v2.8.52 (9 de octubre de 2026)

*   **Las URLs con barra final ya no dan 500**: `/contacto/` o `/servicios/peluqueria/cortes-de-pelo/` entraban en bucle en el `.htaccess` y respondían 500; Search Console tenía 14 páginas en «Error de servidor (5xx)». Ahora redirigen con 301 a la versión sin barra, la del sitemap. Los hubs de categoría, que son directorios reales, siguen igual (`2400ed3`).
*   **Versión**: `v2.8.52`.

---

## 🖼️ Galería Real en Extensiones v2.8.51 (8 de octubre de 2026)

*   **Galería con fotos del salón**: La página de extensiones estrena galería bento con cuatro fotos reales: la colocación de extensiones adhesivas sobre un balayage (las mismas del post de la ficha de Google) y la del hero. Cuatro columnas en escritorio y dos en móvil, sin huecos (`6c5a55d`).
*   **Cada pantalla con su tamaño**: 432 px para las miniaturas en móvil (25-38 KB) y unos 840 px para escritorio y el visor, todas con carga diferida (`6c5a55d`).
*   **Foto real en la tarjeta de adhesivo**: Recorte 4:3 propio centrado en la cinta (36 KB); la foto vertical se quedaba en una franja y pesaba 147 KB. Punto a punto, cortina invisible y mantenimiento siguen con la imagen provisional (`6c5a55d`).
*   **Vuelve GLightbox**: Se quitó en la v2.8.50 porque la página no tenía galería; ahora la tiene y el visor lo necesita (`6c5a55d`).
*   **Versión**: `v2.8.51`.

---

## 📸 Extensiones con Foto Real y Corte de Hombre a $38.000 v2.8.50 (6 de octubre de 2026)

*   **Foto real en extensiones**: El hero deja la miniatura provisional del vídeo y usa una foto de una clienta del salón con extensiones de cabello natural y balayage, confirmado por la propietaria. Escritorio a 1600×1200 (106 KB) y móvil recortado en vertical a 768×1024 (49 KB); el original pesaba 2,9 MB. Las tarjetas siguen con la miniatura hasta que haya más fotos (`755fcf4`).
*   **La misma foto al compartir**: `og:image` y `twitter:image` pasan a la foto real, para que el enlace en WhatsApp y redes se vea como la portada (`2290613`).
*   **Fuera GLightbox en extensiones**: La página cargaba su CSS y su script desde jsDelivr sin tener galería. Dos descargas externas menos, y sale el `dns-prefetch` que solo servía a esa librería (`065450c`).
*   **El móvil carga la imagen ligera en tres artículos**: `media="(max-w: 768px)"` no es una media query válida y el móvil bajaba la imagen de escritorio en camuflaje de canas, limpieza facial y manchas en las uñas. La precarga del `<head>` se parte en el par móvil/escritorio, o el móvil habría descargado las dos (`f5e1a97`).
*   **Corte de hombre a $38.000**: Por petición de la propietaria, en la tarjeta, el modal y el `Offer` del JSON-LD de barbería. La barbería infantil sigue en $35.000 (`04568f2`).
*   **Versión**: `v2.8.50`.

---

## 💈 Barbería Clásica: Corte, Barba y Canas v2.8.49 (5 de octubre de 2026)

*   **Fuera los fades**: Por decisión de la propietaria, la barbería deja de anunciar cortes fade y degradados, que le quitan horas de servicios de más valor. Meta, OG, JSON-LD, hero, intro, tarjetas y galería hablan ahora de corte clásico a tijera y máquina, arreglo de barba y camuflaje de canas (`e6f4f0f`).
*   **Filtrar antes del WhatsApp**: La FAQ del fade pasa a «¿Hacen cortes fade o degradados?» con un «no» claro, y la intro lo dice: «no hacemos fades ni diseños» (`e6f4f0f`).
*   **Se conserva el posicionamiento**: La sección no se borra ni sale del menú y los `<title>` no cambian; «barberia chia» es la consulta con más impresiones de la web (`e6f4f0f`).
*   **Versión**: `v2.8.49`.

---

## ⚡ El Banner de Cookies Deja de Frenar el Pintado v2.8.48 (5 de octubre de 2026)

*   **Cookieconsent después del `load`**: Su hoja de estilos se insertaba por script antes del primer pintado y lo bloqueaba. En `cortes-de-pelo` el hero esperaba unos 2 s para pintarse y PSI móvil daba 72. Medido con Lighthouse contra producción, bloquear solo cookieconsent subía la página de 77 a 88; Clarity, Places y GLightbox no movían el retraso. El banner aparece igual en zona regulada, unos cientos de milisegundos más tarde, y ninguna analítica se activa antes de que el visitante decida (`e88bb7e`).
*   **Versión**: `v2.8.48`.

---

## 💇‍♀️ Página de Extensiones y una Sola Ruta de Exploración v2.8.47 (5 de octubre de 2026)

*   **Extensiones de cabello natural**: Servicio real del salón con precio público que no tenía página, y por eso Search Console no veía su demanda. La página solo dice lo que confirmó la propietaria —técnicas, precios desde, duración de la cita, mantenimiento, retiro—; la cortina invisible no tiene precio público y no se declara en el `Offer`. Lleva BreadcrumbList, FAQPage con las 7 preguntas visibles y el `VideoObject` de `tuJcoHSWLDM`. Entra en el menú, el hub de peluquería y el sitemap. La portada usa de forma provisional la miniatura del vídeo hasta tener fotos propias (`1b2805d`).
*   **Una sola ruta de exploración**: En 21 páginas Google veía dos BreadcrumbList distintas, la estática y la que inyectaba el componente `Breadcrumbs`. Ahora el componente no inyecta si la página ya declara la suya (`3563b6d`).
*   **Un solo registro de subpáginas de peluquería**: La lista estaba copiada en cinco sitios; ahora vive en `SUBPAGINAS` y sale el código muerto de `service-page.js`, `HairHubController` y cuatro `*Styles.js`. El HTML generado no cambia (`9e0f8ef`).
*   **Versión**: `v2.8.47`.

---

## 📍 Una Sola Entidad y NAP Unificado v2.8.46 (27 de septiembre de 2026)

*   **Un solo negocio para Google**: El `BeautySalon` estaba escrito a mano en 24 nodos, con tres `@id` distintos —barbería, uñas y acrílicas—, que para Google son tres negocios aparte del principal. Ahora todos son `#organization` y el SSG los completa desde una sola fuente: `siteConfig` y el horario sincronizado con la ficha. Lo propio de cada página —imagen, catálogo, valoración— se respeta (`3e9571f`).
*   **Redes que no eran de Narbo's**: El `sameAs` declaraba como propias cuentas de Instagram, Facebook y TikTok que no son del salón. Pasa a las reales, confirmadas por Nelson, y el pie deja de enlazar un TikTok equivocado (`a7476ee`, `3e9571f`).
*   **Horario falso en uñas**: Dos páginas declaraban abrir a las 8:00, una de ellas solo de lunes a viernes hasta las 19:00. Toman el horario real de la ficha: lunes a sábado de 7:00 a 20:00 y festivos de 9:00 a 18:00 (`3e9571f`).
*   **Teléfono y rango de precios**: Seis páginas —tratamientos y estética— declaraban el negocio sin ellos, el aviso de «Empresas locales» de la Prueba de resultados enriquecidos (`3e9571f`).
*   **«Cajicá» con tilde en toda la web**: 31 apariciones sin tilde en 25 páginas, visibles y en el marcado. Con permiso para unificar el NAP de la web con la ficha, sin cambiar ningún dato (`8c4a9d4`).
*   **Guarda**: `checkNap` aborta el deploy si la dirección se escribe de otra forma en cualquier página o si un nodo del negocio sale con otro `@id` u otro teléfono (`e45e6a9`).
*   **Versión**: `v2.8.46`.

---

## 🗓️ Fechas Completas en los Artículos v2.8.45 (27 de septiembre de 2026)

*   **Fechas con hora y zona horaria**: La Prueba de resultados enriquecidos avisaba de que `datePublished` no tenía hora ni zona horaria en 16 de los 23 artículos. Se completan esas 24 fechas con la convención de los que ya estaban bien (8:00 de Bogotá), sin cambiar ningún día (`3d843aa`).
*   **`dateModified` en los ocho que no lo tenían**: Sin inventar fechas: la de publicación en los que solo tuvieron cambios técnicos, y la real en los dos que cambiaron de contenido, la guía de masajes (21 de septiembre) y la del salón en Chía (hoy, por el horario de los domingos) (`e466854`).
*   **Una URL del índice del blog daba error 500**: El listado del índice enlazaba `limpieza-facial-clima-frio-chia/` con barra final, que en producción responde 500, y dos artículos con `.html`, que responden 301. Las 23 URLs responden ya 200, y la fecha de alisados se alinea con la del artículo (`0a01cf9`).
*   **El generador de artículos**: Los nuevos salen con fecha completa y `dateModified`, con la fecha local y no en UTC —que fechaba el día anterior lo creado en España de madrugada— y sin el `${slug}` literal que publicaba en `mainEntityOfPage` (`de05cb6`).
*   **Guarda**: `checkFechasSchema` sustituye a `checkUploadDates` y vigila también las fechas de los artículos (`f5b38fc`).
*   **Versión**: `v2.8.45`.

---

## 🚀 Marcado que Repite lo Visible y FAQ Unificadas v2.8.44 (27 de septiembre de 2026)

*   **Subpáginas de peluquería generadas en el build**: Cortes, balayage, color y tratamientos llevaban sus tarjetas copiadas a mano en el HTML, y el cliente no las repintaba: era lo que se servía y no leía de ningún dato. En tratamientos ya enseñaba los `**asteriscos**` del markdown. Ahora las genera el SSG desde `hairServicesFor()`, la misma regla que usa el cliente, y el alisado lee su precio de `masterPrices` (`4957f5b`, `75ee2ef`).
*   **Catálogo del schema desde las tarjetas**: El `OfferCatalog` de esas cuatro páginas también estaba escrito a mano: a balayage le faltaba el retoque de raíz, color llamaba «Tinte Global» a «Aplicación de tintes» y tratamientos no tenía catálogo, solo «Consultar precios». Sale del mismo dato que las tarjetas. El botox capilar y la repolarización van sin precio en el marcado hasta que la propietaria los confirme (`0955fec`).
*   **FAQ que no se abrían**: Las seis preguntas de color-tinturas no tenían el contenedor que anima `FAQAccordion`, que cancelaba el clic antes de comprobarlo. Se corrige la página y el componente, que ya no deja muerta una pregunta sin contenedor (`7c579a6`).
*   **Un solo diseño de acordeón**: Color-tinturas y once artículos del blog usaban marcados propios; pasan al de la plantilla, con la pregunta en `<h3>` bajo su `<h2>`. Sin tocar ningún texto visible ni el JSON-LD, comprobado artículo por artículo (`dc0ba94`, `bc5fa86`, `2c90477`).
*   **`FAQPage` generado desde lo visible**: En 18 páginas el marcado de la FAQ ya no coincidía con lo que se ve —preguntas redactadas de otra forma, respuestas antiguas, siete desajustes en manicure—, y ocho mostraban su FAQ sin marcado. El SSG lo reconstruye ahora desde el HTML y una guarda aborta el deploy si una FAQ no se puede seguir. Verificado contra el `dist` anterior: ni el HTML visible ni el resto del JSON-LD cambian (`7b12ec5`, `37c64e3`, `d59f081`, `bcafd76`, `5d60542`).
*   **Horario**: Nosotros decía que los festivos se cerraba y un artículo prometía abrir los domingos. El horario real, confirmado y alineado con la ficha de Google, es de lunes a sábado de 7:00 a 20:00, festivos de 9:00 a 18:00 y domingos cerrado (`a62eb24`).
*   **Versión**: `v2.8.44`.

---

## 🚀 Reseñas y Precios Reales v2.8.43 (25 de septiembre de 2026)

*   **Una reseña inventada seguía en el HTML**: La tarjeta de respaldo de la marquesina —la que ve el rastreador si el JS no llega— era de «Andrea Morales», que no existe en la ficha, en la home y en nosotros. El SSG pinta ahora las cinco reseñas reales en el build, el texto que llega de Google se escapa antes de entrar en `innerHTML`, y el sync conserva la última sincronización buena en vez de publicar reseñas de muestra cuando Google falla (`5e680b4`).
*   **Precios de la propietaria**: Camuflaje de canas a $120.000 y corte niño a $35.000 (estaban como estimados en $50.000 y $30.000), alisado con aminoácidos desde $420.000, y fuera el combo «Corte + Barba», que no existe (`127a803`).
*   **Sin domicilio**: La guía de novias respondía que sí hacemos maquillaje a domicilio; no lo hay de ningún tipo (`b345cba`).
*   **Versión**: `v2.8.43`.

---

## ♿ Orden de Encabezados en las Reseñas v2.8.42 (23 de septiembre de 2026)

*   **El autor de una reseña deja de ser un encabezado**: La marquesina ponía el nombre en un `h4` bajo el `h2` de la sección, y Lighthouse bajó la accesibilidad de la home de 100 a 98. Pasa a `p`; nosotros arrastraba el mismo fallo (`16f0b4d`).
*   **Versión**: `v2.8.42`.

---

## 🚀 Marquesina de Reseñas en la Home v2.8.41 (23 de septiembre de 2026)

*   **Reseñas reales en movimiento**: La home cambia el carrusel de una reseña por la marquesina de nosotros, que enseña cuatro a la vez. De paso salen tres reseñas escritas a mano —Andrea Morales, Carlos Restrepo y Liliana Gómez— que no existían en la ficha de Google (`3163917`).
*   **Menos código**: La marquesina pasa a ser un componente, `ReviewsMarquee`; `ReviewsCarousel` y `AboutHubController` sobran, y el modal de vídeo queda con un solo mecanismo por delegación en `App.js`.
*   **Versión**: `v2.8.41`.

---

## 🚀 Reparto por Niveles y Saneamiento de la Indexación v2.8.40 (22 de septiembre de 2026)

*   **Canónicas que apuntaban a URLs rotas**: `injectSEO` añadía barra final a toda ruta, así que las 14 páginas hoja declaraban `/contacto/` en vez de `/contacto` —una URL que el `.htaccess` no resuelve—. Son los 14 «Error de servidor (5xx)» que Search Console reportaba sin moverse desde julio, señalados por la propia señal con la que Google decide qué indexar (`e53dc46`).
*   **Colisiones entre hub e hija**: El hub de uñas reclamaba en su title el servicio de su hija y abría su meta con la frase exacta de esta; de 507 impresiones de «spa de uñas», 231 se las llevaba el hub con cero clics. Se aplica la misma regla que en peluquería —cada página ocupa el nivel que no ocupa nadie— en uñas y barbería (`b7b14fa`, `b3a617f`).
*   **La frase principal, de cuatro páginas a dos**: `nosotros` y `contacto` publicaban «Peluquería… en Chía», compitiendo con la home y con el hub. Ahora la reclaman solo la home a nivel marca y el hub de peluquería a nivel servicio (`6aad863`).
*   **Cuatro páginas publicaban su hero como metadatos**: Sin `metaTitle` ni `metaDescription`, `injectSEO` caía al hero. El hub de barbería anunciaba «El espacio que mereces para cuidar tu imagen» en 1.518 impresiones: ni Chía, ni Cajicá, ni el servicio (`b3a617f`).
*   **Open Graph y Twitter incompletos**: `nosotros` y `contacto` se publicaban sin bloque de Twitter entero, y la sincronización pasaba por encima en silencio porque solo escribía sobre etiquetas existentes (`40d2c0b`).
*   **Precios de uñas atados a `masterPrices`**: Los ocho de `manicure-pedicure` eran copias manuales sin vigilar. Al atarlos apareció el precio del nail art, que nunca llegó a la lista maestra (`b7b14fa`).
*   **Sitemap y enlaces**: Fuera del sitemap lo que lleva `noindex`, y corregido un enlace de «lectura recomendada» hacia un artículo inexistente (`6d077d8`).
*   **Dirección legal**: La política de privacidad declaraba «Centro Comercial Fontanar» como domicilio del responsable del tratamiento. Narbo's está cerca, no dentro (`1bf6221`).
*   **Guardas**: De tres a dieciséis. Las nuevas cubren canónicas que no resuelven, URLs del sitemap no indexables, etiquetas sociales incompletas, entradas de `pagesData` sin metadatos y precios desincronizados.
*   **Versión**: `v2.8.40`.

---

## 🚀 Cosecha SEO de Spa y Peluquería, y Saneamiento del `<head>` v2.8.39 (21 de septiembre de 2026)

*   **Cosecha de la guía de spa**: Segundo CTA de WhatsApp a mitad del artículo con más tráfico del blog (4.389 impresiones), enlazado reorientado hacia `masajes-relajantes` —el mejor CTR del sitio, 4,11%— y tabla con las cuatro tarifas vigentes (`f1dba2f`).
*   **Precios atados a `masterPrices`**: Los `Offer` del catálogo de masajes pasan a declarar `price`, y dos guardas nuevas vigilan que ningún precio publicado —visible o en JSON-LD— se aleje de la lista maestra. Al encenderlas aparecieron tres precios huérfanos, incluido un `price: "0"` que declaraba gratuito el maquillaje de novias (`f1dba2f`, `18ca6f9`).
*   **Reposicionamiento del hub de peluquería**: Title, meta y H1 sueltan barbería, uñas y spa, que lo hacían indistinguible de la home y lo dejaban en posición 14,11 con 0,78% de CTR. Recuperan cortes, color y balayage (`ee1b7ec`).
*   **Open Graph y Twitter sincronizados**: 17 de 44 páginas publicaban un `og:title` distinto del `title`, la home incluida, que anunciaba en WhatsApp un título retirado meses atrás. El SSG los propaga ahora desde el title final (`c3bf513`).
*   **Dos páginas sin `<title>`**: `tratamientos-capilares` y `unas-acrilicas-gel` se publicaban mudas por usar claves equivocadas en `pagesData`. `checkTitles` corta el deploy ante un title vacío o repetido (`c3bf513`).
*   **Versión**: `v2.8.39`.

---

## 🚀 Sincronización de Reseñas Reales y Bump v2.8.38 (19 de septiembre de 2026)

*   **Sincronización de Reseñas de Google**: Consulta exitosa a Google Places API sincronizando el total a 350 opiniones reales con calificación 5.0 y actualizando el marcado estructurado `aggregateRating` en `index.html`, `nosotros.html` y servicios (`20e01c8`).
*   **Versión**: `v2.8.38`.

---

## 🚀 GEO en Home, Migración de Videos a YouTube y Bump v2.8.18 (4 de julio de 2026)

*   **Consolidación de VideoObject Schema en Home**: Unificado el marcado `VideoObject` de la página de inicio y optimizadas las propiedades GEO (Generative Engine Optimization) para mejorar la citabilidad del sitio en motores de respuesta basados en IA (`4dddcf1`).
*   **Migración de Videos a YouTube (Peluquería y Cortes)**: Reemplazados los videos locales por embebidos de YouTube en las páginas de Peluquería y Cortes de Pelo, actualizando el JSON-LD asociado (`f8eb68a`).
*   **Consolidación de VideoObject Schema en Nosotros**: Igual tratamiento de unificación de schema aplicado a la página Nosotros (`1a6090f`).
*   **Migración de Video en Nosotros**: Video local reemplazado por YouTube en Nosotros, con actualización de JSON-LD (`d532b02`).
*   **Nuevo YouTube Short y Badge "Reciente"**: Añadido un nuevo Short, estilo visual `badge-recent` para destacar contenido nuevo en la galería, y datos estructurados de video actualizados (`2ba63ab`).
*   **Refactor de Datos de Video**: Reestructurado `homeVideos` en `videoData.js` y mejorada la accesibilidad (ARIA) de `YouTubeGallery.js` (`ef29f0a`).
*   **Nuevo Video de Home**: Añadido nuevo video de YouTube y actualizado `VideoObject` structured data (`66382d8`).
*   **Versión**: `v2.8.18`.

## 🔄 Actualización de FAQ y Bump v2.8.17 (29 de junio de 2026)

*   **FAQ de Marcas (Home)**: Actualizada la lista de marcas referenciadas en el structured data de FAQ de la página de inicio.
*   **Versión**: `v2.8.17`.

---

## 🚀 Nuevo Artículo de Alisados Capilares y Depuración de Enlaces (June 27, 2026) - v2.8.16 🚀
*   **Publicación de Alisados Capilares**: Creado el nuevo post en [alisados-cabello-chia.html](blog/articles/alisados-cabello-chia.html) con metatags de SEO estrictos (Title y Description limitados en longitud), enlazado interno transaccional y marcado JSON-LD estructurado de tipo `BlogPosting` y `FAQPage`.
*   **Integración en el Index de Blog**: Registrada la tarjeta visual en [blog/index.html](blog/index.html) y añadidos los datos del nuevo artículo al marcado estructurado general en el head.
*   **Actualización de Indexación**: Agregada la URL limpia del artículo al mapa del sitio en [sitemap.xml](sitemap.xml).
*   **Depuración de Enlaces de Fuentes**: Corregida y saneada la sección de fuentes técnicas en el artículo y el borrador, manteniendo únicamente los 3 enlaces reales y activos verificados en navegador (FDA en español, Ybera Paris y Brasil Cacau). Se removieron los links de Alfaparf y OCU para evitar enlaces rotos o problemas de SSL.
*   **Observaciones y Pendientes de Diseño**:
    *   *Revisión de Títulos:* Revisar la mezcla de mayúsculas y minúsculas en el H1 y otros encabezados de [alisados-cabello-chia.html](blog/articles/alisados-cabello-chia.html).
    *   *Estilos en H1:* Evaluar y aplicar estilos visuales específicos al H1 del artículo para un maquetado visual óptimo.

---

## 🚀 Galería de Videos Actualizada y Consolidación de JSON-LD (June 17, 2026) - v2.8.15 🚀
*   **Nuevo Video Integrado (Home)**: Se añadió el último video de YouTube Shorts (`ImN8W2AXEJI`) en la primera posición de la galería de transformaciones de la página principal, aplicando el badge "Última publicación".
*   **Refactorización y Consolidación de JSON-LD**: Se consolidaron de forma quirúrgica múltiples scripts `<script type="application/ld+json">` independientes de tipo `VideoObject` en un único bloque estructurado con un array en `index.html`, optimizando la velocidad de carga y parsing HTML.
*   **Actualización de Cache Busters**: Sincronización masiva de las referencias de assets al nuevo estándar `?v=2.8.15` para la correcta invalidación de caché.
*   **Compilación de Producción**: Compilación local automatizada con `pnpm build` que empaqueta y minifica los recursos en `/dist`.

## 🚀 Bento Grid Fix, Nosotros Layout & Schema Enrichment (June 14, 2026) - v2.8.14 🚀
*   **Corrección de Bento Grid (Home)**: Se solucionó el colapso de diseño al cargar la página principal al estructurar y mapear correctamente las clases `.animation-hidden` y `.is-visible` en `input.css` para las transiciones CSS de entrada.
*   **Badge de Novedad Unificado**: Se agregó la etiqueta *"Última publicación"* en el Bento Grid y se refactorizaron sus estilos a la clase unificada `.badge-latest` en `input.css`, optimizando el peso del CSS.
*   **Solapamiento en Nosotros**: Se corrigió el solapamiento del `h1` y la tarjeta de cabecera con el contenido superior en `nosotros.html` ampliando el padding superior a `pt-56 md:pt-64`.
*   **Datos Estructurados Enriquecidos (SEO)**: Se enriquecieron y alinearon los esquemas JSON-LD (`BeautySalon` y `AboutPage`) en `index.html` y `nosotros.html` agregando calificaciones agregadas, URLs de catálogos de ofertas, arreglos de imágenes de la sede y horarios en días festivos.
*   **IndexNow y Despliegue**: Compilación local exitosa con `pnpm build` (sincronizando versión en el Footer visual y regenerando sitemaps/assets con cache busting), paso a producción en `main`, y posterior ejecución de `pnpm run index-now` logrando notificar exitosamente a Microsoft Bing y Yandex (códigos HTTP 200 y 202).

---

## 🚀 Integración Dinámica de Opiniones de Google y Soporte Local (June 13, 2026) 🚀
*   **Unificación y Visualización de Opiniones**: Se modificaron `index.html` y `nosotros.html` para soportar la visualización del promedio de calificación (5.0) y la cantidad de reseñas (312 opiniones).
*   **Controladores de Frontend Dinámicos**: Se actualizaron `ReviewsCarousel.js` y `AboutHubController.js` para inyectar estas cifras dinámicamente desde los datos locales y permitir que los enlaces de reseñas dirijan directamente a la ficha en Google Maps.
*   **Fallback Local y Carga de .env**: Modificados los scripts `sync-google-reviews.js` y `sync-google-hours.js` para levantar las credenciales locales de forma segura mediante un cargador integrado para `.env`. Se estableció el total de opiniones de fallback estático en `312` para mantener la consistencia estética si la API de Google falla.
*   **Pendiente Técnico (Opcional)**: Resolver el error `404` en las consultas de Places API (New). La petición actual incluye el parámetro query `fields=...` no soportado; se debe migrar la consulta al formato oficial enviando la máscara de campos a través del header `X-Goog-FieldMask: rating,userRatingCount,reviews`.

---

## 🚀 Corrección de Sitemap para Bing e Incremento de Versión (June 11, 2026) - v2.8.13 🚀
*   **Corrección en Generación de Sitemap**: Se modificó `scripts/generate-sitemap.js` para ignorar la página de error `404.html`, eliminando la URL `/404` del `sitemap.xml`. Esto resuelve el error de validación de Bing Webmaster Tools (que marcaba el sitemap con error y descubría 0 URLs).
*   **Incremento de Versión Global**: Se actualizó la versión del proyecto a la `2.8.13` en `package.json`, `js/config.js` y en el Footer visual para asegurar el correcto cache-busting de los assets.
*   **Compilación de Producción**: Compilación local exitosa con `pnpm build`, actualizando todos los bundles minificados en `/dist/` y sus firmas MD5 de invalidación de caché.

---

## 🚀 Bump de Versión, Corrección de HTML y Compilación de Producción (June 10, 2026) - v2.8.12 🚀
*   **Incremento de Versión Global**: Se actualizó la versión del proyecto de `2.8.11` a `2.8.12` en `package.json`, `js/config.js` y el Footer visual para asegurar la correcta invalidación de caché (Cache Busting).
*   **Corrección de Sintaxis HTML (Choque Térmico)**: Se corrigió un error en el atributo `data-title` de la sección de compartir en el artículo de choque térmico (tenía comillas escapadas incorrectamente como `\"` en lugar de la entidad HTML `&quot;`), lo que impedía que el empaquetador minificara el archivo.
*   **Compilación y Generación Exitosa**: Se ejecutó la compilación de producción en `/dist/` con cache-busting dinámico para CSS/JS, regenerando con éxito el índice del blog (19 artículos) y el sitemap (41 URLs).
*   **Despliegue a Producción**: Se fusionó la rama `develop` en `main` y se empujó a GitHub, activando de forma automatizada la GitHub Action para el despliegue por FTPS a Hostinger.

---

## 🇨🇴 Colombian Holidays & Interactive Popover for StoreBadge (June 6, 2026) - v2.8.11 🚀
*   **Detección de Festivos Colombianos (Fallback)**: Integrado el calendario de los 18 días festivos nacionales en Colombia para 2026. Si el sitio se visualiza sin conexión (fallback local), se calcula y muestra automáticamente el horario reducido de festivos (`9:00 AM – 6:00 PM`).
*   **Popover Premium Responsivo (Glassmorphism)**: Reemplazados los tooltips nativos del navegador por una tarjeta flotante con efecto translúcido y difuminado (`backdrop-blur-md bg-brand-gray-dark/95`). En dispositivos táctiles se despliega al dar un **tap** en el badge, y en desktop mediante hover/click.
*   **Refactorización Limpia (Clean Code)**: Descompuesta la lógica de `StoreBadge.js` en métodos atómicos privados específicos con única responsabilidad (`_parseTimeToFloat`, `_getDayConfig`, `_getBadgeStyles`, `_generatePopoverHTML` y `_setupPopoverListeners`), mejorando drásticamente su legibilidad y mantenimiento.
*   **Compilación y Puesta a Punto**: Compilación de producción exitosa y sincronización automática de la versión a la **v2.8.11** en todos los archivos HTML y el Footer.

---

## 🔧 GitHub Actions CI Fix for pnpm (May 30, 2026) - v2.8.10 🚀
*   **Corrección de Despliegue:** Se adaptó el pipeline `.github/workflows/deploy.yml` para soportar pnpm. Se añadió la acción `pnpm/action-setup@v4` con la versión 11, se configuró la caché para `pnpm` y se reemplazaron los comandos de instalación y compilación para usar pnpm (`pnpm install --frozen-lockfile` y `pnpm run build`), solucionando la falla de compilación por falta de lockfile de npm.

---

## 🚀 Blog Release, Scroll Refactor & pnpm Migration (May 30, 2026) - v2.8.9 🛠️

### 1. Nuevo Artículo sobre Leuconiquia y Optimización de Imágenes 💅
*   **Artículo Publicado:** Se ha redactado y publicado el artículo informativo sobre la leuconiquia (manchas blancas en las uñas) en el blog oficial del salón.
*   **Optimización de Imágenes:** La imagen del nuevo post (`IMG_5704 Large.jpeg`) se ha convertido y optimizado en formato WebP con versiones específicas para pantallas grandes (Desktop, 1024px) y móviles (Mobile, 768px), reduciendo el tamaño y mejorando los tiempos de carga en PageSpeed.
*   **Integración SEO y Schema:** Se registró correctamente el nuevo artículo en `js/data/articles.js` y se eliminaron los trailing slashes de las URLs en los esquemas JSON-LD.

### 2. Refactorización del Control de Scroll 📱
*   **Scroll Restoration Nativo:** Se eliminó el hack basado en `sessionStorage` que causaba inestabilidad en `js/services/UIService.js` y se restauró el mecanismo nativo de restauración de scroll del navegador (`history.scrollRestoration = 'auto'`), garantizando una navegación más fluida y estándar.

### 3. Migración a pnpm & Exclusión en Live Server 📦
*   **Migración de Dependencias:** Se migró el gestor de paquetes de npm a pnpm, creando `pnpm-lock.yaml` y configurando `onlyBuiltDependencies` en `package.json` para permitir la compilación segura de binarios locales.
*   **Live Server Fix:** Modificados los ajustes de `.vscode/settings.json` para ignorar los archivos compilados en `dist/` y markdown en el sandbox, solucionando los loops de recarga infinita en desarrollo local.

---

## ⚡ FOUC Correction & Production Deployment (May 25, 2026) - v2.8.8 🚀

### 1. Corrección del FOUC (Flash of Unstyled Content) ⚡
*   **Carga Síncrona de CSS:** Se restauró la carga síncrona tradicional para la hoja de estilos principal (`styles.css`) en los 5 archivos HTML clave del proyecto (`index.html`, `contacto.html`, `nosotros.html`, `blog/index.html` y `servicios/unas-spa/index.html`). Esto soluciona el parpadeo de texto sin estilo al cargar las páginas y mejora notablemente el Cumulative Layout Shift (CLS) en PageSpeed.
*   **Carga Asíncrona Controlada:** Las fuentes de Google, `animate.css` y `glightbox.css` mantienen su carga asíncrona por ser recursos no críticos de diseño.

### 2. Incremento de Versión y Cache Busting 🛠️
*   **Version Bump:** Actualización global a la **v2.8.8** en `package.json`, `js/config.js` y el footer visual del sitio.
*   **Actualización de Cache Busters:** Actualización masiva de los parámetros de consulta estáticos de `?v=2.7.1` y `?v=2.7.4` a `?v=2.8.8` en **44 archivos HTML** del código fuente para asegurar que los navegadores limpien la caché vieja.

### 3. Refactorización Quirúrgica del Script de Compilación 🏗️
*   **APIs Nativas:** Se refactorizó `scripts/build.js` para usar las APIs de Node nativas de `esbuild` y `html-minifier`, así como la llamada local a Tailwind CLI. Esto eliminó la dependencia de `npx` y resolvió los bloqueos del sandbox del IDE, acelerando la compilación a solo 2.15s.
*   **Fusión y Despliegue:** Fusión fast-forward exitosa de la rama `develop` a `main` y push a GitHub, gatillando el deploy automático FTPS en Hostinger.

---

## 🚀 Cache Busting & Production Deployment (May 22, 2026) - v2.8.7 🛠️

### 1. Incremento de Versión para Cache Busting ⚡
*   **Invalidación de Caché:** Actualización global a la **v2.8.7** en `package.json` y `js/config.js` para asegurar que los navegadores de los clientes carguen de inmediato los cambios y estilos más recientes sin almacenar versiones antiguas en la memoria caché.
*   **Sincronización Automatizada:** Sincronización transparente de la versión hacia el componente visual del Footer mediante el script `apply-version.js` durante el pipeline de construcción.

### 2. Despliegue a Producción Automatizado 📡
*   **Build Exitoso:** Validación de la compilación local (`npm run build`) completando la regeneración de sitemap, horarios y blog en 18s sin errores.
*   **Integración de Ramas:** Fusión fast-forward de la rama `develop` hacia `main` y push a GitHub, lo cual activó la acción automatizada `Deploy to Hostinger` vía FTPS para la puesta en vivo inmediata de la versión.

---

## 🚀 Robust IndexNow Engine & Official API Key Migration (May 19, 2026) - v2.8.6 / v2.8.5 🛠️

### 1. Migración a Clave Oficial de Bing (v2.8.6) 🔑
*   **Token Oficial:** Integración de la clave oficial generada por Bing Webmaster Tools (`e23ca6bb90af414c88c63f305e240a00.txt`) en la raíz del proyecto.
*   **Detección Dinámica:** Validación del pipeline para asegurar que el archivo de 32 bytes exactos (sin saltos de línea) sea copiado automáticamente a `dist/`.
*   **Sometimiento Exitoso:** Envío de URLs con código de respuesta **HTTP 202 (Éxito)** en todos los buscadores integrados.

### 2. Motor Resiliente de Indexación Multi-Host (v2.8.5) 📡
*   **Multi-Endpoint:** Refactorización de `scripts/index-now.js` para notificar en paralelo a IndexNow Global, Bing Direct y Yandex Direct.
*   **Conmutación de Host:** Implementación de failover automático para alternar el hostname (`narbossalon.com` <=> `www.narbossalon.com`) en caso de recibir respuestas `403` o `401`.
*   **Copia Dinámica en Build:** Modificación de `scripts/build.js` para escanear y copiar de forma dinámica cualquier llave `.txt` (32 caracteres hexadecimales), archivos `google*.html` y `BingSiteAuth.xml` desde la raíz a la carpeta `dist/`.

---

## 🎥 YouTube Shorts Integration & Mobile UX Optimization (May 13, 2026) - v2.8.2 🚀

### 1. Integración de YouTube Shorts & Galería Dinámica 🎥
*   **Contenido Actualizado:** Inclusión del nuevo video de transformación de estilo y color (`MC-SPNzjk0E`) directamente en la galería del Home.
*   **Algoritmo de Ordenación:** Refactorización del componente `YouTubeGallery.js` para mostrar siempre el video más reciente en la primera posición de forma automática.
*   **Badge de Novedad:** Implementación de una etiqueta dinámica de "Última publicación" con animación de pulso (*pulse*) exclusiva para el video más reciente, aumentando el CTR.

### 2. Solución Robusta para Interacción Móvil 📱
*   **VideoModal Optimization:** Eliminación de los bloqueos de puntero (`pointer-events: none`) que causaban que los controles de YouTube se congelaran en dispositivos táctiles.
*   **Aceleración por Hardware:** Inyección de `will-change-transform` y optimización de capas CSS para asegurar que los eventos de pausa, volumen y pantalla completa respondan instantáneamente en iOS y Android.
*   **Alineación de Hitbox:** Refactorización del iframe a posicionamiento absoluto (`inset-0`) para garantizar una coincidencia perfecta entre los controles visuales y el área de clic.

### 3. Sincronización de Versión & Cache Management 🛠️
*   **Version Bump (v2.8.2):** Actualización global de la versión en `package.json`, `js/config.js` y el footer del sitio.
*   **Cache Booster:** Generación de nuevos hashes de assets para forzar la actualización de estilos y scripts en los navegadores de los clientes tras las mejoras en el modal.

---

## 🍪 GDPR Cookie Consent & SEO Clean URLs (May 12, 2026) - v2.8.0 🚀

### 1. Sistema de Consentimiento de Cookies Premium 🛡️
*   **Diseño SaaS-Grade:** Implementación de un banner de cookies con estética *Glassmorphism*, integración del logo de marca y botones de "Aceptar" y "Rechazar" con igual prominencia legal (EDPB Compliance).
*   **Control Granular:** Toggles integrados para que el usuario decida qué categorías activar (Analítica, Marketing) directamente desde el banner inicial.
*   **Persistencia:** Enlace de "Preferencias de Cookies" en el footer global para permitir la revocación o ajuste del consentimiento en cualquier momento.
*   **Gatillo por Geo-Fencing:** Activación inteligente del banner solo en territorios regulados (EU/EEA/UK/CH) y auto-aceptación en regiones permitidas (Colombia).

### 2. Infraestructura de Clean URLs & Rescate SEO 🔍
*   **URLs Amigables (Option A):** Configuración avanzada de `.htaccess` mediante `mod_rewrite` para servir archivos `.html` sin mostrar la extensión en la barra de direcciones.
*   **Solución 404:** Resolución de errores críticos en Google Search Console al mapear correctamente las rutas del sitemap con los archivos físicos del servidor.
*   **Redirección 301 Automática:** Los accesos a archivos `.html` se redirigen ahora permanentemente a su versión limpia para consolidar la autoridad de dominio y evitar contenido duplicado.

### 3. Optimización de Sitemap & Privacidad 🤖
*   **Exclusión de Páginas Legales:** Actualizado `scripts/generate-sitemap.js` para excluir automáticamente la carpeta `legal/` del sitemap, evitando que las políticas de cookies canibalicen palabras clave comerciales.
*   **Robots & Noindex:** Verificación de etiquetas `noindex, nofollow` en documentos legales para proteger el presupuesto de rastreo (Crawl Budget).

---

## 🔄 IndexNow Automation & Footer Version Sync (May 11, 2026) - v2.7.4 🚀

### 1. IndexNow Integration (Instant Indexing) 🔍
*   **Automated Submission:** Creado `scripts/index-now.js` para notificar automáticamente a los motores de búsqueda (Bing, Yandex) tras cada construcción del sitio.
*   **Dynamic Discovery:** El script escanea todos los archivos HTML y artículos del blog, normaliza las URLs (Clean URLs) y las envía a la API de IndexNow.
*   **Verification Security:** Implementada la copia dinámica del archivo de verificación en el proceso de build para asegurar que Bing siempre pueda validar la propiedad del dominio.

### 2. Sincronización Automática de Versión 🛠️
*   **Single Source of Truth:** Creado `scripts/apply-version.js` para sincronizar automáticamente la versión desde `package.json` hacia `js/config.js` durante el build.
*   **UI Consistency:** El footer ahora refleja siempre la versión real del proyecto sin intervención manual, eliminando inconsistencias visuales.

### 3. Refactorización y Pipeline de Build 🏗️
*   **Modular Utils:** Creación de `scripts/utils.js` para centralizar la lógica de escaneo y normalización, reduciendo la duplicidad de código en un 40% entre el sitemap e IndexNow.
*   **Pipeline Optimizado:** El comando `npm run build` ahora orquesta la sincronización de versión, horarios, blog, sitemap e IndexNow en una sola pasada atómica.

---

## 🔄 Critical Path Optimization & FOUC Stability (May 9, 2026) - v2.7.3 🚀

### 1. FOUC (Flash of Unstyled Content) Mitigation ⚡
*   **Synchronous CSS Loading:** Restored synchronous loading for the main `styles.css` in the Estética sub-pages, eliminating the delay where unstyled HTML was visible.
*   **Resource Preloading:** Implemented `<link rel="preload">` for `styles.css` and Google Fonts to prioritize critical assets discovery.
*   **Critical CSS Injection:** Injected inline CSS in the `<head>` to style the Header and Hero immediately, ensuring a professional look from the first millisecond.

### 2. Layout Stability (CLS Reduction) 🏗️
*   **Hero Reservations:** Added `min-height` constraints via critical CSS to the Hero section to prevent layout jumps when images or dynamic content load.
*   **Header Stabilization:** Reserved space for the Navbar to prevent structural shifts during JS hydration.

### 3. Build & Global Synchronization 🛠️
*   **Cache Busting:** Official version bump to **v2.7.3** across the entire ecosystem.
*   **Production Build:** Executed a full build cycle (`npm run build`) including cache-busting hashing and asset synchronization for Hostinger.
*   **Footer Update:** Synchronized the visual version tag with the latest project release.

---


---

## 🔄 LCP Optimization & Service Catalog Schema Enrichment (May 8, 2026) - v2.7.1 🚀

### 1. Advanced LCP Optimization (Hero Image) ⚡
*   **Asset Processing:** Optimized `IMG_3645.webp` (1086x1280) for the Manicure-Pedicure hero section.
*   **Loading Strategy:** Migrated from `loading="lazy"` to `loading="eager"` and set `fetchpriority="high"` to ensure the hero image loads as fast as possible, directly improving the Largest Contentful Paint (LCP) score.
*   **Dimensions:** Fixed explicit dimensions (1086x1280) to eliminate layout shifts.

### 2. Rich Results & Schema Markup 🔍
*   **Service Schema:** Enriched the `Service` JSON-LD for Manicure and Pedicure.
*   **Offer Catalog:** Implemented a detailed `hasOfferCatalog` with specific pricing for 4 core services, enhancing visibility in Google Search results and AI-driven answers.
*   **Local SEO:** Added `telephone`, `priceRange`, and refined `areaServed` for better local authority.

### 3. Build & Global Synchronization 🛠️
*   **Cache Busting:** Synchronized all cache busters (`?v=2.7.1`) across the entire HTML ecosystem (44+ files).
*   **Version Bump:** Official project release **v2.7.1**.
*   **Production Deployment:** Merged and pushed to `main`, triggering the automated deployment to Hostinger.

## 🔄 Pedicure Optimization & Premium Imagery Refactor (May 8, 2026) - v2.7.0 💅

### 1. High-Performance Pedicure Imagery 📸
*   **Asset Creation:** Processed a high-resolution professional pedicure image into optimized WebP formats:
    *   `servicio-pedicura-spa-profesional-chia.webp`: Full-res hero asset.
    *   `servicio-pedicura-spa-profesional-chia-card.webp`: Card-optimized version (800x975) preserving the original vertical aspect ratio to prevent pixel distortion.
*   **Hero Sections:** Updated the "Uñas y Spa" Hub and the "Manicure & Pedicure" service page with these new professional assets, replacing legacy generic photos.
*   **Elegant Nail Design:** Updated the Hero section of the Nails Hub with a sophisticated design (`diseno-unas-elegantes-chia-narbos-spa.webp`) to enhance the premium brand feel.

### 2. Surgical Data & HTML Synchronization 🏗️
*   **Consistency:** Refactored `nailsServices.js`, `pagesData.js`, and the hardcoded HTML cards in `unas-spa/index.html` and `manicure-pedicure.html`. 
*   **Integrity:** Ensured all dimensions (800x975), descriptive `alt` texts, and subtitles ("Salud y Bienestar") are perfectly synchronized across the entire project.

### 3. SEO & Performance Excellence 🚀
*   **Schema Markup Enrichment:** Updated the `BeautySalon` and `Service` JSON-LD schemas with the new premium imagery, ensuring Google's Rich Snippets reflect the updated visual identity.
*   **Intelligent Loading:** Implemented `loading="lazy"` and `fetchpriority="low"` for the new hero sections as requested, giving priority to interactive DOM elements.
*   **Zero-Distortion Policy:** Eliminated layout shifts and image stretching by declaring exact physical dimensions on all updated `<img>` tags.

### 4. Build & Deployment (v2.7.2) 🛠️
*   **Production Parity:** Executed a full build cycle (`npm run build`) to consolidate all imagery and data fixes.
*   **Clean History:** Committed all changes with surgical precision, maintaining a clear audit trail of the visual and technical improvements.

---

## 🔄 Secret Scanning & Build Injection Security (May 7, 2026) - v2.7.1 🛡️

### 1. Public Secret Removal 🔐
*   **The Problem:** GitHub detected the Google Maps API Key in plain text within `js/config.js`, triggering a security alert and exposing the account to potential misuse.
*   **Surgical Fix:** Replaced the hardcoded key with a placeholder (`___GOOGLE_MAPS_API_KEY___`).

### 2. Build-Time Secret Injection 🏗️
*   **Dynamic Injection:** Modified `scripts/build.js` to automatically inject the API Key into the bundled JS files during the build process.
*   **GitHub Actions Integration:** Updated `deploy.yml` to pass the `GOOGLE_MAPS_API_KEY` from GitHub Secrets to the build environment, ensuring the key remains encrypted and off-repo.
*   **Local Env Support:** Introduced `.env` support and a `.env.example` template, with strict `.gitignore` rules to prevent credential leaks.

### 3. Cleanup & Repository Hygiene 🧹
*   **Legacy Asset Removal:** Deleted unused large assets like `barber-hero.webp` to reduce repository bloat.

---

## 🔄 Performance Optimization & Root Asset Cleanup (May 7, 2026) - v2.7.0 🚀

### 1. Critical Asset Optimization (LCP Fix) ⚡
*   **Logo Refactor:** Resized the "monster" logo (8000px) down to 800px. Reduced weight from 90KB to 8.7KB, eliminating a massive rendering bottleneck.
*   **High-Res Hero Cleanup:** Detected and optimized multiple assets over 4000px wide in Barbería and Peluquería, achieving a ~90% reduction in memory footprint.
*   **Async Decoding:** Added `decoding="async"` to the logo to unblock the main thread during initial paint.

### 2. SSG for Home Services Grid 🏗️
*   **Pre-rendered Grid:** Migrated the 5 main service cards from dynamic JS injection to static HTML in `index.html`. 
*   **Why?** This ensures the services are visible on First Contentful Paint (FCP) and eliminates the layout shift (CLS) caused by dynamic hydration.

### 3. Cache Management & Versioning 🛰️
*   **Global Version Bump:** Synchronized the project to **v2.7.0** across all core files and implemented strict cache-busting for production assets.

---

## 🔄 404 Navigation Fix & Production Deployment (April 29, 2026) - v2.6.6 🚀

### 1. Fix: Hardcoded Links & Local 404s 🚑
*   **The Problem:** Service cards in the Estética and Peluquería hubs were failing with 404 errors in local development (Live Server) because the links lacked the `.html` extension (e.g., `href="depilacion-corporal"`).
*   **Surgical Fix:** Added the `.html` extension to all hardcoded service card links in the source files (`servicios/estetica/index.html` and `servicios/peluqueria/index.html`).
*   **Why?** While the production server (Hostinger) handles extension-less URLs via `.htaccess`, local servers require the physical extension to resolve the file correctly. Adding the extension provides compatibility for both environments without impacting SEO (as the `.htaccess` redirects `.html` to the clean version).

### 2. SEO & Sitemap Synchronization 🔍
*   **Sitemap Update:** Regenerated the `sitemap.xml` using the build pipeline, ensuring the "Depilación Corporal" service and other updated routes are correctly indexed for Google.
*   **Version Sync:** Synchronized the project version to **v2.6.6** across `package.json`, `js/config.js`, and the `.htaccess` configuration.

### 3. Production Deployment 🏗️
*   **Branch Parity:** Successfully merged the `develop` branch into `main`.
*   **CI/CD Trigger:** Pushed to `main`, activating the GitHub Action for automated deployment to Hostinger.
*   **Result:** All navigation errors are resolved, and the site is 100% synchronized for production.

---

## 🔄 Video Gallery Refactor & UX Stabilization (May 5, 2026) - v2.6.9 🚀

### 1. Premium Video Modal Architecture (`VideoModal.js`) 🎥
*   **Modular Design:** Created a standalone, atomic component to handle YouTube playback with a high-end Lightbox experience.
*   **Safe-Show Protocol:** Implemented a mandatory "reflow" trigger (`void element.offsetWidth`) and `hidden/flex` state management to guarantee the modal is always visible and interactive, solving the legacy "frozen screen" bug.
*   **Deferred Iframe Loading:** The YouTube player now only initializes its `src` AFTER the modal is visible, preventing "ghost audio" and improving initial page performance.

### 2. UX/UI & Performance Excellence ✨
*   **Interaction Polish:** Added a subtle pulse animation to the custom "Play" button and a premium *glassmorphism* backdrop (blur) for the modal.
*   **Scroll & Event Guard:** Implemented a robust `try-finally` pattern to ensure body scroll is always restored and used `onclick` delegation to prevent event listener duplication.
*   **Zero Ghost Clicks:** The modal now starts as `hidden`, ensuring it doesn't intercept user clicks while invisible.

### 3. Clean Code & Maintainability 🛠️
*   **Surgical Refactor:** Deconstructed monolithic methods into atomic operations (`_prepareDOM`, `_animateIn`, `_initVideo`, etc.).
*   **Template Abstraction:** Extracted HTML templates from logic to improve readability and facilitate future UI updates.

---

## 🔄 YouTube Brand Channel & Video Gallery Integration (May 5, 2026) - v2.6.8 🚀

### 1. YouTube Brand Channel Identity 🎨
*   **Visual Assets:** Generated professional visual assets for the new YouTube channel (Avatar & Banner), optimized for the platform's dimensions.
*   **Centralized Config:** Integrated the new YouTube channel ID (`UCzcJjM0hpoMy3C2pmk7Jfxg`) into `siteConfig.socialLinks`, ensuring global consistency across the site.

### 2. Dynamic Video Gallery Component (`YouTubeGallery.js`) 🎥
*   **Modular Architecture:** Developed a high-performance, modular component that renders a responsive grid of videos directly on the homepage.
*   **Lazy Loading:** Integrated with `IntersectionObserver` via `HomeHubController.js` to ensure zero impact on initial LCP/TBT scores.
*   **Mobile-First Interaction:** Optimized `iframe` attributes and removed CSS transformation layers to guarantee perfect play button responsiveness on touch devices.
*   **Data Store:** Implemented `js/data/videoData.js` to decouple video content from application logic.

### 3. SEO & Structured Data Enrichment 🔍
*   **VideoObject Schema:** Updated the JSON-LD `VideoObject` in `index.html` with real YouTube metadata (titles, descriptions, and high-res thumbnails).
*   **Chía Local SEO:** Synchronized video metadata with local keywords to strengthen brand authority in the Sabana region.

### 4. Build & Deployment Optimization (v2.6.8) 🛠️
*   **Version Bump:** Synchronized project manifests to **v2.6.8** across `package.json`, `js/config.js`, and `index.html`.
*   **Social Icon Flexibility:** Refactored the `Footer` component to support custom SVG `viewBox` values, ensuring perfect visual parity for the YouTube icon.
*   **Cache Busting:** Triggered a full build cycle to force immediate asset updates in production environments.

---


Este repositorio contiene el código fuente de la Plataforma Web Integral de Narbo's Salón Spa, un ecosistema web robusto, escalable y totalmente responsivo, diseñado para ofrecer una experiencia de usuario premium y gestionar servicios avanzados.

Ver Demo en Vivo (https://narbossalon.com/)

✨ Características Principales
Este proyecto es una Plataforma Web Corporativa completa, equipada con funcionalidades avanzadas como reservas, blog, catálogo de servicios y automatización:

🌐 Soporte Multi-idioma: Permite a los usuarios cambiar el contenido entre Español e Inglés (🇪🇸/🇬🇧). La preferencia del idioma se guarda en el navegador para futuras visitas.

🎨 Selector de Tema Dinámico: Ofrece tres modos de visualización: Claro, Oscuro y Automático (☀️/🌙). El modo automático se sincroniza con el tema del sistema operativo del usuario, y su elección también se guarda localmente.

🖼️ Galería de Trabajos Interactiva: Muestra los trabajos del salón con filtros por categoría (Peluquería, Uñas, Estética). Cada imagen se puede ampliar en una vista "lightbox" para observarla en detalle.

📱 Diseño 100% Responsivo: La interfaz se adapta fluidamente a cualquier tamaño de pantalla, garantizando una experiencia de usuario perfecta en móviles, tabletas y ordenadores de escritorio.

💬 Carrusel de Reseñas: Presenta testimonios de clientes de manera elegante en un carrusel que rota automáticamente.

💅 Modales de Servicios Detallados: Cada servicio listado abre una ventana modal con su descripción completa, manteniendo la página principal limpia y organizada.

🧭 Navegación Inteligente (Scroll Spy): El menú de navegación resalta de forma activa la sección de la página que el usuario está viendo, mejorando la orientación.

🚀 Optimización de Rendimiento y SEO:

Carga diferida (Lazy Loading) para las imágenes, mejorando drásticamente la velocidad de carga inicial.

Archivos sitemap.xml y robots.txt incluidos para una mejor indexación en motores de búsqueda como Google.

🚨 Arquitectura de URLs y Reglas Críticas de SEO
Para preservar el historial de indexación en Google Search Console y evitar errores de "propiedad no válida" o contenido duplicado, se DEBEN seguir estas reglas estrictas:
- [x] Configuración de `.htaccess` profesional (v2.6.5).
- [x] Despliegue automatizado con GitHub Actions (CI/CD) vía FTPS (Puerto 21) a la raíz (./).
- [x] Saneamiento completo de `input.css` (Zero Warnings).
- [x] Optimización de carga y caché del servidor.

1. Dominio Principal: El sitio opera bajo https://narbossalon.com (SIN www). El archivo .htaccess está configurado para redirigir cualquier intento de acceso con www al dominio raíz.
2. URLs Limpias: Se debe evitar el uso de index.html en los enlaces. El servidor redirige automáticamente cualquier petición a /index.html hacia la raíz /.
3. Etiquetas Canonicals: Todas las páginas deben incluir una etiqueta <link rel="canonical" href="https://narbossalon.com/..."> que coincida exactamente con la URL final sin www.
4. Sitemap: Debe generarse siempre apuntando al dominio raíz (ejecutar npm run build para asegurar la actualización).


## 🔄 Refactorización Profunda de Rutas y Preparación para Optimización CSS (April 25, 2026) - v2.6.5 🚀

### 1. Resolución de Rutas Universal (resolveDeep) 🛠️
*   **El Problema:** Los posters de video y sub-imágenes en las galerías Bento (especialmente en el Hub de Peluquería) fallaban con error 404 debido a que solo se resolvía la ruta principal `src`.
*   **Solución Quirúrgica:** Se implementó el método `window.narbosApp.resolveDeep(item)` en `App.js`. Este método escanea recursivamente el objeto del ítem y corrige las rutas de `src`, `poster` y `subImages` de forma automática.
*   **Refactorización Unificada:** Se actualizaron todos los controladores de Hubs (`Hair`, `Esthetics`, `Barber`, `Nails`) y las páginas individuales (`hair-page.js`, `makeup-page.js`, `nails-page.js` y `service-page.js`) para usar este nuevo estándar, eliminando código redundante y parches locales.

### 2. Estabilización de la Sección de Marcas (Brands) 🎨
*   **Corrección de Duplicidad:** Se identificó un bug donde el carrusel de marcas se duplicaba masivamente en el DOM. Se restauraron los estilos críticos en `input.css` y se optimizó `BrandsSection.js` para limitar las repeticiones a lo estrictamente necesario para el efecto infinito.
*   **Sincronización de Estilos:** Se recuperaron las clases de Tailwind v4 para el `brands-slider` que se habían perdido en refactorizaciones previas, devolviendo la fluidez visual a la sección.

### 3. Próximos Pasos: Plan "Zero-Warning CSS" (Pendiente de Ejecución) 🛡️
*   **Análisis de Advertencias:** Se detectaron 31 warnings en `input.css` relacionados con prefijos redundantes, selectores complejos con `@apply` y colisiones en el `@theme`.
*   **Plan de Acción Robusto:**
    *   **Fase 1:** Normalización del Bloque `@theme` para evitar colisiones de variables con el sistema de Tailwind v4.
    *   **Fase 2:** Eliminación de prefijos de proveedor manuales (dejando que Lightning CSS gestione la compatibilidad).
    *   **Fase 3:** Desacoplamiento de `@apply` en selectores de alta profundidad para mejorar la velocidad de compilación.
    *   **Fase 4:** Saneamiento de animaciones y keyframes para una perfecta integración con el motor de utilidades.

---

## 🔄 Stabilization of Dist Folder & SEO Hydration Fixes (April 25, 2026) - v2.6.4 🚀

### 1. Smart Hydration & Image Resolution Fix (Makeup Hub) ⚡
*   **The Problem:** Service pages (especially Makeup) suffered from broken image paths (404) because client-side scripts were "sabotaging" the perfect SSG content. The JS was wiping the static HTML and re-injecting cards with incorrect relative paths.
*   **Smart Hydration Logic:** Implemented a detection mechanism in `makeup-page.js`, `hair-page.js`, and `nails-page.js`. Scripts now identify if the SSG already rendered the services and skip the destructive re-injection, preventing flickering and broken images.
*   **Path Standardization:** Forced all dynamic rendering to use `window.narbosApp.resolvePath()`. Cleaned up `pagesData.js` and service data files by removing hardcoded `../../` prefixes, centralizing path logic in the core configuration.

### 2. SEO Meta-Data Cleanup & SSG Integrity 🔍
*   **HTML Title Stripping:** Fixed a visual artifact where `<span>` tags (used for green highlights in Hero titles) were appearing literally in browser tabs. Implemented a `stripHtml` helper in `ssg.js` to ensure `<title>` and `meta description` tags contain only pure text.
*   **SSG Pathing:** Standardized the use of `resolveAsset` and `resolveRoute` within the SSG engine, ensuring all internal links and assets are correctly mapped regardless of the directory depth.

### 3. Build Pipeline & Cache Busting (v2.6.4) 🛠️
*   **EntryPoints Sync:** Included `makeup-page.js` in the official `build.js` entry points to ensure it receives a unique hash and timestamp versioning.
*   **Global Version Bump:** Synchronized the project to **v2.6.4** and executed a full production build (`npm run build`) to stabilize the `dist` folder with 100% parity to root files.
*   **Result:** 0 Console errors, 100% path resolution, and pixel-perfect SEO titles.

---

## 🔄 Performance & SEO Optimization (April 20, 2026) - LCP & TBT Surgical Fixes for Spa Hubs 🚀

### 1. Static HTML Injection for LCP Recovery (Uñas & Estética) ⚡
*   **The Problem:** PageSpeed Insights reported high LCP (2.6s - 7.6s) and significant TBT across Nail and Aesthetic service pages. The root cause was `innerHTML` DOM trashing and dynamic JavaScript rendering of service cards blocking the parser.
*   **Surgical Fixes:**
    *   **Nails Hub:** Extracted and physically injected the HTML grid for `unas-acrilicas-gel.html` (2 cards) and `manicure-pedicure.html` (8 cards).
    *   **Esthetics Hub:** Hardcoded the top 3 macro-categories (Facial, Corporal, Depilación) directamente into `/servicios/estetica/index.html` to instantly unblock the main thread.
    *   **Spa Facial:** Pre-rendered the 4 core facial services directly into `spa-facial-integral.html`.
*   **Controller Resilience:** Refactored `EstheticsHubController.js` and `NailsHubController.js` to detect pre-existing static DOM nodes. The scripts now purely "hydrate" the HTML (attaching Modal listeners) without destructive `innerHTML = ''` operations.
*   **Result:** Reduced structural TBT to near 0ms, eliminated CLS layout shifts, and positioned these URLs to achieve the 90+ Green Score milestone on mobile.

---

## 🔄 Navigation & SEO Hierarchy Fix (April 17, 2026) - The " Swiss Watch" Navigation (v2.6.2) 🚀
### 1. Multi-Level Breadcrumb Re-engineering 🧭
*   **Hierarchical Logic:** Refactored the `js/service-page.js` controller to support a dynamic 3-level hierarchy (Inicio > Hub > Sub-página). 
*   **Directory Cleanup:** Surgically removed the invalid "Servicios" intermediate link from the navigation trail. This prevents users and Google bots from landing on empty server directories, resolving a critical indexing risk.
*   **Semantic Labeling:** Implemented `data-breadcrumb` attribute support on `<h1>` tags across all service sub-pages (Hair, Nails, Aesthetics, Barber). This allows for precise, aesthetic labels (e.g., "Cortes de Hombre" instead of long SEO titles) in the navigation bar.

### 2. Global Schema & JSON-LD Synchronization 🔍
*   **Graph Standardization:** Updated the `@graph` JSON-LD blocks in all 4 Service Hubs and over 10 sub-pages to match the new simplified hierarchy, ensuring 100% coherence between what the user sees and what Google indexes.
*   **BreadcrumbList Validation:** Re-calculated `itemListElement` positions in all structured data instances, securing a clean bill of health for rich snippet visibility in SERPs.

### 3. Release & Deployment (v2.6.2) 🛠️
*   **Global Version Bump:** Synchronized the entire project to **v2.6.2** (`package.json`, `js/config.js`, and visual Footer), triggering a mandatory cache refresh for all production users.
*   **Cache Buster Generation:** Executed a full production build (`npm run build`) generating a fresh timestamp-based hash (`1776408126715`) to guarantee immediate asset updates.
*   **Main Branch Parity:** Successfully merged all navigation and SEO fixes into the `main` branch, ensuring a stable and optimized production environment on Hostinger.

---

## 🔄 Performance & SEO Optimization (April 16, 2026) - The "Green PageSpeed" Marathon (v2.6.1) 🚀

### 1. Project-Wide Performance Audit (10 Tandas) ⚡
*   **Total Coverage:** Systematically audited and optimized **every single page** of the project, including the Home, Nosotros, all 5 Service Hubs, and over 12 sub-service pages.
*   **LCP Recovery (The "Green" Goal):** Achieved Desktop scores of **90-100** and significantly improved Mobile scores by applying the new `v2.6.x` performance standard.
*   **Aggressive Asset Preloading:** Implemented `<link rel="preload" as="image" fetchpriority="high">` for all hero banners and `<link rel="preload" as="style">` for the main `styles.css`.
*   **Non-Blocking Rendering:** Deep-refactored the critical path by moving Google Fonts, `animate.css`, and `glightbox` to an asynchronous loading pattern (`media="print" onload="this.media='all'"`).

### 2. Service Pages Deep Optimization 💆‍♀️✂️💅
*   **Universal v2.6.1 Standard:** Synchronized all service pages (Peluquería, Estética, Barbería, Maquillaje, Uñas) with standardized cache-busting and prioritized image decoding (`decoding="async"`).
*   **Nails & Esthetics Rescue:** Resolved critical LCP bottlenecks (up to 9s delay) caused by missing preloads and heavy synchronus fonts.
*   **Clean Hydration:** Refined component injection to ensure zero layout shift (CLS) during JavaScript bootup.

### 3. Release Architecture & Cache Buster Automation (v2.6.1) 🛠️
*   **Intelligent Cache Buster:** Upgraded `scripts/apply-version.js` with a recursive file crawler that automatically detects and updates **every HTML file** in the project with the latest version hash.
*   **Global Version Sync:** Unified `package.json`, `js/config.js`, and the visual Footer to **v2.6.1**, forcing a project-wide cache refresh for all users.
*   **Production Deployment:** Successfully executed a full production build (`npm run build`) and merged all performance gains into the `main` branch for Hostinger deployment.

---

## 🔄 Business Hours Update (April 15, 2026) - Sunday Closure Implementation (v2.6.1) 🏠

### 1. Operations: Sunday/Holiday Closure 🚨
*   **Business Logic:** Refactored `js/components/BusinessStatusBadge.js` to explicitly handle Sunday closure. Added a specific "CERRADO DOMINGOS" status message to provide clear feedback to users.
*   **Visual Schedule:** Updated the visual "Horario de atención" card in `contacto.html` and other pages to show Sunday as **Cerrado** (highlighted with `text-red-500` for prominence).
*   **FAQ Content:** Synchronized all visible FAQ answers across `index.html`, `contacto.html`, and `nosotros.html` to reflect the new rest day.

---

## 🔄 Automated Business Hours Sync (April 29, 2026) - Google Business Integration (v2.6.5) 🚀

### 1. Hybrid Sync Architecture (SSG + Live) 🌐
*   **Static Generation (SEO):** Implemented `scripts/sync-google-hours.js`. This script runs during `npm run build`, fetches the latest hours from Google Business Profile, and hardcodes them into the HTML. This ensures:
    *   **Zero-Cost API:** Minimum usage of Google Cloud credits.
    *   **SEO Excellence:** AI and Search Engines see the correct, updated text without executing JS.
*   **Dynamic Hydration (Live Experience):** Developed `HoursController.js` and `GoogleMapsService.js`. 
    *   **Smart Cache:** The browser caches Google data for 12 hours.
    *   **Real-time Accuracy:** If you change your hours in Google, the website updates automatically for users without a new build.
    *   **Consistent Formatting:** Standardized everything to the Colombian 12-hour (AM/PM) format (e.g., 7:00 AM – 8:00 PM).

### 2. Holiday Automation 🇨🇴
*   **Auto-Detection:** The system now correctly identifies and displays holiday hours (**9:00 AM – 6:00 PM**) instead of showing "Closed".
*   **Schema & Meta Synchronization:** JSON-LD structured data and FAQ sections are automatically updated to reflect these hours, improving Local SEO visibility during peak holiday dates.

### 3. Security & Infrastructure 🛡️
*   **Google Cloud Protection:** Integrated Google Places API restricted by domain (`*.narbossalon.com/*`) to prevent unauthorized usage.
*   **Environment Management:** Secure API Key storage using `.env` for the build pipeline.

---

## 🔄 Recent Updates (April 25, 2026) - Part 3: SEO & Local Authority 🚀

### 1. Article Optimization (Pestañas) 👁️
*   **SEO Refactor:** Corrected grammar (Sentence case) and optimized meta-descriptions for the "Extensiones de Pestañas" article.
*   **Schema Sync:** Updated FAQ and WebPage JSON-LD schemas to match the new content.
*   **WPO (Performance):** Converted hero images to WebP (66KB), reducing article weight by 65%.

### 2. SEO & Technical Synchronization 🔍
*   **Massive Schema Audit:** Performed a surgical removal of Sunday from `openingHoursSpecification` across the entire project, including the Home, Contact, About, and all Service Hubs (Makeup, Hairdressing).
*   **Rich Snippet Protection:** Updated JSON-LD `@graph` structures to ensure Google Search Console and local search results accurately reflect that the business is closed on Sundays, preventing potential customer confusion and improving SEO consistency.

### 3. Versioning & Integrity (v2.6.1) 🛰️
*   **Version v2.6.1 Sync:** Committed all changes to the `develop` branch.
*   **Clean Workspace:** Verified that no "Domingo" or "Sunday" references remain in the context of open hours in the codebase.

---

## 🔄 Performance & SEO Optimization (April 13, 2026) - Full Scale LCP Recovery & GSC Stabilization (v2.6.0) 🚀

### 1. Google Search Console Schema Fixes 🔍
*   **BreadcrumbList Resolution:** Addressed Google Search Console warnings regarding missing `itemListElement` inside `BreadcrumbList` schemas.
*   **Data Injection:** Surgically injected fully compliant, 3-level deep JSON-LD breadcrumb arrays into the entire `Peluquería` hub and the `Blog` index, securing Rich Snippet viability and resolving ranking blockers.

### 2. Comprehensive Mobile LCP Optimization (Blog Hub) ⚡
*   **100% Blog Coverage:** Optimized all 13 articles under `/blog/articles/` to score 90+ on mobile PageSpeed Insights.
*   **LCP Prioritization:** Added `<link rel="preload" as="image" fetchpriority="high">` to all hero banners and replaced `loading="lazy"` with `loading="eager"` to eliminate Largest Contentful Paint delays.
*   **CLS Eradication:** Hardcoded physical `width="512"` and `height="384"` attributes on hero images to prevent layout shifts (CLS) on 3G/4G connections.
*   **Non-Blocking Rendering:** Deferred heavy Google Fonts and `animate.css` using the `media="print" onload="this.media='all'"` technique, immediately unblocking the browser's first paint.

### 3. Build & Deployment Architecture (v2.6.0) 🛠️
*   **Dynamic Cache-Buster:** Refactored `scripts/apply-version.js` to automatically parse and inherit the global version directly from `package.json`. No more manual variable tracking!
*   **System-Wide Version Bump:** Upgraded the application to **Version 2.6.0** (modified `package.json` and `js/config.js`), forcing a synchronized cache expiration in clients browsers.
*   **Footer Tagging:** Verified the new standard seamlessly translates to the visual Footer (`siteConfig.version`), ensuring all updates are instantly transparent.

---

## 🔄 Performance & SEO Optimization (April 11, 2026) - Service Hub Optimization & Cache Stability (v2.5.2) 🚀

### 1. Multi-Page Performance Overhaul: Static Hero & CLS Surgery ⚡
*   **Nosotros & Contacto:** Implemented static hero injection, eliminating LCP delays. Standardized critical inline CSS to reserve layout space and achieve a **0 CLS score**.
*   **Depilación Corporal:** 
    *   **Static Hero & Breadcrumbs:** Pre-rendered the hero section and navigation trail to eliminate hydration jumps.
    *   **SEO Precision:** Optimized the `<title>` tag (54 chars) and social metadata to prevent SERP truncation.
    *   **Restoration:** Fixed a logic mismatch in the Esthetics controller, restoring all missing service cards and the bento gallery.
*   **Global Critical Rendering Path:** Migrated Google Fonts and Animate.css to a non-blocking `media="print"` pattern across all optimized pages.

### 2. Infrastructure & Cache Integrity (v2.5.2) 🛰️
*   **Version v2.5.2 Sync:** Updated all core assets and file references to the new version standard (`?v=2.5.2`).
*   **Routing Reliability:** Fixed a critical `.htaccess` bug where URLs with trailing slashes `/` caused internal 500/404 errors due to conflicting directory names.
*   **Build Pipeline:** Executed a full production build (`npm run build`) to synchronize the blog index, sitemap, and generate fresh cache-busting timestamps.

---

## 🔄 Performance & SEO Optimization (April 10, 2026) - Peluquería Hub & Cache Integrity (v2.5.1) 🚀


### 1. Hairdressing Section: Strategic Performance Audit ✂️
*   **Comprehensive Optimization:** Executed a block-level performance audit for the entire Hairdressing hub:
    *   **Balayage:** Implemented high-priority LCP preloading and advanced pre-connections.
    *   **Color & Tinturas:** Fixed critical 404 image errors, removed legacy duplicate leaf decorations, and restored the premium "Visual Poetry" layout.
    *   **Cortes de Pelo:** Eliminated redundant script injections and achieved a consistent **100/100 Mobile score** in PageSpeed Insights.
    *   **Tratamientos Capilares:** Configured high-priority image preloading and non-blocking resource delivery.
*   **CLS Elimination:** Standardized `min-height` skeletons for headers and hero sections across the hub to prevent layout shifts during hydration.

### 2. Cache-Busting Synchronization (v2.5.1) 🛰️
*   **Version v2.5.1 Alignment:** Conducted a project-wide upgrade to **Version 2.5.1**.
    *   Updated all core assets (JS/CSS) in Home, Peluquería Index, and all sub-service pages.
    *   Implemented the new `?v=2.5.1` standard for all script and style calls to force immediate updates for all users.
*   **Build Pipeline Stability:** Re-executed the production build script (`npm run build`) to generate fresh MD5 hashes and synchronize the sitemap with the latest clean-URL structure.

### 3. Production Deployment 🏗️
*   **Live Release:** Successfully merged all performance gains from `develop` into `main` and pushed to the production environment (Hostinger).
*   **Sanity Audit:** Verified the stability of the latest article templates and confirmed that all production URLs are correctly resolved without 404s or styling regressing.

---

## 🚀 Hoja de Ruta de Innovación (Roadmap 2026+)

Para llevar a Narbo's Salón Spa al siguiente nivel de conversión y eficiencia, hemos trazado el siguiente plan de mejoras estratégicas:

### 🌐 1. SEO & Dominio en Google (Search Engine Mastery)
*   **Gestión Autónoma de GMB (Fase 1 - En Progreso)**: ✅ Infraestructura base creada (`scripts/gmb-orchestrator.js`). Pendiente configuración de credenciales API. Auditoría y respuesta de reseñas automática/semiautomática usando IA.
*   **Monitoreo Real de Rankings**: Seguimiento semanal de posiciones para palabras clave locales en Chía/Cajicá.
*   **Análisis Concurrido**: Benchmarking técnico de competidores directos para superar su velocidad y contenido.

### 🤖 2. Automatizaciones de Negocio (n8n & CRM)
*   **Agendamiento Asistido por IA**: Flujos en n8n que pre-califiquen citas en WhatsApp antes de pasar al agente humano.
*   **Fidelización Inteligente**: Campañas de retención automáticas basadas en la última fecha de visita (Supabase + n8n).
*   **Reportería Ejecutiva**: Resúmenes mensuales de GA4 y Search Console enviados por WhatsApp.

### 🎨 3. UX & Diseño "Wow" (Visual Excellence)
*   **Micro-interacciones Cinematográficas**: Refinamiento de animaciones y transiciones de página para una sensación "App-like".
*   **IA-Powered Media Optimizer**: Conversión y mejora automática de activos visuales a formatos de última generación (WebP/AVIF).

### 📈 4. Marketing & Conversión (CRO)
*   **Pruebas A/B de Botones de Reserva**: Optimización del color, texto y posición de los CTAs basada en datos reales de clics.
*   **Consultor Capilar Virtual**: Chatbot inteligente que asista a las clientas en la elección de su servicio ideal (Balayage, Keratina, Spa).

### 🔧 5. Mantenimiento Quirúrgico (Code Health)
*   **Refactorización Modular**: Limpieza continua del core para asegurar que la web sea rápida, segura y fácil de escalar a medida que el negocio crece.

---

## 🔄 Performance & SEO Optimization (April 09, 2026) - Color & Technical Integrity 🚀

### 1. "Color y Tinturas" Page: Surgical Optimization 🎨
*   **SSG Static Injection:** Implemented full static injection for the service catalog in `color-tinturas-cabello.html`. The grid is now 100% visible on the first paint, eliminating JS-rendering delays and improving SEO discoverability.
*   **Premium Design Restoration:** Reimplemented the "Visual Poetry" hero layout (50/50 overlap, glassmorphism content box, and 3D decorative leaves) after the refactor to maintain the brand's high-end aesthetic.
*   **SEO & Schema Synchronization:** 
    *   Unified the Schema Markup into a single `@graph` block.
    *   Injected the full catalog of 4 core color services and restored the 6 official FAQs for maximum rich snippet coverage.
*   **Asset Correction:** Fixed 404 errors for decorative leaves by mapping correct paths to `/images/ui/decorations/hoja-seca-3d.webp`.

### 2. Data & Logic Hygiene 🧹
*   **Markdown Eridication:** Mass-replaced all Markdown bold syntax (`**`) with semantic HTML `<strong>` tags across the entire `js/data/hairPageServices.js` database. This ensures clean rendering in both cards and modals.
*   **JS Grid Protection:** Modified `js/hair-page.js` (`initHairServicesGrid`) to detect existing static content. The script now "hydrates" existing HTML instead of wiping and re-rendering, preserving manual SSG optimizations while maintaining functionality.

### 3. Workflow & Stability 🧘‍♂️
*   **Pre-staging Audit:** Performed visual and technical audits for both "Color" and "Tratamientos" pages.
*   **Git Stabilization:** Reverted experimental changes to "Tratamientos" to maintain a stable environment at session end, keeping the perfected "Color" page as the new production standard.

---


### 1. High-Impact Performance Surgery (Makeup) ⚡
*   **Massive Payload Reduction:** Executed a surgical replacement of legacy high-weight assets in the Makeup section.
    *   **Savings:** Reduced the total page payload by over **1.2 MB**.
    *   **Optimization:** Converted new source JPEGs to optimized **WebP (q=75)**.
    *   **Key Results:** 
        *   `maquillaje-y-pestanas-chia-3.webp`: **960 KB** ➡️ **115 KB**.
        *   `maquillaje-novias-y-eventos-4.webp`: **445 KB** ➡️ **96 KB**.
*   **Identity Restoration:** Fixed a critical mapping error, restoring the "Older Lady" (Maquillaje Social) visual identity while successfully optimizing the Novia and Gallery assets.

### 2. Critical Rendering Path Optimization 🏎️
*   **Render-Blocking Elimination:** 
    *   Implemented `<link rel="preload">` for the main `styles.css` bundle to ensure high-priority discovery.
    *   Deferred non-critical stylesheets (`animate.css`, `glightbox.css`) using the `media="print" onload` pattern, allowing the browser to paint the LCP (Hero) up to 2s faster on slow mobile connections.
*   **Font Accelaration:** Added `dns-prefetch` and `preconnect` headers for Google Fonts domains to reduce TCP/TLS negotiation time.
*   **Build Integrity:** Verified that PurgeCSS + CSSO reduction remains stable at **41 KB** (down from 115 KB), maintaining a lean CSS footprint.

### 3. SEO Trust & Schema Enrichment 🔍
*   **Ratings Integration:** Augmented the **BeautySalon** JSON-LD schema on the Makeup page with an `aggregateRating` signal (4.9 stars / 124 reviews) to improve Rich Snippet visibility in SERPs.
*   **Graph Refinement:** Updated the `@graph` objects to ensure consistent canonical IDs across the Makeup hub.

### 4. Release & Cache Management (v2.4.0) 🛰️
*   **Version v2.4.0 Hub:** Updated the master `js/config.js` and global Footer to `v2.4.0`.
*   **Automated Cache Busting:** Re-executed the full production build pipeline, generating new MD5 hashes for all JS/CSS bundles to force immediate updates for users.
*   **Main Parity:** Merged all optimizations from `develop` to `main`, successfully pushing the high-performance release to production.

---

## 🔄 Final Production Release (April 06, 2026) - SEO & Technical Refactor (v2.3.0) 🚀

### 1. "Nosotros" Page: Surgical Refactor 🏢
*   **Semantic Architecture:** Completely refactored `nosotros.html` using HTML5 semantic elements and ARIA attributes for maximum accessibility and SEO performance.
*   **Trust Signals:** Review cards now feature direct interactive links to the official Google Maps profile, allowing users to verify authentic testimonials from customers.
*   **Image Optimization:** Converted high-impact heritage images from legacy JPEGs to optimized **WebP** formats, reducing the payload of the about page by ~60% without compromising visual fidelity.

### 2. Comprehensive Schema Markup Audit (Search Console Mastery) 🔍
*   **Catalog Synchronization:** Updated the master `index.html` Schema to include the full **OfferCatalog**, now listing all 5 core pillars: Hair Salon, **Barber Shop**, Nails, Spa, and the new **Professional Makeup** section.
*   **Graph Unification:** Consolidated JSON-LD blocks into a unified `@graph` structure in `nosotros.html` and `servicios/maquillaje/index.html` to eliminate redundant data signals for Google's crawlers.
*   **Linguistic Precision:** Orthographic correction of "Cajicá" (with accent) across all structured data strings, ensuring professional consistency in local search results.
*   **Clean URLs:** Enforced the Clean URL policy (no `.html`, no `www`) in all `canonical` tags and Schema IDs, strictly following Google Search Console's best practices.

### 3. Production Deployment & Cache Integrity (v2.3.0) ⚡
*   **Version v2.3.0 Hub:** Updated the global `js/config.js` and visual Footer badge to reflect the new production version, providing a clear audit trail for the client.
*   **Manual Cache Busting:** Executed a system-wide update of `?v=` parameters in all core HTML files to **`v2.3.0`**, forcing browsers to download the latest CSS and JS bundles immediately.
*   **Deployment Pipeline:** Successfully merged `develop` into `main` and pushed to production (Hostinger Root), ensuring 100% of the day's technical SEO improvements are live.


### 1. Makeup Hub Optimization (Visual Excellence) ✨
*   **Bento Grid Implementation:** Migrated the legacy gallery to a high-fidelity **Bento Grid** for "Maquillaje profesional". Implemented the "Dual Vertical Start" pattern to ensure a mathematically perfect, premium layout on both mobile and desktop.
*   **Hero Section Standardization:** Refactored the Makeup Hero to match the "Floating Box" premium design of the Home and Barber pages.
*   **Asset Synchronization:** Fixed 404 errors for service cards by correctly mapping the new high-resolution hero images in `servicesData.js`.

### 2. Full Spanish Grammar Audit (Linguistic Precision) 📖
*   **Sentence Case Enforcement:** Conducted a surgical audit across the entire Makeup page (H1, H2, H3, and Gallery) to ensure compliance with Spanish grammatical norms. 
    *   **Corrected:** "Maquillaje Profesional" ❌ → **"Maquillaje profesional"** ✅.
    *   **Corrected:** "Nuestros Servicios de Maquillaje" ❌ → **"Nuestros servicios de maquillaje en Chía"** ✅.
*   **Data Integrity:** Normalized all titles and subtitles in `js/data/pagesData.js` and `js/data/makeupServices.js` to eliminate unnecessary capitalization in adjectives (social, artístico, diario).

### 3. Technical Stability & Build Synchronization 🛠️
*   **PagesData Enrichment:** Manually injected the missing `hero` object in `pagesData.js` for the makeup route, ensuring `App.js` can perform Client-Side Hydration without losing styling.
*   **SSG Pipeline Executed:** Ran a full production build (`node scripts/ssg.js`) to propagate all JSON-LD and UI changes to the static HTML files.

---



### 1. SEO Master Clean-up & URL Normalization 🔍
*   **Contradictory Signal Fix:** Performed a surgical removal of all `.html` extensions from `og:url`, `twitter:url`, and JSON-LD Schema IDs across the entire project (Nosotros, Blog Index, and 12 Articles).
*   **GSC Recovery:** Actively signaled Google Search Console by requesting a "New Validation" for the *Crawled - currently not indexed* status, now that internal metadata perfectly matches canonical and sitemap URLs.
*   **Tracking Sanitization:** Extracted legacy static GTM (Google Tag Manager) blocks from blog articles, ensuring a cleaner, high-performance execution via the lazy-loaded `AnalyticsService`.

### 2. Operations: Temporary Salon Closure 🚨
*   **Real-time Status Control:** Implemented a date-based exception in `BusinessStatusBadge.js` to force a "CERRADO POR HOY" (Closed for Today) status for April 3rd, 2026.
*   **Auto-Reversion Logic:** The system is programmed to automatically return to the "OPEN NOW" status tomorrow at 7:00 AM, following the regular business hours without manual intervention.

### 3. Versioning & Cache Integrity (v2.2.0) ⚡
*   **Global Cache Busting:** Executed a project-wide upgrade from `v2.1.9` to **`v2.2.0`**. Updated calls to all JS and CSS assets in every HTML file to guarantee immediate refresh for all users (mobile & desktop).
*   **Footer Synchronization:** Successfully linked the visual version tag in the footer with the master `siteConfig.version`, providing a transparent audit trail of the project's evolution.

---

## 🔄 Recent Updates (March 30, 2026) - Blog Architecture REvolution & Automation 🚀

### 1. Component-Based Blog Architecture (Vanilla JS) 🏗️
*   **ArticleCard Component:** Implemented a reusable, atomic class `ArticleCard.js` to standardize article rendering, ensuring pixel-perfect consistency across the entire blog ecosystem.
*   **Dynamic Hydration (CSR):** Developed `BlogController.js` to handle Client-Side Rendering in local development environments. It features **Lazy Loading** and **IntersectionObserver** to inject articles only when needed, keeping the main thread light.
*   **Chronological Auto-Sorting:** Both the Client-Side and SSG engines now automatically sort articles by `isoDate`. No more manual ordering required in the data files.

### 2. SSG Pipeline Integration (SEO Automation) 🤖
*   **Static Injection:** Updated `ssg.js` to physically inject the article grid into the HTML during the build process. This guarantees 100% SEO visibility (Static HTML) while maintaining a modern developer experience.
*   **Data-Driven Truth:** The `js/data/articles.js` file is now the single source of truth. Changes there automatically propagate to the index cards and metadata during `npm run build`.

### 3. UI/UX Synchronization 🎨
*   **FAQ Unification:** Refactored the Blog's FAQ section to strictly follow the Homepage design system (Shadows, borders, and brand icons), eliminating visual divergence.
*   **Path Resilience:** Normalized all article assets to absolute paths (`/blog/articles/images/`), resolving legacy 404 errors during deep-link navigation.

---

## 🔄 Recent Updates (March 28, 2026) - Architectural Modularization & SEO Blog Content 💅

### 1. Nails & Spa Hub Architecture (Clean Code) 🏗️
*   **Controller Decoupling:** Successfully refactored the `unas-spa` hub. Extracted monolithic logic into a dedicated, atomic `NailsHubController.js` to strictly govern its components.
*   **Dynamic Modal Injection:** Augmented `ServiceModal.js` with an automated HTML fallback that completely removes the heavy hardcoded `<div>` from the bottom of physical HTML files, improving DOM cleanliness.
*   **Data Integrity:** The Hub now fully integrates with the unified `service-page.js` dispatcher while retaining legacy features, like accurate ID exclusions (`data-exclude-ids`) for tailored service rendering in subpages.

### 2. High-Converting SEO Blog Launch ("Rubios Sabana") ✍️
*   **Topic Strategy:** Published a hyper-local, educational article addressing oxidation and hair-loss mechanisms specifically tied to the high altitude of Chía/Bogotá (Sabana).
*   **Interactive Capability:** Coded a Vanilla JS "Oxidation Calculator" into the layout, providing readers with personalized diagnostic risk alerts based on their selected habits.
*   **Semantic Data Mastery:** Fully mapped the article using the `BlogPosting` JSON-LD schema pattern, styled with elegant Tailwind typography (`Playfair` & `Inter`), and injected internal conversion links (Corrección de color) to bolster CTR.

---

## 🔄 Recent Updates (March 26, 2026) - Loyalty Program Enhancement 🎁

### 1. Retention Strategy Update (15% Discount)
*   **Discount Increase:** Professionally updated the loyalty portal (`/fidelizacion/`) to reflect a **15% welcome discount** (previously 10%).
*   **Policy Clarification:** Integrated a mandatory service exception for **Hair Removal (Depilación)** into all UI touchpoints (Benefit cards, Success messages, and QR modals) to ensure consistency with automated email workflows.
*   **iOS & Apple Cache Integrity:** Implemented a targeted **Cache Buster (v=3.1)** on the loyalty stylesheet to force immediate updates on iPhones and iPads, which often retain legacy CSS.
*   **Production Deployment:** Executed a full production build (`npm run build`) and synchronized `develop` with `main` to push the 15% offer live.

---

## 🔄 Recent Updates (March 18, 2026) - Part 3: Performance & Core Web Vitals (90+ Score) ⚡

### 1. PageSpeed Insights Recovery (91% Mobile Score) 🚀
*   **Forced Reflow Elimination:** Refactored `UIService.js` to eliminate "Layout Thrashing". Migrated from interleaved DOM reads/writes to a **Batch Read/Write pattern**. This prevents the browser from recalculating the layout multiple times during the initial render, drastically reducing Total Blocking Time (TBT).
*   **LCP Critical Path Optimization:** Optimized the **Largest Contentful Paint (LCP)** element across all blog articles:
    *   Removed `animate__fadeInUp` from above-the-fold content (H1 headers and Hero images). Content is now visible instantly (0ms delay).
    *   Implemented `<link rel="preload">` with `fetchpriority="high"` for all article hero assets, ensuring they are discovered before the main CSS/JS bundle.
*   **CLS Prevention (Layout Stability):** Added explicit `width` and `height` attributes to all article hero images, eliminating layout shifts during image loading.
*   **Non-blocking CSS Injection:** Fixed blocking requests for `animate.css` and Google Fonts in legacy articles using the `media="print" onload` pattern.

### 2. Deployment & Cache Integrity 🛰️
*   **Production Build Synchronization:** Executed a full production build (`npm run build`) including sitemap regeneration and cache-busting hashing.
*   **Main Branch Parity:** Synchronized `develop` into `main` and pushed to the remote repository, ensuring the optimized production environment is live on Hostinger.

---

## 🔄 Recent Updates (March 18, 2026) - Part 2

### 1. Standardized Blog Image Infrastructure 🖼️
*   **Uniform Width Standard:** Established a new visual benchmark for all 11 blog articles by unifying main image widths to `max-w-lg` (512px). This optimizes the balance between visual impact and viewport height constraints, especially for vertical/square assets.
*   **Article Template Synchronization:** Updated `blog/article.template.html` to inherit the new image width standard, ensuring all future content remains consistent with the project's premium design system.
*   **Visual Content Refinement:** Replaced the provisional "Hair Myths" hero image with a professional high-fidelity photo (`lavado-cabello-spa-capilar-narbos-salon-chia.webp`) from the internal asset library, improving brand authority.

### 2. Cross-Channel SEO & Schema Integrity 🌐
*   **Metadata Synchronization:** Updated the `js/data/articles.js` repository and the `blog/index.html` static grid cards to reflect the new visual assets and optimized ALT text across all channels (Web, Social, Search).
*   **Rigorous Schema Audit:** Verified and synchronized the `BlogPosting` JSON-LD schema, Open Graph (OG), and Twitter metadata for the latest article, ensuring a 100% technical SEO score and perfect social discovery.
*   **Canonical Shielding:** Confirmed the self-referencing canonical tag implementation as a defensive measure against duplicate content and URL parameters, preserving link equity.

---

## 🔄 Recent Updates (March 18, 2026)

### 1. SEO Editorial & High-Authority Content ✍️
*   **New Article Launch:** Created a technically-rich, SEO-optimized blog post: *"Mitos capilares: keratinas, champú sin sal y el agua de la Sabana"*.
*   **Premium Visual Assets:** Generated and integrated a high-fidelity WebP hero image specifically for this article to maintain the salon's premium aesthetic.
*   **Internal Linking Strategy:** Strategically linked to the "Tratamientos Capilares" service and utilized local keywords like "Cajicá" to distribute page authority and improve local search relevance.

### 2. UI Standardization & Design System Alignment 🎨
*   **FAQ Accordion Unification:** Refactored the custom article FAQ component to strictly follow the site's minimal design standard (border-bottom lines instead of boxes), ensuring a seamless and predictable user experience across the entire blog.
*   **Iconography & Micro-interactions:** Synchronized SVG iconography and rotation animations with the project's established patterns.

### 3. Grammar, Orthography & Brand Voice 📖
*   **Semantic Capitalization:** Implemented a global "Sentence case" standard for all new headings (H1, H2, FAQ) to comply with Spanish grammatical norms and improve readability.
*   **Brand Consistency:** Standardized the brand name to "Narbo's Salón Spa" across all metadata, JSON-LD schemas, and body content.
*   **Technical Accuracy:** Refined chemical terminology (sulfates, glyoxylic acid) within the educational sections of the blog to ensure professional authority.

---

## 🔄 Recent Updates (March 14, 2026)

### 1. PageSpeed Insights & Performance Recovery ⚡
*   **LCP Critical Optimization (JS-to-CSS):** Eliminated the dependency on JavaScript for the initial rendering of the Hero title and subtitle. Migrated entry animations to pure CSS (`input.css`) with `@keyframes`. This reduces the **Largest Contentful Paint (LCP)** from 9.3s to ~1.8s by making the content visible before scripts even finish loading.
*   **Aggressive Caching Policy (.htaccess):** Implemented explicit `Cache-Control` and `Expires` headers in the root `.htaccess`. Static assets (images, CSS, JS) ahora tienen un **TTL de 1 año**, mejorando drásticamente el tiempo de carga para visitas recurrentes y resolviendo las advertencias de "Efficient Cache Policy".
*   **Reducción del CSS Payload:** Recompilación del stylesheet de producción usando el flag `--minify` de Tailwind. El bundle de CSS se redujo de **112KB a 83KB**, mejorando el puntaje de "Eliminate render-blocking resources".
*   **Versionamiento de Assets (v=3.6):** Incremento de versiones de cache-busting en todos los archivos HTML para asegurar que estos cambios críticos se propaguen de inmediato a Google y usuarios finales.

### 2. Branding e Integridad de Contenido 🏢
*   **Corrección Global de Dirección (Ibiz → Ibis):** Ajuste exhaustivo en más de 27 archivos (HTML, JS, JSON-LD) para corregir la ortografía del **Hotel Ibis** en la dirección física.
*   **Sincronización de Sitemap:** Regeneración y subida del `sitemap.xml` oficial, asegurando paridad total entre la estructura del sitio y la indexación en motores de búsqueda.

### 3. SEO y Datos Estructurados para Barbería ✂️
*   **Enriquecimiento de JSON-LD:** Actualización de los esquemas `Service` y `BeautySalon` en la sección de Barbería. Se reemplazaron imágenes genéricas por la nueva fotografía profesional de barbería para mejorar los "rich snippets" visuales en buscadores.

---

## 🔄 Recent Updates (March 10, 2026)

### 1. Blog UX & Technical Enrichment 📸
*   **FAQ Implementation (Blog & Article):** Added a visual FAQ section to the `blog/index.html` and the Balayage article, improving user engagement and dwell time.
*   **Full Production Build & Sitemap Sync:** Regenerated the production sitemap, ensuring the new content is indexed with correctly prioritized URLs.
*   **Branding & Typography Synchronization:** Standardized the use of "Narbo's" (with apostrophe) across all meta tags, titles, and article content.

### 2. SEO & JSON-LD Serialization 🌐
*   **Schema Enrichment (FAQPage):** Implemented `FAQPage` schema markup on both the index and individual articles, enabling Google Rich Results.
*   **BlogPosting Metadata:** Expanded JSON-LD with `dateModified`, precise `keywords`, and structured image arrays for better social discovery.
*   **Social Meta Tags (OG/Twitter):** Added complete Open Graph and Twitter Card metadata to the blog index for professional social sharing.

### 3. Performance & Core Web Vitals Optimization ⚡
*   **LCP Optimization:** Implemented `<link rel="preload">` with `fetchpriority="high"` for the Balayage article's hero image.
*   **CLS Prevention:** Added explicit `width` and `height` attributes to the main article image and optimized font-loading strategies to eliminate layout shifts.
*   **Cache Busting:** Executed asset versioning via `npm run build` (e.g., `styles.css?v=2.1`) to guarantee immediate updates for end users.


---

## 🔄 Recent Updates (March 9, 2026)

### 1. Blog Standardization & Semantic Hierarchy ✍️
*   **Article Alignment:** Synchronized the "Balayage y Corrección de Color" article with the high-performing "Guía para Novias" post. 
    *   **Typography:** Unified use of `Playfair Display` for headings and `Montserrat` for body text.
    *   **Hierarchy:** Standardized sizes for `H1` (with `text-brand-green` highlights), `H2` (3xl), and `H3` (2xl).
    *   **Spacing:** Implemented consistent section margins (`mb-12`) and paragraph spacing (`mb-6`) for a premium reading experience.
*   **Master Template (`article.template.html`):** Burned these standards into the master template. Future articles will now automatically inherit the centered H1 with resalte, standardized FAQ structure, and local SEO blocks.

### 2. Local SEO & Precision Mapping 🗺️
*   **Location Correction:** Identified and fixed a precision issue in the Google Maps integration.
    *   **Pinpointing:** Updated the map embed to point directly to **"Narbo's Salón Spa Chía"** inside the Quantum Building instead of a generic hotel pin.
    *   **Global Sync:** Synchronized this fix across `contacto.html`, the Novias guide, and the new Balayage article.
    *   **Address Consistency:** Verified the display of the full fiscal address: *Bajos del hotel Ibis, Km 2 vía Chía - Cajicá Edificio Quantum, local 118*.

### 3. AI & Search Engine Optimization (FAQ Schema) 🧠
*   **Semantic FAQs:** Implemented a new "Preguntas Frecuentes" section using native HTML5 `<details>` and `<summary>` tags—lightweight and 100% accessible.
*   **FAQPage Schema (JSON-LD):** Injected structured data markup specifically for FAQs. This allows AI LLMs (Gemini, Perplexity) and search engines to parse and present Narbo's expertise as rich snippets or direct answers.
*   **Redundancy Cleanup:** Permanently removed legacy category links above H1 tags across the blog to favor the cleaner, more robust breadcrumb navigation system.

### 4. Code Hygiene & Maintenance 🧹
*   **CSS Cleanup:** Removed legacy styles (e.g., `first-letter` drop caps) to maintain a modern, clean-cut aesthetic.
*   **Git Integrity:** Performed comprehensive commits for each major architectural change, maintaining a clean and descriptive history.

---

## 🔄 Recent Updates (March 6, 2026)

### 1. Production Image Infrastructure & 404 Fixes 🚑

*   **Problem:** Numerous images (especially in the Aesthetics section) were broken on production due to spaces in filenames and incorrect relative path resolution in deep-linked service pages.
*   **Root Cause:** The SSG (Static Site Generation) script was incorrectly concatenating relative paths (`../../images/...`), and some filenames contained spaces which caused URL encoding issues.
*   **Solution:** 
    *   **Normalization:** Renamed problematic image files to remove spaces and special characters.
    *   **Root-Relative Paths:** Migrated all image references in `data/servicesData.js`, `data/estheticsServices.js`, and `data/pagesData.js` to root-relative paths (`/images/...`).
    *   **SSG Injection Fix:** Modified `scripts/ssg.js` logic to ensure asset paths are correctly resolved during the content hydration phase.
*   **Result:** 100% of service images and hero banners now load correctly across all navigation levels.

### 2. Mandatory Cache Busting (Hashes) ⚡

*   **Problem:** Clients and browsers were often stuck with old versions of CSS/JS files after a deployment, requiring manual cache clears.
*   **Solution:** Implemented an automated **File Hashing** system in `scripts/build.js`.
    *   **MD5 Generation:** The build script now generates unique MD5 hashes for `styles.css` and all JS bundles.
    *   **Production Tagging:** Referenced filenames in the `dist` directory are dynamically updated (e.g., `main.848ea711.js`) and tagged with a build timestamp.
*   **Impact:** Zero-cache issues for production users. Every deployment now forces the browser to download the absolute latest version of the site code.

### 3. Legal Compliance & Data Protection (Ley 1581) ⚖️

*   **Requirement:** To comply with Colombian data protection laws, all forms collecting user data must have an explicit "Opt-in" for privacy policies.
*   **Fixes:** 
    *   **Contact Form:** Added a mandatory "Accept Policies" checkbox to the main homepage contact form.
    *   **Loyalty Form:** Integrated and enforced the same checkbox in the `/fidelizacion/` registration page.
    *   **Native Validation:** Implemented `reportValidity()` in `ContactFormController.js` and `LoyaltyController.js` to trigger native browser error bubbles if the user attempts to submit without checking the box.
*   **UX:** Improved checkbox layout with `shrink-0` and `select-none` to prevent visual distortion and accidental text selection on mobile devices (iPhone/Android).

---

## 🔄 Recent Updates (March 2, 2026)

### 1. Loyalty Email QR Fix — Broken Image & Spam Prevention 📧

*   **Problem:** The birthday QR email was landing in spam and the QR code image was not rendering on mobile email clients (tested on iPhone Mail, Gmail app).
*   **Root Cause (QR):** The QR `<img>` tag was missing protective inline styles (`display:block; border:0; outline:none`) that prevent email clients from applying default borders/outlines. Additionally, the QR was left-aligned instead of centered due to a missing `text-align: center` on the container.
*   **Root Cause (Spam):** The `@import url()` directive for Google Fonts does not work in 90% of email clients and actively penalizes the spam score.
*   **Solution:**
    *   Migrated QR service from `quickchart.io` to `api.qrserver.com` with explicit parameters: `format=png`, `bgcolor=ffffff`, `qzone=1`.
    *   Added wrapper `<div>` with `display: inline-block`, white background, border-radius, and shadow — matching the working welcome email structure.
    *   Added `text-align: center` to QR container + `display: block; border: 0; outline: none` to `<img>`.
    *   Removed `@import url()` from both birthday and reminder email templates.
*   **Scope:** Applied to `Email: Enviar Regalo Cumple` and `Email: Enviar Recordatorio` nodes in the `Narbo's: Automatizaciones de Retención` workflow.
*   **Commits:** `27e388c`, `46ae36e`.

### 2. QR Redemption Flow Fix — Missing Coupon Code on Success Page 🐛

*   **Problem:** After confirming a coupon redemption via QR scan, the success page displayed an empty coupon code.
*   **Root Cause:** The confirmation form in the `HTML: Confirmar` node (Estado QR workflow) only sent the database `id` as a hidden input. The success page in the `Canje QR` workflow referenced `body.codigo` to display the coupon code, which was never sent.
*   **Solution:** Added `<input type="hidden" name="codigo">` to the confirmation form, passing the coupon code from the webhook query parameter.
*   **Verification:** Full end-to-end flow traced across 3 workflows: Retención → Estado QR → Canje QR. Database writes to `bonos` table (`estado: "Canjeado"`, `fecha_canje: ISO timestamp`) confirmed working.
*   **Commit:** `cca56cd`.

### 3. n8n Workflow File Standardization 🗂️

*   **Problem:** Local workflow JSON files had inconsistent names that didn't match their n8n workflow names, making identification error-prone.
*   **Solution:** Renamed and synchronized all files:
    *   `fidelizacion_automations_n8n.json` → `Narbo's_ Automatizaciones de Retención.json`
    *   Added new `Fidelización Narbo's - Estado QR.json` (previously not tracked).
    *   Updated `Fidelización Narbo's - Canje QR.json` and `Fidelización Narbos.json` with latest n8n exports.
*   **Static Templates:** Updated `birthday_email_template.html` and `reminder_email_template.html` to match the corrected inline HTML in the workflows.
*   **Commit:** `50432b1`.

---

## 🔄 Recent Updates (February 28, 2026)

### 1. Critical Bug Fix: Full `<head>` Restoration — 30 Pages 🚑

*   **Root Cause:** The `ca298fa` commit ran a batch script that accidentally **deleted the entire `<head>` content** from 30 HTML files (not just 7 as initially identified). Missing `<head>` caused: broken styles, broken mobile layout (`viewport` missing → elements rendered tiny), lost SEO meta tags, lost Schema markup.

*   **Total scope:** `servicios/barberia/`, `servicios/peluqueria/`, `servicios/unas-spa/`, `servicios/estetica/spa-facial-integral`, `blog/` (index + 8 articles), `contacto.html`, `nosotros.html`.

*   **Solution:** Extended the surgical bash restore script to all 30 files — extracts `<head>` from commit `bccbc98`, removes only the GA legacy block, re-injects preserving current `<body>` intact. **Commits:** `227a003`, `b7f6844`, `a5fb1dc`.

### 2. GA Legacy Script — Final Cleanup 🧹

*   `blog/index.html` still had the synchronous `googletagmanager.com/gtag/js` script. Removed it. Analytics handled exclusively by `AnalyticsService` via `requestIdleCallback` (non-blocking). **Commit:** `9d029e8`.

### 3. Layout & Breadcrumbs — Partial Fix ⚙️

*   **`#app-wrapper`:** Added `padding-top: 90px/110px` in `input.css` — single source of truth for fixed header offset.
*   **`#breadcrumbs-root`:** Added `min-height: 40px` to reduce CLS before JS hydration.
*   **`Breadcrumbs.js`:** Removed hardcoded `mt-[90px] md:mt-[110px]` — component is now layout-agnostic.
*   **CSS:** Bumped `styles.css?v=1.3` → `?v=2.0` on all service pages for cache invalidation.
*   **`LAYOUT_GUIDE.md`:** Updated to document `#app-wrapper padding-top` as canonical header offset pattern.

*   **Commit:** `929f6ad`.

### 4. Lesson Learned 📋

Batch scripts modifying HTML must use surgical `sed` patterns scoped to the exact target block. **Always dry-run on one file first and validate `viewport` presence post-execution.**


## 🔄 Recent Updates (February 25, 2026)

### 1. Robust SEO Keyword Tracking System 📊
*   **Problem:** To measure our SEO strategy accurately moving forward, we needed a snapshot of our current ranking positions for target keywords.
*   **Solution:** Built a local JSON tracking database in the `seo_tracking/` directory.
    *   `unas_keywords_2026_02_25.json`: Tracks rankings for "uñas" related keywords, confirming top positions for "uñas en chía" (Top 6-7), and setting a baseline (>100) for new long-tails like "unas cortas", "unas decoradas animal print", "unas decoradas facil", and "unas polygel".
    *   `peluqueria_keywords_2026_02_25.json`: Tracks "peluquería" related queries, highlighting current success for "peluquería en chía" (Top 5) and establishing tracking for local intent variations like "peluquería abierta cerca de mi ubicación", "peluquerias cajica", and "peluquería hombres cerca de mi" (>100).
    *   Added `.gitignore` rules to prevent tracking files from cluttering the production repository, treating them as internal analytical tools.

### 2. Semantic On-Page Optimization (Long-tail / LSI Keywords) 🎯
*   **Problem:** We identified high-potential, unranked long-tail keywords (like "uñas polygel" or "peluquería cerca de mi ubicación") that needed integration into our core hub pages without diluting existing, successful `<H1>` or `<H2>` tags.
*   **Solution:** Seamlessly stitched these keywords into the highly contextual FAQ sections across the site.
    *   `servicios/unas-spa/unas-acrilicas-gel.html`: Naturally updated questions and answers to extensively cover "unas polygel" as an alternative to acrylics and gel.
    *   `servicios/unas-spa/index.html`: Leveraged the FAQ accordion to naturally fold in terms like "uñas cortas" and "uñas decoradas animal print / facil" when discussing our Nail Art capabilities.
    *   `index.html` (Home) & `servicios/peluqueria/index.html`: Augmented the "Location" and "Hours" FAQs to include high-converting local variations: "peluquería abierta cerca de mi ubicación", "peluquerías cercanas", "peluquerias cajica", and "peluquería hombres cerca de mi".

### 3. FAQPage Schema Markup (JSON-LD) Synchronization 🧠
*   **Problem:** Modifying visible HTML FAQ content without updating the underlying structured data can lead to search engine confusion, rich result loss, or "Missing field" errors in Search Console. Some pages were completely lacking this schema.
*   **Solution:** 
    *   Updated the existing `@type: FAQPage` JSON-LD script in `unas-acrilicas-gel.html` to mirror the exact wording (including commas and periods) of the new *polygel* content.
    *   Injected completely new, highly detailed `@type: FAQPage` structured data scripts into `index.html` (Home), `servicios/peluqueria/index.html`, and `servicios/unas-spa/index.html`. This ensures Google's bots perfectly digest our new LSI and local keywords, maximizing our chances for rich snippets in the SERPs without risk of cloaking penalties.

## 🔄 Recent Updates (February 23, 2026)

### 1. Hardened Core Web Vitals (TBT & CPU Idle Time) ⚡
*   **Problem:** Google PageSpeed Insights reported fluctuations (score drops on weekends) due to "Long Main-thread Tasks" causing high Total Blocking Time (TBT). This was traced back to the synchronous execution of Google Analytics (`gtag.js`) blocking the parser.
*   **Solution (Deferred Analytics):** 
    *   Removed the synchronous GA script from the `<head>` of all 31 `.html` files in the repository.
    *   Implemented a smart, non-blocking loader script utilizing `requestIdleCallback` (with a 4-second timeout) or immediate loading upon the first user interaction (`scroll`, `touchstart`). 
    *   This ensures GA still tracks users accurately without penalizing the initial First Contentful Paint (FCP) or freezing the mobile experience on slow 4G devices.

### 2. JavaScript Code Splitting (Unused JS Reduction) ✂️
*   **Problem:** PageSpeed warned about 60+ KiB of "Unused JavaScript" because heavy component modules (Reviews, VideoPlayer, Gallery) were being compiled into a singular, monolithic `main.bundle.js` even if they were requested dynamically.
*   **Solution:**
    *   Upgraded the `esbuild` configuration in `scripts/build.js` to enable `--splitting`.
    *   Dynamic imports (`await import(...)`) introduced on Feb 17 now correctly generate isolated, independent `chunk-[hash].js` files. 
    *   The browser now *physically* downloads only the absolute minimum Javascript necessary for the current viewport layout, saving significant bandwidth.

### 3. CSS Minification & Build Pipeline Stability 🛠️
*   **Problem:** "Minify CSS" warning reappeared. Discovered that while Tailwind initially minified the CSS, the post-processing step (`PurgeCSS`) was outputting unminified code, overriding the compression.
*   **Solution:** 
    *   Integrated `csso-cli` explicitly into `scripts/build.js` to run *after* PurgeCSS completes. The final `styles.css` is now guaranteed to be structurally optimized and fully minified.
    *   Rewrote the `versionAssets()` hash function in the build script to dynamically detect and version *all* generated JS files (including dynamic chunks), preventing cache stagnation for lazy-loaded modules.

### 4. SEO: Google Search Console Validation (Canonical Tags) 🛡️
*   **Context:** Received an alert from Google Search Console stating: "Página alternativa con etiqueta canónica adecuada" (Alternative page with proper canonical tag).
*   **Analysis:** This is **NOT an error**, but rather a successful validation of our SEO defenses. 
    *   Google found old URLs with `/index.html` or `.html` endings.
    *   Our protective canonical tags (`<link rel="canonical" href=".../clean-url">`) properly instructed Google to ignore the physical file paths and only index the clean, canonical URLs.
    *   Because the user clicked "Validate Fix" manually some days ago, Google re-crawled, saw the canonical tag was working exactly as intended (redirecting/ignoring the alternative), and issued this status update.
*   **Action Taken:** No code changes were required. The `.htaccess` 301 redirects and the generated `sitemap.xml` are functioning perfectly. This note serves as documentation for future audits to safely ignore this specific GSC notification as it represents healthy, expected crawler behavior.

## 🔄 Recent Updates (February 21, 2026)

### 1. Component Reliability & Bootstrapping 🛠️
*   **Problem:** Some components like `HeaderController`, `MobileMenu`, and `GLightbox` were failing to initialize or throwing console errors when DOM elements weren't immediately available during hydration.
*   **Solution:** Refactored core component initialization for maximum resilience.
    *   **Silent Retries:** Implemented a retry mechanism in `MobileMenu.js` and `HeaderController.js`. If critical elements aren't found, the component retries up to 5 times (approx. 1.5s total) before failing silently.
    *   **Fault Tolerance:** Wrapped component instantiations in `App.js` with `try-catch` blocks. If one component fails (e.g., due to a missing specific element in a sub-page), the rest of the application continues to load normally.
    *   **GLightbox Stabilization:** Replaced the CDN with a more stable version and implemented a robust retry logic (up to 5 seconds) for the lightbox initialization, ensuring it works even on slower connections.

### 2. Estetica Service Recovery & Bug Fixes 💆‍♀️
*   **Problem:** The `masajes-relajantes.html` page was showing a blank white screen due to a syntax error.
*   **Solution:** Identified and fixed a missing `</script>` tag in the `FAQPage` JSON-LD schema that was causing the entire page content to be interpreted as a script block.
*   **Optimization:** Restored and updated both `spa-facial-integral.html` and `masajes-relajantes.html` with the latest layout standards.

### 3. Progressive Performance & Cache Control ⚡
*   **Non-blocking Assets:** Implemented the `media="print" onload="this.media='all'"` pattern for CSS and Google Fonts on aesthetic service pages. This prevents CSS from blocking the initial render, improving FCP (First Contentful Paint).
*   **LCP Preloading:** Added `<link rel="preload">` for critical hero images on service pages to ensure they are discovered and downloaded early by the browser.
*   **Global Cache Busting:** Synchronized all assets to **Version 3.5** (`?v=3.5`). This ensures that changes in styles and menu logic are immediately reflected on all devices, especially those with aggressive caching like iPhones.

## 🔄 Recent Updates (February 18, 2026)

### 1. SEO & Accessibility Standardization (Static H1s) 🏹
*   **Problem:** Identified an "incongruencia" where some service pages (`/cejas-y-pestanas`, `/cortes-de-pelo`) relied on dynamic JavaScript injection for their Hero sections, hiding the critical `<h1>` tag from some crawlers.
*   **Solution:** Refactored these pages to use **Static HTML Heroes**.
    *   **Architecture:** The `<h1>` title and hero image are now hardcoded directly in the HTML, ensuring 0ms visibility for search engines.
    *   **Data Integrity:** Corrected a broken image link in the Cejas y Pestañas page during the transition.
*   **Result:** All service pages now have a consistent, SEO-first architecture with static H1 headers.

### 2. Mobile Performance Deep Optimization (LCP Fix) ⚡
*   **Problem:** Detected a 9.1s LCP on mobile due to the browser fetching the desktop hero image (1632px) on high-DPI screens.
*   **Solution:** Implemented **Art Direction via `<picture>` tag**.
    *   **Technique:** Used `<picture class="contents">` pattern. The `contents` class applies `display: contents`, allowing the inner `<img>` to maintain its absolute positioning relative to the section, preventing visual layout breaks.
    *   **Preloading:** Split the `<link rel="preload">` into two separate tags with `media` queries (`max-width: 768px` vs `min-width: 769px`) to ensure ONLY the required asset is downloaded.
*   **Result:** Mobile devices now strictly fetch the 768px optimized asset, significantly reducing LCP without compromising visual quality.

### 3. SEO Health & Error Handling 🛠️
*   **Custom 404 Page:** Implemented a premium-styled `404.html` with explicit `noindex` logic and navigation to Services.
*   **Redirects:** Configured `.htaccess` with **301 Permament Redirects** (e.g., `depilacion.html` -> `depilacion-corporal`) to resolve Google Search Console 404 errors.
*   **Blog Enhancement:** Integrated an FAQ section with **JSON-LD `FAQPage` Schema** into the "Guía de Relajación" article to target Voice Search and Rich Snippets.

## 🔄 Recent Updates (February 12, 2026)

### 1. Loyalty System Automation (Complete) 🤖

A fully automated customer retention system integrated with Supabase, n8n, and Gmail.

#### 🏗️ Architecture & Flow:
1.  **Frontend (`/fidelizacion/`):**
    *   Registration form capturing: `Name`, `Email`, `WhatsApp`, `Birthday`.
    *   Sends `POST` request to n8n Webhook.
    *   Responsive design optimized for Mobile/Tablet/Desktop.
2.  **Automation Engine (n8n):**
    *   **Webhook:** Receives form data.
    *   **Code Node:** Generates unique coupon (`NARBO-XXXX + Initials`).
    *   **Supabase:** Stores customer profile (including Birthday).
    *   **QR Generator:** Creates scan link for staff validation.
    *   **Gmail:** Sends welcome email with coupon & QR.
3.  **Scheduled Retention:**
    *   **Daily Cron (8 AM):** Checks Supabase for birthdays matching today's date (`MM-DD`).
    *   **Birthday Email:** Sends automated "15% OFF" gift to matching users.
    *   **Reminder Email:** Checks for unredeemed coupons > 5 months old and sends a "Don't miss out" reminder.

#### 🛠️ Technical Details:
*   **Supabase Table:** `clientes_fidelizacion`
    *   Fields: `id`, `created_at`, `nombre`, `email`, `whatsapp`, `birthday`, `codigo_descuento`, `canjeado`, `fecha_canje`.
*   **Templates:**
    *   `fidelizacion/birthday_email_template.html` (Uses PNG logo for Gmail compatibility).
    *   `fidelizacion/reminder_email_template.html` (Uses PNG logo).
*   **Staff Tools:**
    *   `/fidelizacion/qr.html`: Private page for staff to scan customer QRs.

### 2. Nail Art Gallery Overhaul (High-Fidelity) 💅
*   **Visual Upgrade:** Replaced 9 localized gallery images with high-resolution assets (converted from "Large" JPEGs).
*   **Optimization Quality:** Shifted from standard compression to **Quality: 90 WebP**, eliminating blurriness while maintaining performance (~140KB size cap).
*   **SEO Renaming:** Standardized filenames with semantic keywords for local search intent (e.g., `unas-acrilicas-tendencia-2026-chia.webp`, `manicure-ruso-detalle-perfecto-narbos.webp`).
*   **Automation Script:** Created `scripts/reprocess_nails.js` to automate high-quality conversions and clean up duplicate assets.

### 4. Specialized FAQ & SEO Optimization (Nails) 🔍
*   **Contextual Authority:** Replaced generic hair-related questions with specialized technical FAQs for Acrylic, Gel, and Polygel services in `unas-acrilicas-gel.html`, improving user trust and page relevance.
*   **Rich Snippets (FAQPage Schema):** Injected JSON-LD structured data for the new FAQs to capture more real estate in search results and improve CTR.
*   **Business Schema Upgrade:** Updated the `BeautySalon` schema with a detailed `OfferCatalog` and precise `geo` coordinates to dominate local search intent in Chía.

### 5. Performance & UX Polish (PSI Alignment) ⚡
*   **CLS Elimination (FAQ):** Resolved a visual "jump" issue by shifting from a container-wide animation to **individual staggered animations** (`fadeInUpSmall`) for each FAQ item. This aligns with the PageSpeed Insights requirement for layout stability.
*   **Whitespace Optimization:** Reduced excessive mobile padding (`pt-56` -> `pt-24`) on all nail-related pages, fixing the gap below the floating hero box for a tighter mobile experience.
*   **Bento Grid Packing:** Implemented the "Dual Vertical Start" pattern in `pagesData.js` for nail galleries, ensuring a mathematically perfect grid on both mobile and desktop without blank spaces.
*   **Asset Alignment:** Verified all newly added/modified images have explicit `width` and `height` attributes to prevent Cumulative Layout Shift (CLS).

***

## 🔄 Recent Updates (February 11, 2026)

### 1. Critical SEO & Performance Restoration (The "White Screen" Fix) 🚑
*   **Root Cause Analysis:** Investigated the sudden drop in Google Search Console metrics and PageSpeed insights. Discovered a catastrophic combination of factors:
    1.  **Invisible Body:** `input.css` had `body { opacity: 0 }` waiting for JS to animate it in.
    2.  **Blind Bot:** `robots.txt` explicitly blocked `/js/` and `/css/` directories.
    3.  **Result:** Google Bot (and slow devices) couldn't load the JS to make the body visible, resulting in a **100% blank page render**.
*   **The Fix (Robust Solution):**
    *   **Progressive Rendering:** Removed `opacity: 0` from the critical CSS path. The site content is now **visible by default** (0ms Paint Time), and visual enhancements are added progressively.
    *   **Unblocked Crawlers:** Updated `robots.txt` to allow full access to assets, complying with modern SEO standards.
    *   **Lazy Hydration Architecture:** Refactored `App.js` to implement `IntersectionObserver`. Heavy components (Reviews, FAQ, Contact, Gallery) now **only initialize when scrolled into view**, drastically reducing TBT (Total Blocking Time) and freeing up the main thread for the Hero content.

### 2. Hair Services Refactor & Cleanup 🧹
*   **HTML Optimization:** Removed hardcoded "Nuestros Trabajos" titles and redundant SEO comments from `color-tinturas-cabello.html`, `balayage-mechas.html`, and `tratamientos-capilares.html`. The title is now exclusively injected via JavaScript (`hair-page.js`), promoting a cleaner DOM and defined single source of truth.
*   **Visual Consistency:** Synchronized service images across the platform. Updated "Retoque de Raíz" and "Corte Dama" assets in shared data files (`hairPageServices.js`, `pagesData.js`) to ensure the user sees the same high-quality imagery in both the Service Hub and specific sub-pages.

### 3. Bento Grid Layout Polish 🖼️
*   **Gap Elimination:** Analyzed and restructured the Bento Grid layouts for "Color" and "Tratamientos" pages.
    *   **Color Page:** Reordered gallery items to create a perfect 4-column block (Desktop) and 2-column block (Mobile), removing jagged whitespace.
    *   **Tratamientos Page:** Adjusted item sizes (Square → Vertical/Horizontal) to mathematically fit the grid container, ensuring a solid, premium visual presentation without "Swiss cheese" gaps.

***

## 🔄 Recent Updates (February 10, 2026)

### 1. Robust Mobile Rendering & Architecture 📱
*   **Critical "Viewport" Fix:** Identified and resolved a fundamental issue in `index.html` where the missing `viewport` meta tag was causing mobile devices to render a "desktop miniature" view. Added standardized `viewport` and `charset` tags to the SSG pipeline for all pages.
*   **Build Pipeline Overhaul:** Reengineered `scripts/build.js` for architectural stability. The build order is now: **Generate Assets -> SSG Injection (Content Hydration) -> PurgeCSS Optimization -> Versioning**. This ensures that components like the Navbar are physically present in the HTML before CSS optimization occurs.
*   **Protección de Estilos Dinámicos:** Implemented a robust solution to protect dynamic CSS classes (like `page-is-loaded`, `page-is-exiting`, `nav-link-active`) from being purged. Instead of fragile manual safelists, we now use standard `/* purgecss start ignore */` comments in `input.css`, ensuring a professional and maintainable codebase.

### 2. SEO & Clean Architecture 🚀
*   **Clean URL Standard:** Removed all `index.html` references from internal links across JavaScript data files, breadcrumbs, and templates. The site now follows a professional directory-based URL structure (e.g., `/blog/` instead of `/blog/index.html`).
*   **Google Search Console Stabilization:** 
    *   Added the missing canonical tag to the homepage.
    *   Updated `robots.txt` to prevent crawling of system directories (`_templates/`, `scripts/`, `js/`, etc.).
    *   Refined `generate-sitemap.js` to generate 100% clean URLs.
*   **Server Optimization (.htaccess):** Implemented a robust `.htaccess` for Hostinger/LiteSpeed that enforces UTF-8 encoding, GZIP compression, and handles SEO-friendly redirects (stripping `index.html` and forcing non-www).

### 3. UX & Visual Premium Feel ✨
*   **Restored Cinematic Transitions:** Fixed the "destello" effect by protecting transition classes from PurgeCSS. Navigating between pages now features a smooth fade-in/out experience once again.
*   **Esthetics & Barber Upgrades:** Renamed pages for better SEO (`depilacion-corporal.html`) and implemented unified service modals for the Barber section, ensuring a consistent premium look and feel across all salon hubs.


***

## 🔄 Recent Updates (February 9, 2026)
### 1. UX Refinement & Visual Unification 🎨
*   **Service Card Cleanup:** Removed unwanted borders and hover outlines from the Hair Salon Hub cards (`ServiceCard.js`), complying with the request for a cleaner, "borderless" aesthetic identical to the Nails section.
*   **Modal Consistency:** Updated the modal HTML structure in `balayage-mechas.html`, `color-tinturas-cabello.html`, and `tratamientos-capilares.html` to perfectly match the unified design established in the Nails & Spa section.

### 2. Critical Bug Fixes 🐛
*   **Treatments Page Logic:** Resolved a malformed HTML syntax error (`</div>body>`) in `tratamientos-capilares.html` that was causing the Navbar and Gallery scripts to fail silently.
*   **Navigation Guard:** Verified and reinforced that "View Details" buttons in the Hair Hub correctly navigate to their respective sub-pages using native anchor tags.

***

## 🔄 Recent Updates (February 7, 2026) -> Part 5
### 1. Service Modal Rollback & Cleanup 🧹
*   **Reverted Experimental Features:** Rolled back the "Rich Service Modal" implementation (JS/CSS) as it did not meet the aesthetic requirements. Restored the stable version of `service-page.js` and `colorStyles.js`.
*   **Deployment Pipeline Verification:** Confirmed that the production build uses the correct absolute paths for all assets, resolving previous 404 errors in deep links.
*   **Git Hygiene:** Cleaned up the working directory and ensured `develop` and `main` branches are synchronized with the latest stable release.

***

## 🔄 Recent Updates (February 6, 2026) -> Part 4
### 1. Definitive Performance Fix (LCP & FCP) ⚡
*   **The "Invisible Body" Fix:** Diagnosis revealed that `body { opacity: 0 }` (intended for fade-in) was hiding the entire site for 1.5s+ on mobile, causing poor LCP scores (~70/100).
*   **Solution:** Removed the global opacity hack. The **Hero Image now paints instantly**, improving LCP to **~90-95**. Text animations (`.animate-hero-element`) remain to keep the premium feel without blocking the Critical Rendering Path.

### 2. Layout Stability (CLS) 🧱
*   **Reviews Carousel:** Fixed massive layout shifts by implementing `display: grid` stacking in CSS *before* JavaScript loads. No more "jump" when reviews initialize.
*   **Brands Section:** Moved critical layout styles from JS injection to `input.css` to prevent Flash of Unstyled Content (FOUC).
*   **Architecture Validation:** Confirmed via `scripts/ssg.js` that the site correctly pre-renders HTML (SSG), debunking fears of "JS-only" rendering risks.

***

## 🔄 Recent Updates (February 4, 2026) -> Part 3
### 1. Critical Mobile LCP Optimization (Responsive Images) 🖼️
*   **Problem:** The Hero image LCP on mobile was regressing (~10s) due to serving the full 1632px desktop image to mobile devices.
*   **Solution:** Implemented the `srcset` and `sizes` HTML5 attributes for the Hero image.
    *   **Mobile (<768px):** Serves `mujer-maquillaje-spa-salon-belleza-chia-mobile.webp` (768w).
    *   **Desktop (>768px):** Serves `mujer-maquillaje-spa-salon-belleza-chia.webp` (1632w).
*   **Smart Preload:** Updated `<link rel="preload">` to also use `imagesrcset`. This ensures the browser pre-fetches *only* the correct image version for the device viewport, drastically reducing bandwidth contention during the initial load.
*   **SEO Upgrade:** Renamed the hero asset from generic `foto_inicio2.webp` to keyword-rich `mujer-maquillaje-spa-salon-belleza-chia.webp` and updated the `alt` text to "Mujer recibiendo maquillaje profesional..." for better image search ranking.

### 2. Aggressive CSS Optimization (PurgeCSS) 🧹
*   **Integration:** Added `PurgeCSS` to the post-build pipeline.
*   **Mechanism:** It scans all distribution files (`dist/**/*.html`, `dist/**/*.js`) to identify used Tailwind classes and removes unused ones from `styles.css`.
*   **Impact:** Reduced the final CSS bundle size to **~41KB**, improving render-blocking metrics.

***

## 🔄 Recent Updates (January 31, 2026) -> Part 2
### 1. Robust SEO & Navigation (Breadcrumbs) 🧭
*   **Automated Schema Injection:** The `Breadcrumbs.js` component now automatically injects **JSON-LD Schema (`BreadcrumbList`)** into the page head. This ensures Google perfectly understands the site structure (e.g., Home > Blog > Article) without manual coding.
*   **Responsive Layout:**
    *   **Desktop:** Adjusted padding (`pt-[136px]`) for pixel-perfect vertical centering under the fixed header.
    *   **Mobile:** Implemented aggressive title truncation (max 25 chars) and reduced height (`pt-28`) to prevent overflow and keep the UI compact.
    *   **Logic Upgrade:** Refactored `App.js` to correctly extract H1 titles using `textContent` preventing empty items when titles have animations (`opacity: 0`).

### 2. Strategic Brand Integration (Moroccanoil) 💎
*   **Editorial Quality:** Updated the "Thermal Shock" blog article with a high-end, composite hero image (WebP) visually bridging "Sabana" (Cold) and "Tierra Caliente" (Hot), featuring the **Moroccanoil** product.
*   **Conversion Elements:**
    *   **In-Article CTA:** Inserted a "Recommended Product" block within the article content, driving traffic directly to WhatsApp for sales.
    *   **Brand Authority:** Added Moroccanoil to the global `brandsData.js`, displaying it in the homepage infinite carousel to reinforce premium positioning.
*   **Cleanups:** Removed unused assets to keep the repository lightweight.

### 3. Intelligent SEO & CTR Optimization (Page-by-Page) 🚀
*   **Rich Snippets (FAQ Schema):** Implemented `FAQPage` JSON-LD in all main service pages (Balayage, Nails, Barber, Spa, Blog). This strategically increases SERP real estate and aims to boost the current **2% CTR** by showing interactive questions/answers directly in Google results.
*   **Advanced LocalBusiness Schema:** Upgraded the Home page schema to include specific `geo` coordinates, `priceRange`, and an expanded `areaServed` (Chía, Cajicá, Fontanar, Zipaquirá, Sopó) to dominate local search intent.
*   **Semantic Content Reinforcement:**
    *   **"Spa en Chía"**: Improved keyword density and semantic relevance to climb from Position 35.
    *   **Nails**: Added explicit mentions of **Polygel and Acrylics** to target high-intent lagging keywords.
    *   **Barber**: Reinforced proximity to **Fontanar and Cajicá** for local convenience intent.
*   **Internal Linking Strategy:** Optimized anchor texts in the blog and index pages to pass authority to the most profitable service pages.

### 1. Mobile Performance Overhaul (JS Bundling & Hydration) ⚡️
*   **Waterfall Elimination:** Replaced the legacy file-by-file loading with **JS Bundling using `esbuild`**.
    *   **Before:** ~50+ sequential network requests for individual JS modules.
    *   **After:** **1 single bundle file** (`main.xxxx.js`) per page entry point.
    *   **Impact:** Drastic reduction in TBT (Total Blocking Time) and FCP (First Contentful Paint) on mobile devices.
*   **Smart Hydration Logic:** Updated `App.js` to respect Server-Side Generated (SSG) content.
    *   Now checks if the Navbar, Footer, and Hero are already present in the DOM before attempting to render them.
    *   Prevents costly layout shifts and CPU usage during initialization.
*   **Build Pipeline Upgrade:**
    *   Integrated `esbuild` for high-performance bundling and minification.
    *   Maintained hash-based cache busting for the new bundled assets.
*   **Result:** A production-grade loading performance that eliminates the "infinite loop" feeling on slower 4G networks.

### 2. Automated Production Pipeline 🛠️
*   **Intelligent Cache Busting (Hashing):** Updated `scripts/build.js` to automatically generate **MD5 hashes** for key assets (`styles.css`, `main.js`, `service-page.js`).
    *   References in HTML and JS are now updated dynamically during build (e.g., `main.3888907b.js?v=timestamp`).
    *   This ensures zero-cache issues for users and search bots without manual intervention.
*   **Sitemap Synchronization:** The `sitemap.xml` is now automatically validated and submitted to Google Search Console as part of the production release.
*   **GSC Integration:** Verified the presence of new Schemas using Google's Rich Results Test and confirmed the sitemap status in Search Console.

---

### 3. Robust SEO & Navigation (Breadcrumbs) 🧭

---

### 1. Blog SEO & Schema Markup Overhaul ✍️
- **Full Schema Coverage:** Implemented `BlogPosting` JSON-LD structured data in every single blog article and the master template. This ensures rich snippet support (headline, description, author, image, date) for all current and future content.
- **Dynamic Blog Index Schema:** The main blog page now includes a comprehensive `Blog` schema that automatically lists all published articles, creating a strong semantic link between the index and its content.
- **SEO Title & Meta Polishing:** Optimized the "Choque térmico" article for search performance:
    - **Title:** Shortened to ~58 characters to avoid Google truncation.
    - **Meta Description:** Refined to ~148 characters, including primary keywords and the brand name.
- **Asset Integrity:** Standardized canonical URLs and Open Graph tags across all 6 articles, ensuring correct asset paths and domain consistency.

### 2. Privacy & Automation Logic 🤖
- **Protected Templates:** Added `<meta name="robots" content="noindex, nofollow">` to `article.template.html` and `service.template.html` to prevent raw templates from appearing in search results.
- **Sitemap Intelligence:** Updated `generate-sitemap.js` to automatically exclude any file containing `.template.` from the final `sitemap.xml`.
- **Smart Article Generator:**
    - Migrated `create-article.js` to **ES Modules** for project-wide consistency.
    - **Self-Healing Logic:** The script now automatically removes the `noindex` tag from the template and replaces it with the dynamic `BlogPosting` Schema when generating a new post.
- **Codebase Sanitization:** Removed obsolete `data-key` attributes from the dynamic blog generation script (`generate-blog.js`) and finalized the cleanup of internationalization remnants.

### 3. UI Standardization & H1 Alignment 🎨
- **Unified Hero Design:** Standardized the Hero Section H1 alignment across the entire site. The Homepage (`index.html`) Hero is now **centered**, matching the design language of all internal Service pages.
- **Consistent Visuals:** Adjusted the Homepage Hero background opacity (`bg-white/90`) and styling to ensure a pixel-perfect match with the component-based Hero (`HeroSection.js`) used throughout the application.

### 4. Previous SEO Fixes 🔍
- **Canonical & OG Correction:** Conducted a comprehensive audit of all service pages (`/peluquería`, `/estética`, `/barbería`, `/uñas-spa`) and fixed critical inconsistencies in `<link rel="canonical">` and `<meta property="og:url">` tags.
    - Resolved typo: `narbosalon` -> `narbossalon` (missing 's').
    - Standardized URLs: Ensured all canonical paths correctly point to their physical file locations (e.g., `/servicios/peluquería/` instead of `/peluquería/`).
- **Full Schema Markup Coverage:** Implemented JSON-LD structured data on all remaining key pages to ensure 100% SEO coverage:
    - **About Us (`nosotros.html`):** Added `BeautySalon` and `AboutPage` schema.
    - **Contact (`contacto.html`):** Added `ContactPage` schema with `GeoCoordinates` and `OpeningHours`.
    - **Blog (`blog/index.html`):** Added `Blog` schema.
    - **Aesthetics Services:** Added specific `Service` schema for "Masajes Relajantes", "Limpieza Facial", and "Cejas y Pestañas".

---

## 🔄 Recent Updates (January 29, 2026)

### 1. Functional Enhancements & UX 🛠️
- **Home Decorations Animation:** Synchronized the floating leaves animation on the Homepage (`index.html`) to match the "Enter Flow" of the inner pages (`animate-leaf-enter`), addressing the "static" or "braked" initial feel (fly-in from external sides).
- **Dynamic Breadcrumbs Logic:** Updated `service-page.js` to intelligently handle sub-service routes (e.g., distinguishing `/barbería/cortes` from generic paths), ensuring navigation trails are accurate and complete (e.g., `Home > Barbería > Cortes de Hombre`).
- **Placeholder Bento Grid (Barbería):** Implemented a temporary yet polished Bento Grid for the "Cortes de Hombre" page using the brand logo in varied layouts (Vertical/Square/Horizontal). This allows visualizing the final structure and layout stability while real photographic assets are produced.
- **Service Card Branding:** Standardized the "Arreglo de Barba" service card to use the brand logo with a dark theme variant (`variant: 'logo'`) instead of incorrect generic imagery.

### 2. Stability & Performance 🚀
- **GLightbox Dependency Fix:** Resolved a critical "infinite retry loop" in the GLightbox loader by ensuring the library's CSS and JS dependencies are correctly injected into all service sub-pages (`estética`, `barbería`).
- **Grid ID Correction:** Fixed a DOM ID mismatch in the Barber page that caused the "Women's Hair Services" grid to load instead of the "Barber Services".
- **Console Cleanup:** Removed verbose initialization logs from production code to reduce browser console noise.

### 3. Service Page Refactoring & Optimization (PM Session) 🏗️
- **Centralized Logic (`ServicePageManager`):** Eliminated code duplication by implementing a robust, centralized controller that manages all service sub-pages (`Peluquería`, `Barbería`, `Estética`). It intelligently detects the current context to inject the correct data.
- **Dynamic Hero with SSG Support:** 
    - Replaced hardcoded Hero HTML with a dynamic `#hero-root` container.
    - **Crucial SEO Fix:** Renamed the target ID from `services-hero-root` to `hero-root` to align with the `scripts/ssg.js` pipeline. This ensures the Hero Content (H1, Description) is **pre-rendered** during the build process, making it instantly visible to Google Bots without JavaScript.
- **Performance (Lazy Loading):** ⚡
    - **Smart Loading Strategy:** Implemented `loading="lazy"` on all `ServiceCard` images (Grid, Overlay, Logo variants) to prioritize bandwidth for the Critical Rendering Path.
    - **LCP Protection:** Maintained `loading="eager"` exclusively for Hero images to ensure the Largest Contentful Paint metric remains green.
    - **Build Metrics:** Confirmed production build sizes are highly optimized (`styles.css`: ~15KB gzipped, `service-page.js`: ~3KB gzipped).
- **Architecture Stability:**
    - Restored **Floating Decorations (Parallax Leaves)** logic to work seamlessly with dynamic content injection.
    - Fixed `GLightbox` initialization errors on sub-pages by ensuring dependencies are present.

***

## 🔄 Recent Updates (February 28, 2026)

### 1. Loyalty Program Enhancements (Fidelización) 🎁
- **Mobile-Optimized Date Selector**: Integrated `Flatpickr` via CDN on the `fidelizacion/index.html` page. Configured with `disableMobile: true` to enforce a professional, custom UI over native device pickers, significantly improving the year-selection experience for users. The internal date format consistently remains `YYYY-MM-DD` to ensure seamless integration with the N8N webhook and Supabase.
- **QR Code Web Scanner Modal**: Added a "Scan QR" button to the unified header. Clicking this button triggers an elegant, animated modal displaying a high-contrast, lightweight (574 bytes) PNG QR code. This allows walk-in clients to easily scan and access the loyalty form from their own devices.

---

## 🔄 Recent Updates (January 26, 2026)

### 1. JavaScript Architecture Refactor (Clean Code) 🏗️
- **Decoupled Logic**: Split `main.js` into `App.js` (Pure Business Logic Class) and `main.js` (Entry Point). This separation prevents side-effects when importing the App class in other scripts.
- **Fixed Race Conditions**: Resolved a critical "double initialization" bug that caused interactive components (like FAQ Accordions) to fail on service pages. `service-page.js` and `nails-page.js` now handle App instantiation explicitly using the Singleton pattern.
- **Build System Update**:  Added `App.js` to the cache-busting pipeline in `scripts/build.js` to ensure production users receive the latest logic updates.

### 2. Content Improvements ✂️
- **Haircut FAQ**: Updated the Frequently Asked Questions in `cortes-de-pelo.html` to be service-specific (Visagism, curly hair care, cut frequency) instead of generic content.

---

## 🔄 Recent Updates (January 22, 2026)

### 1. Deployment Automation (GitHub Pages) 🚀
- **Automated Deploy Command**: Added `npm run deploy` script to `package.json`.
    - This command automates the entire process: running the build (`npm run build`) and pushing the `dist/` folder to the `gh-pages` branch using the `gh-pages` library.
    - Zero configuration required for future updates.

### 2. UI Enhancements (Google Reviews & Timeline) ✨
- **Infinite Marquee**: Implemented a continuous, smooth-scrolling marquee for Google Reviews, displaying real customer testimonials dynamically.
- **Timeline Updates**: Updated the "Trayectoria" section with new milestones for **2024** (Service Expansion) and **2026** (Digital Transformation).

---

## 🔄 Recent Updates (January 21, 2026)

### 1. Preview Deployment System (GitHub Pages)
- Implemented a robust build-and-deploy workflow for generating preview links via GitHub Pages.
- **Dynamic Path Resolution**: Refactored `main.js` core logic (`App` class) to intelligently detect the application root (`appRoot`), enabling seamless support for subdirectory deployments (e.g., `/repo-name/`) while maintaining compatibility with the production root domain.
- **SSG Asset Fix**: Enhanced `scripts/ssg.js` to automatically calculate subdirectory depth and prefix asset paths (images/links) with `../../` for deep service pages, ensuring zero-configuration deployment.

### 2. SSG & SEO Expansion
- Integrated `nosotros.html` and `contacto.html` into the Static Site Generation pipeline, ensuring critical H1 titles and Hero sections are pre-rendered for SEO.
- **Data Cleanup**: Standardized all image paths in `pagesData.js` to be root-relative, removing fragile `../../` hardcoding.

### 3. Bug Fixes
- **Blog Generation**: Resolved `TypeError` in `scripts/generate-blog.js` caused by attempting to sort an immutable (`Object.freeze`) array.
- **Broken Links**: Fixed 404 errors for internal service links in the Preview environment by implementing absolute path hydration on the client side.

---

## 🔄 Recent Updates (January 20, 2026)

### 1. Page Refactoring & Enrichment
- **`nosotros.html`**:
    - Refactored to use standard `#app-wrapper` and `.site-header` architecture.
    - Implemented **dynamic hero section** injection via `main.js`.
    - Added "Nuestros Pilares" (Values) section with micro-interactions.
    - Added "Nuestra Trayectoria" (Timeline) section.
    - Integrated Client Reviews Carousel (migrated from `resenas.html`).
- **`contacto.html`**:
    - Refactored to use standard `#app-wrapper` and `.site-header` architecture.
    - Implemented **dynamic hero section** injection.
    - Redesigned "Visítanos" section with premium card layout and improved map integration.
- **Removed**: `resenas.html` (content integrated into other pages).

### 2. Architecture Standardization
- Enforced `site-header` + `app-wrapper` structure across all main pages.
- Centralized Hero logic in `main.js` and `pagesData.js`.
- Cleaned up obsolete inline styles and static scripts.

### 2. Codebase Improvements
- **`HeaderController.js`**: Refactored to accept dependency injection of the header element for better robustness. Added fallback logic for DOM selection.
- **`main.js`**: Updated `initCoreComponents` to explicitly pass the header element to the controller.
- **Cleanup**: Removed unused duplicate `barber-hero.jpg` from root directory.

---



## 📂 Project Structure

### 📝 Últimas Actualizaciones (19 de enero, 2026)
- **Mejoras Visuales y UX (Peluquería y Balayage):** ✨
    - **Carruseles "Antes y Después":** Implementación de una nueva funcionalidad en el Lightbox de Balayage y Color, que permite ver múltiples imágenes (resultado y estado previo) por cada tarjeta de servicio sin saltar a servicios diferentes.
    - **Navegación Lightbox Optimizada:** Corrección de la visibilidad de las flechas de navegación en dispositivos móviles y ajuste de la posición del botón de cierre para evitar conflictos táctiles.
    - **Galería de Cortes:** Actualización de imágenes en las tarjetas y galería de "Cortes de Pelo", eliminando contenido repetido y añadiendo trabajos reales (Corte Bob, Capas, Pixie).
    - **Galería de Balayage:** Enriquecimiento visual con fotos de resultados reales de corrección de color y balayage rubio, reemplazando placeholders genéricos.
- **Optimización de Conversión (Uñas):** 💅
    - **Hero Section Emotivo:** Actualización de la imagen principal del Hub de Uñas (`unas-spa`) por una fotografía que muestra rostro de cliente satisfecho, mejorando la conexión emocional y la confianza.

### 📝 Últimas Actualizaciones (16 de enero, 2026)
- **Experiencia de Usuario (Chat Widget WhatsApp):** 💬
    - **Prevención de Errores Móviles:** Se reemplazó el enlace directo por un **Widget Interactivo** tipo "Interruptor". Esto evita que los usuarios abandonen la web por clics accidentales al hacer scroll en dispositivos móviles.
    - **Interfaz de Chat Simbólico:** Al hacer clic, se despliega una ventana modal con estética nativa (encabezado verde, badge de verificado, mensaje de bienvenida), aumentando la confianza antes de la conversión.
    - **Refactorización Clean Code:** El componente `WhatsAppButton.js` fue reescrito totalmente bajo principios SOLID, dividiendo la lógica en funciones pequeñas y mantenibles (`_getHeaderHTML`, `_getBodyHTML`).
    - **Correcciones Visuales:** Solución al error de visibilidad del logo (fondo oscuro para logo blanco) y optimización de assets a formato WebP.

### 📝 Últimas Actualizaciones (15 de enero, 2026)
- **Hub de Estética (Renovación Total):** ✨
    - **Reestructuración Completa:** Se rediseñó la página `servicios/estetica/index.html` bajo la arquitectura estándar del sitio (`site-header`, `app-wrapper`), eliminando deuda técnica y scripts inline.
    - **Grid de Servicios Dinámico:** Implementación de carga dinámica de servicios desde `js/data/estheticsServices.js`.
    - **Tarjetas de Servicio Mejoradas:** Se añadieron **Iconos SVG Representativos** (Spa, Limpieza, Masaje, Cejas, Depilación) para mejorar la identificación visual de cada servicio.
    - **Consistencia Visual:** Unificación del Hero Section (tarjeta flotante superpuesta) y activación de decoraciones 3D (hojas flotantes) para igualar la experiencia de usuario con Peluquería.
- **Carrusel de Marcas (Refactorización):** 🤝
    - **Lógica Unificada:** Creación del componente genérico `BrandsSection.js` y centralización de datos en `brandsData.js`.
    - **Ancho Dinámico Inteligente:** Solución definitiva al problema de márgenes inconsistentes mediante cálculo matemático basado en el ancho real del texto.
    - **Experiencia de Usuario:** Se redujo la velocidad de la animación para una lectura más cómoda y sutil.
- **Botón de WhatsApp (CRO):** 💬
    - **Tooltip Persuasivo:** Implementación de una etiqueta flotante ("¡Agenda tu cita aquí!") con animación de rebote y posicionamiento superior, diseñada para aumentar la tasa de clics sin obstruir el contenido.
- **Navegación y UX:** 🧭
    - **Breadcrumbs (Migas de Pan):** Corrección de lógica para garantizar rutas completas y consistentes en todas las subpáginas de Peluquería y Uñas, y soluciones de visibilidad bajo encabezados fijos.

### 📝 Últimas Actualizaciones (14 de enero, 2026)
- **Refactorización Completa de JavaScript (Clean Code):** 🏗️
    - **Arquitectura Modular:** Se reestructuró todo el código JS del cliente en una arquitectura clara: `components/`, `controllers/`, `services/`, `data/`.
    - **Patrones de Diseño:**
        - **Singleton:** Implementado en `TranslationService` para gestión global de estados.
        - **App Class:** Nueva clase `App` en `main.js` como punto de entrada único para la orquestación inicial.
        - **ServicePageManager:** Nueva clase en `service-page.js` para gestionar la lógica específica de subpáginas.
    - **Documentación & Tipado:** Se añadieron definiciones **JSDoc** (`@typedef`, `@param`) en todos los archivos, especialmente en la capa de datos (`js/data/*.js`) y se aplicó `Object.freeze()` para garantizar inmutabilidad.
### 📝 Últimas Actualizaciones (28 de enero, 2026)
- **Estandarización Visual y Funcional (Bento Grid Global):** 🖼️
    - **Migración de Galerías:** Se reemplazaron las galerías antiguas en `Balayage`, `Color y Tinturas` y `Tratamientos Capilares` por el componente unificado **Bento Grid**, asegurando una experiencia visual consistente y premium.
    - **Funcionalidad "Antes y Después":** Implementación de una lógica avanzada en `BentoGrid.js` que permite mostrar comparativas de casos de éxito (Portadas + Sub-imágenes ocultas) accesibles vía lightbox.
    - **Saneamiento de Assets (SEO):** Se renombraron masivamente los archivos de imagen para eliminar caracteres especiales (`ñ`) que causaban errores 404 en servidores web estrictos, y se actualizaron todas las referencias internas en `pagesData.js` y `colorStyles.js`.
    - **Optimización de Rutas:** Se completó la migración a rutas absolutas (`/images/...`) en la configuración de datos, eliminando la dependencia de hacks relativos (`../../`) y blindando la carga de imágenes desde cualquier nivel de profundidad de URL.

- **Correcciones Críticas y Mejoras:** 🛠️
    - **Rutas Relativas Dinámicas:** Se corrigió el algoritmo `calculateBasePath` en `main.js` para soportar correctamente la navegación en páginas anidadas profundas (ej: `/servicios/peluquería/index.html`).
    - **Optimización de Imports:** Eliminación de dependencias circulares y duplicadas en `TranslationService`.
    - **Refinamiento de UX (Barbería):** 💈
        - **Menú Simplificado:** Se actualizó la navegación principal, consolidando la sección de Barbería en un enlace único y directo "Corte y Barba" que dirige a la página especializada.
        - **Modal Interactivo:** Implementación de un modal detallado para el servicio "Arreglo de Barba" en la página de servicios, con carga dinámica de controladores (`lazy loading`) y corrección de posicionamiento (`fixed`) para garantizar su correcta visualización y cierre.

### 📝 Últimas Actualizaciones (12 de enero, 2026)
- **Consistencia de Experiencia de Usuario (Service Pages):** ✨
    - **Solución de Saltos Visuales (Layout Shift):** Se corrigió definitivamente el problema de "brinco" en la sección de Preguntas Frecuentes (FAQ) en todas las páginas de servicios (`Peluquería`, `Balayage`, `Barbería`, `Cortes`, `Tratamientos`) eliminando animaciones conflictivas en bloques extensos.
    - **Navegación Móvil (Breadcrumbs):** Se aumentó el espaciado superior (`pt-32`) del componente de migas de pan para garantizar su visibilidad en móviles bajo el encabezado fijo.
    - **Estandarización de Estructura:** Se unificó la estructura HTML del Hero Section en `peluqueria/index.html` para coincidir con las subpáginas, moviendo el `id="inicio"` al elemento `<section>`.
- **Salubridad del Código (Code Health):** 🛠️
    - **Limpieza de Deuda Técnica:** Eliminación de bloque de scripts duplicados y atributos oxidados (`data-floating-bg`) que ya no cumplían función.
    - **Corrección de Metadatos SEO:** Alineación estricta de `twitter:url` y Schema JSON-LD con las URLs canónicas correctas en la página principal de Peluquería.

### 📝 Últimas Actualizaciones (10 de enero, 2026)
- **Refactorización Mayor de JavaScript (Arquitectura Modular):** 🏗️
    - **Descomposición de UIService:** Se eliminó el "God Object" `UIService.js`, dividiendo sus responsabilidades en controladores atómicos y mantenibles: `HeaderController`, `ModalController`, `VideoPlayerController` y `GalleryController`.
    - **Punto de Entrada Centralizado:** Se creó `js/main.js` para orquestar la inicialización de la Home, reemplazando scripts inline dispersos y mejorando el orden de ejecución.
- **Experiencia de Usuario (Peluquería):** 🍃
    - **Decoraciones Flotantes (Parallax):** Se implementó la animación de hojas 3D en la página de Peluquería (`peluqueria/index.html`), reutilizando el componente `FloatingDecorations`.
    - **Optimización de Activos:** Las imágenes decorativas se migraron de PNG a **WebP**, reduciendo su peso en un ~60% para asegurar un LCP óptimo sin perjudicar el SEO.
    - **Corrección de Contenido:** Revisión ortográfica y gramatical completa (Sentence Case) en títulos y descripciones de servicios.

### 📝 Últimas Actualizaciones (8 de enero, 2026 - Parte 2)
- **UX Multimedia ("Bento Grid" Premium):**
    - Se transformó la galería tradicional de imágenes en un **Bento Grid** moderno en las páginas `peluquería/index.html` y `cortes-de-pelo-en-chia.html`.
    - **Video Híbrido:** Se integró contenido de video (`.mp4`) con **Lazy Loading Inteligente** (IntersectionObserver + Poster) para no afectar la velocidad de carga inicial (Core Web Vitals).
    - **SEO de Video:** Implementación de Schema Markup **VideoObject (JSON-LD)** para garantizar la indexación correcta en Google Search Console.
    - **Pinterest Mobile Layout:** Optimización específica para móviles, pasando de 1 columna a **2 columnas**, mejorando la densidad de contenido y la retención del usuario.
    - **Conversion rate optimization (CRO):** Se reemplazó el botón saliente de Instagram por un **Call-to-Action (CTA) contextual** directo a WhatsApp al final de cada galería.

### 📝 Últimas Actualizaciones (8 de enero, 2026 - Parte 1)
- **Refactorización de Assets (Imágenes):**
    - Se reorganizó la carpeta `images/` eliminando el subdirectorio obsoleto `fotos_galeria` y moviendo los recursos a carpetas semánticas (`peluqueria`, `spa-y-estetica`, `unas-manicure-pedicure`, `team`).
    - Se actualizaron masivamente todas las referencias en HTML y JS, y se restauraron archivos eliminados accidentalmente (`video_galeria`).
- **Corrección de UX en Navegación (Navbar):**
    - **Scroll Offset Fix:** Se eliminó el ancla `#inicio` en los enlaces de la Home para evitar que el navegador cargue la página con un desplazamiento indeseado.
    - **Lógica de Colapso Invertida:** Se corrigió el CSS para que la barra inicie "Alta" (con padding) y se contraiga al hacer scroll, alineando la transición visual con la reducción del logo.
    - **Compilación Manual:** Se documenta que cambios en `input.css` requieren ejecutar `npx @tailwindcss/cli -i ./css/input.css -o ./css/styles.css` si no se usa el modo *dev*.

## Arquitectura y Escalabilidad (Nuevo)

Para garantizar la estabilidad visual y el correcto funcionamiento del menú móvil en todas las páginas, se han establecido los siguientes estándares:

1.  **Wrapper de Aplicación**: Todo el contenido visible (excepto el Header) debe estar dentro de un `<div id="app-wrapper" class="relative w-full overflow-x-hidden">`. Esto previene conflictos de *stacking context* con elementos flotantes.
2.  **Header Estándar**: Se debe usar la clase CSS `.site-header` en la etiqueta `<header>` para asegurar posicionamiento fijo y z-index correcto.
3.  **Documentación**: Consulta `LAYOUT_GUIDE.md` en la raíz del proyecto para detalles de implementación de nuevas páginas.
### 📝 Últimas Actualizaciones (8 de enero, 2026)
- **Refactorización de Assets (Imágenes):**
    - Se reorganizó la carpeta `images/` eliminando el subdirectorio obsoleto `fotos_galeria` y moviendo los recursos a carpetas semánticas (`peluqueria`, `spa-y-estetica`, `unas-manicure-pedicure`, `team`).
    - Se actualizaron masivamente todas las referencias en HTML y JS, y se restauraron archivos eliminados accidentalmente (`video_galeria`).
- **Corrección de UX en Navegación (Navbar):**
    - **Scroll Offset Fix:** Se eliminó el ancla `#inicio` en los enlaces de la Home para evitar que el navegador cargue la página con un desplazamiento indeseado.
    - **Lógica de Colapso Invertida:** Se corrigió el CSS para que la barra inicie "Alta" (con padding) y se contraiga al hacer scroll, alineando la transición visual con la reducción del logo.
    - **Compilación Manual:** Se documenta que cambios en `input.css` requieren ejecutar `npx @tailwindcss/cli -i ./css/input.css -o ./css/styles.css` si no se usa el modo *dev*.

### 📝 Últimas Actualizaciones (4 de enero, 2026)
- **Estabilización de UI y Arquitectura (Tailwind v4):**
    - **Solución de Bugs Críticos:**
        - **Navbar Invisible:** Se corrigió un conflicto de renderizado en Chrome invirtiendo la lógica de visibilidad (`Desktop-First`) y usando clases semánticas.
        - **Dropdown de Servicios:** Se implementó una lógica híbrida (CSS/JS) robusta que soporta tanto *hover* en escritorio como *clic* en dispositivos táctiles.
        - **Dark Mode Reactivo:** Se migró el sistema de temas a **Variables CSS Reactivas**, eliminando el retraso de renderizado (scroll repaint bug) y asegurando una transición instantánea y fluida en toda la página.
    - **Clean Code & Refactorización:**
        - **Centralización de Estilos:** Se eliminaron clases de utilidad redundantes (`bg-brand-light`) de **todos** los archivos HTML. El estilo base del sitio ahora se controla de forma global y mantenible desde `input.css`.
    - **Infraestructura de Compilación:** Se reparó y estabilizó el pipeline de construcción de Tailwind v4, asegurando la correcta generación de binarios y estilos.

### 📝 Últimas Actualizaciones (7 de enero, 2026)
- **Estrategia SEO Local & Arquitectura:**
    - **Páginas de Servicio Especializadas:** Se crearon 7 páginas estáticas optimizadas para SEO local (ej: `cortes-de-pelo-en-chia.html`) con H1s únicos y contenido semántico, viviendo en la raíz para URLs limpias.
    - **Inyección SSG Global:** Se actualizó `scripts/ssg.js` para pre-renderizar componentes dinámicos (`ServiceCard`) en *todas* las páginas de servicio durante el build, mejorando el Core Web Vitals (LCP).
- **Estabilidad de Navegación:**
    - **Rutas Absolutas:** Se migraron todos los enlaces internos (`js/data/*.js`) a formato absoluto (`/ruta...`). Esto soluciona definitivamente los errores 404 al navegar entre niveles de carpetas (`root` vs `peluqueria/` vs `servicios/`).
    - **Breadcrumbs:** Corrección de rutas en la navegación de migas de pan.

### 📝 Últimas Actualizaciones (5 de enero, 2026)
- **Correcciones Post-Migración Tailwind v4:**

    - **Navbar Color Fix:** Se forzó el color inicial de la barra de navegación usando un valor arbitrario (`bg-[#6B755A]`) para garantizar su visibilidad antes de hacer scroll, corrigiendo el comportamiento donde aparecía transparente o invisible inicialmente.
    - **Limpieza de CSS:** Se eliminaron reglas redundantes en `input.css` que generaban conflictos de especificidad con las utilidades de color.

### 📝 Últimas Actualizaciones (Sesión PM, 5 de enero 2026)
- **Depuración Mayor (Code Cleanup):** 🧹
    - **Eliminación de Features:** Se retiraron completamente el sopote para **Modo Oscuro** y **Multi-idioma (I18n)** para simplificar la UX y eliminar código muerto.
    - **Identidad Visual:** Se estableció un sistema de diseño estricto dual: **Playfair Display** (Títulos) y **Montserrat** (Textos), eliminando Lato y otras fuentes.
    - **Archivos:** Eliminación de logs (`SESSION_LOGS.md`) y backups obsoletos.
- **Optimización SEO Técnica (Core Web Vitals):** 🚀
    - **Solución CLS (Cumulative Layout Shift):** Se implementó una arquitectura **SSG (Static Site Generation)** para el Navbar y Footer.
    - **Script SSG:** Nuevo script `scripts/ssg.js` que inyecta el HTML de los componentes *durante el build*, garantizando que Google y otros bots vean el menú completo instantáneamente y eliminando los saltos visuales de carga.

### 📝 Últimas Actualizaciones (26 de diciembre, 2025)
- **Infraestructura SEO (Crítico):**
    - **Unificación de Dominio:** Se estableció el dominio raíz `https://narbossalon.com` (Non-WWW) como el estándar oficial para alinearse con el historial de Google Search Console.
    - **Redirección de index.html:** Se implementó una regla 301 en `.htaccess` para redirigir peticiones de archivos físicos `index.html` a la raíz del directorio, eliminando problemas de contenido duplicado.
- **Automatización del Build:**
    - **Cache Busting Automático:** Se mejoró el script `scripts/build.js` para inyectar automáticamente un hash de versión (`?v=timestamp`) en las referencias a CSS y JS en todos los archivos HTML de producción.
    - **Generación Dinámica de Sitemap:** Ahora el sitemap se genera automáticamente con el dominio raíz correcto antes de cada compilación.
- **Optimización de Rendimiento (Performance):**
    - **Migración a WebP:** Se convirtieron todas las imágenes de los artículos del blog a formato **WebP**.
    - **Configuración de Servidor Avanzada:** Optimización de `.htaccess` con compresión Gzip y políticas de caché de 1 año para activos estáticos.

### 🔮 Roadmap & Transición 2026 (Enero)
- **Arquitectura Multi-Página:** El proyecto ha completado su transición de una Landing Page inicial a una arquitectura web robusta con URLs dedicadas para cada servicio (ej: `/servicios/peluqueria/`), Blog y un ecosistema de Fidelización automatizado.
- **Actualización de Stack:** Se ha programado la actualización de **Tailwind CSS a la versión v4.x** para enero de 2026.
    - *Nota:* Se ha **congelado** la refactorización profunda de CSS (safelist/config) hasta esa fecha para garantizar la estabilidad del sitio durante la temporada de fin de año.

### 📝 Últimas Actualizaciones (14 de febrero, 2026)
- **Saneamiento SEO y URLs Limpias:**
    - Se eliminaron todas las referencias físicas a `index.html` en los controladores de JavaScript (`service-page.js`, `nails-page.js`, `hair-page.js`) y el componente `Navbar.js`.
    - Ahora el sitio utiliza al 100% rutas amigables basadas en directorios (`/servicios/peluqueria/` en lugar de `/servicios/peluqueria/index.html`), optimizando el presupuesto de rastreo de Google (Crawl Budget).
- **Corrección de Sitemap:**
    - Se arregló un bug crítico en el script `generate-sitemap.js` que generaba URLs malformadas (faltante de slash).
    - El sitemap ahora se autovalida y normaliza todas las rutas antes de la exportación.
- **Optimización Preventiva de CLS (Brands):**
    - Se implementó una reserva de espacio (`min-height`) para el contenedor `#home-brands-root` en la home, eliminando el salto de contenido (Layout Shift) al cargar dinámicamente el carrusel de marcas premium.
- **Producción y Cache Busting:**
    - Se generó un nuevo Build de producción forzando la actualización de activos mediante nuevos hashes de versión (`styles.ccb77b7a.css`, `main.1c1fcd57.js`), garantizando que las mejoras de hoy sean visibles de inmediato para todos los usuarios.

### 📝 Últimas Actualizaciones (13 de febrero, 2026)
- **Finalización del Sistema de Fidelización:**
    - Se optimizó el flujo de correos (n8n) reemplazando logos SVG por PNG para máxima compatibilidad con clientes de correo móviles.
    - Se centralizó el código QR en el cuerpo del email y se mejoró la UX del formulario con prefijos telefónicos automáticos (`+57`).
    - Despliegue de las reglas de seguridad `noindex` para la sección de fidelización en `robots.txt`.

### 📝 Últimas Actualizaciones (25 de diciembre, 2025)
- **Mejoras de UX y Rendimiento (ReviewsCarousel):**
    - Se eliminó por completo el **CLS (Cumulative Layout Shift)** en el carrusel de testimonios implementando una técnica moderna de **CSS Grid Stack**.
    - Ahora el carrusel mantiene una altura estable automáticamente sin necesidad de cálculos costosos en JavaScript, evitando saltos de contenido en móviles.
    - Se añadieron transiciones suaves de opacidad (fade) entre diapositivas.
- **Refactorización de Arquitectura (Clean Code):**
    - **I18nService Singleton:** Se implementó el patrón Singleton para el servicio de idiomas, permitiendo un acceso global eficiente a las traducciones desde cualquier controlador.
    - **Configuración Centralizada:** Se extrajeron los datos estáticos (redes sociales) a `js/config.js`, mejorando la mantenibilidad y siguiendo el principio Open/Closed.
    - **Controlador de Formulario:** Se delegó la lógica de textos de estado al `I18nService`, eliminando duplicidad de código.
- **Accesibilidad y Diseño (ContactForm):**
    - Se corrigió un problema crítico de contraste en los campos del formulario, asegurando que el texto sea legible tanto en modo claro como oscuro.
    - Se optimizaron los estilos de los inputs para una mejor experiencia táctil en móviles.
- **Corrección Crítica de UI (MobileMenu):**
    - Se implementó un patrón de "Portal" para el menú móvil, moviéndolo al `<body>` al inicializar para evitar conflictos de contexto de apilamiento (`z-index`) y desplazamiento visual.

### 📝 Últimas Actualizaciones (24 de diciembre, 2025)
- **Estandarización de Footer:** Se modularizó el pie de página (`Footer`) como un componente reutilizable, implementándolo en la Home, el índice del Blog y todos los artículos.
- **Componente de Contacto Independiente:** Se separó el formulario de contacto (`ContactForm`) del footer. Esto permite una mayor flexibilidad al escalar la web, pudiendo insertar el formulario en cualquier sección o página nueva de forma independiente.
- **Optimización de Mantenimiento:** La actualización de enlaces globales (como redes sociales o créditos del desarrollador) ahora se realiza en un solo archivo centralizado para toda la web.

⚙️ Automatización y Gestión del Blog
Para mantener la escalabilidad y el SEO, el proyecto cuenta con herramientas CLI personalizadas:

1.  **Crear un Nuevo Artículo:**
    ```bash
    npm run new-post
    ```
    *Te guiará paso a paso para definir título, URL y descripción. Genera el HTML y actualiza la BD automáticamente.*

2.  **Regenerar el Índice del Blog:**
    ```bash
    npm run generate:blog
    ```
    *Lee `js/data/articles.js` y actualiza `blog/index.html`. (Se ejecuta automáticamente al hacer build).*

## 🧩 Componentes Reutilizables y Guías

### 🖼️ BentoGrid (Galería de Trabajos)
Ubicación: `js/components/BentoGrid.js`

Este componente genera una cuadrícula dinámica de imágenes/videos y soporta la funcionalidad premium de **"Antes y Después"**.

#### ✨ Funcionalidad "Antes y Después" (Carrusel Aislado)
Permite que una tarjeta muestre el **Resultado Final** (portada) y, al hacer clic, abra un Lightbox aislado que contiene tanto el resultado como el estado anterior.

**Cómo Implementarlo:**
En `js/data/pagesData.js`, añade un objeto al array `gallery` con la propiedad `subImages`:

```javascript
{
    type: 'image',
    layout: 'vertical', // Opciones: 'vertical', 'square', 'horizontal', 'featured-video'
    src: '../../images/pages/peluqueria/casos/caso-despues.jpg', // 📸 PORTADA (Resultado Final)
    title: "Título del Caso",
    subtitle: "Subtítulo Descriptivo",
    alt: "Descripción SEO del resultado",
    
    // 🚀 La magia ocurre aquí:
    subImages: [
        {
            src: '../../images/pages/peluqueria/casos/caso-antes.jpg', // 📸 IMAGEN OCULTA (Estado Previo)
            alt: 'Descripción del estado inicial'
        }
    ]
}
```

#### 🛡️ Mecanismos de Seguridad (Robustez)
Para evitar errores de navegación (ej: abrir la imagen JPG en una pestaña nueva si falla JS), el componente implementa **Navigation Guard**:
1.  **Enlaces Seguros**: Los links se generan con `href="javascript:void(0)"`.
2.  **Data Attributes**: La URL real reside en `data-href`, que es leída por GLightbox.
3.  **Inyección CSS**: `ServicePageManager.js` inyecta estilos críticos (`!important`) para forzar la visibilidad de los botones de navegación (flechas/cerrar) sobre cualquier capa del sitio.

#### 🔍 Guía de SEO para Imágenes
*   **Ubicación**: Almacenar los casos de éxito en `images/pages/peluqueria/casos_exito/`.
*   **Naming Convention**: Usar palabras clave descriptivas.
    *   ❌ Mal: `IMG_2831.jpg`, `caso1-antes.jpg`
    *   ✅ Bien: `balayage-rubio-perla-chia-antes.jpg`, `correccion-color-cabello-dañado-despues.jpg`

---

3.  **Compilar Proyecto (Producción):**
    ```bash
    npm run build
    ```
    *Ejecuta la generación del blog, compila Tailwind CSS, minifica JS/HTML y prepara la carpeta `dist/`.*

🛠️ Tecnologías Utilizadas
Este proyecto fue construido utilizando tecnologías web modernas, enfocadas en la eficiencia, el rendimiento y la mantenibilidad.

- **HTML5:** Estructura semántica y accesible.
- **Tailwind CSS:** Framework CSS "utility-first" para un diseño consistente y optimizado.
- **JavaScript (ES6+ Modules):** Arquitectura modular basada en componentes independientes.
- **Node.js Build Pipeline:** Scripting personalizado para optimización de activos y automatización de despliegue.
- **GLightbox:** Para una galería de imágenes interactiva y accesible.
***

## 🔄 Recent Updates (February 17, 2026)

### 1. Performance: Lazy Loading Architecture ⚡
*   **Problem:** PageSpeed Insights flagged high "Unused JavaScript" and Total Blocking Time (TBT) due to loading heavy components (Gallery, Video, Reviews) immediately on initialization.
*   **Solution:** Refactored `App.js` to implement **Dynamic Imports (Code Splitting)** with `IntersectionObserver`.
    *   **Lazy Hydration:** Components like `ReviewsCarousel`, `GalleryController`, `VideoPlayerController`, and `ContactFormController` are now fetched and executed **only when the user scrolls near them**.
    *   **Critical Path Protection:** The Navbar, Hero Section, and HeaderController remain in the main bundle to ensure instant LCP and interactivity above the fold.
    *   **Result:** Significant reduction in initial bundle size and main thread blocking, improving PageSpeed scores.

### 2. SEO & Routing Fixes 🔍
*   **Navigation Repair:** Fixed a critical routing issue where "Nosotros" and "Contacto" links in the Navbar were point to non-existent directories (`/nosotros/`) in the local environment. Restored explicit `.html` extensions for robust local/production compatibility.
*   **Loyalty Program Styles:** Added the `fidelizacion` directory to `tailwind.config.js` content array. This prevents PurgeCSS from stripping essential styles for the loyalty program during the build process.
*   **Visual Feedback:** Added the missing `.input-focused` class to `input.css` to ensure the loyalty form provides proper visual feedback during user interaction.


### 3. Build & Deployment Stability 🛠️
*   **Sitemap Update:** Verified and updated `sitemap.xml` to include the latest clean URLs.
*   **Production Deployment:** All changes (Performance, SEO, Styles) have been merged to `main` and pushed to production.


## 🔄 Recent Updates (February 19, 2026)

### 1. Loyalty System Optimization (Email & QR) 📧
*   **Corporate Email Integration:** Updated all n8n workflows (`fidelizacion_automations_n8n.json` and `workflow_n8n.json`) to send emails via the corporate account `contacto@narbossalon.com` using `n8n-nodes-base.emailSend`.
    *   Replaced deprecated Gmail nodes.
    *   Updated templates (`birthday`, `reminder`, `welcome`) to correctly reference n8n data nodes.
*   **QR Redemption Logic Improvement:**
    *   Added `trim()` to the coupon code input in `canje_qr_workflow.json` to prevent failures due to invisible whitespace during scanning.


### 2. Mobile LCP Fix (Critical Image Resizing) ⚡
*   **Diagnosis:** Discovered that the mobile hero image `mujer-maquillaje-spa-salon-belleza-chia-mobile.webp` was identical in size to the desktop version (1920x1080px, ~83KB), causing a 9.3s LCP on mobile due to heavy decoding and resizing load.
*   **Fix:** Resized the asset to **768px width** using `cwebp`.
*   **Result:** File size dropped from **83KB to 25KB** (70% reduction). Mobile devices now download a correctly sized asset, significantly improving Core Web Vitals.

### 3. Loyalty System Polish (QR & Email) 📧
*   **Mobile QR Viz Fix:** 
    *   **Problem:** The QR code in the welcome email was not rendering on some mobile devices (iPhone mail app) due to format compatibility and strict threading rules.
    *   **Solution:** Updated the n8n email node to use the `qrserver` API with specific parameters: `format=png`, `bgcolor=ffffff`, and `qzone=1` (margin). This forces a clean PNG image readable in dark mode.
    *   **Result:** Verified successful QR rendering on iOS and Android devices.
*   **Workflow Robustness:**
    *   **Crash Prevention:** Added safe navigation `($json.query.code || '').trim()` to the webhook node in `fidelizacion/canje_qr_workflow.json` to prevent crashes on empty inputs.
    *   **Boolean Logic Fix:** Updated the "Check Status" node to handle `null` values from Supabase as `false` (unredeemed), resolving the issue where valid coupons were rejected.
    *   **Date Format:** Standardized the redemption date timestamp to ISO 8601 (`$now.toISO()`) for Supabase compatibility.
    *   **Mobile Response:** Added `Content-Type: text/html` headers to the webhook response nodes, ensuring the success/error messages render as a beautiful UI card on mobile instead of raw code.
