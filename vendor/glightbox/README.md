# GLightbox 3.3.1 (autohospedado)

El visor de fotos de las galerías. Copiado del paquete `glightbox@3.3.1` del registro,
descargado con pnpm:

    integrity  sha512-nXoKfJRnQTDaAFAw5799hjpfAAHx5aLvOLG0SIGudeMCwtHgO3P2/avNYapJ+SL4UEZxO2YNBPtq6pzMhSx42g==

Verificado idéntico byte a byte a lo que jsdelivr entregaba en producción:

    sha256  c67c59cdf980793b0216c9de9c6ebf688418838822af1e50b09439e3aa289ff3  glightbox-3.3.1.min.js
    sha256  6d3f62d4d17969f9c70e9438cf671004725019e868123f2ebc295a006f8d5d2d  glightbox-3.3.1.min.css

La versión va en el nombre del fichero porque es su propio cache busting, igual que en
`vendor/cookieconsent/`.

Ojo si una galería lleva algún día un vídeo dentro del visor: GLightbox pediría el
reproductor Plyr a `cdn.plyr.io`. Hoy no pasa: los vídeos abren el modal de YouTube.

Al actualizar: cambiar los dos ficheros, su nombre en las páginas con galería, en
`tests/visorGalerias.test.js` y estos hashes. La guarda `checkExternalCdn` del SSG corta
el deploy si una página vuelve a un CDN o pide un fichero de `vendor/` que no existe.

Licencia MIT, incluida en `LICENSE.md`.
