import { pintarGaleria } from '../utils/galeria.js';
import { pagesData } from '../data/pagesData.js';
import { nailsCardsFor, SUBTITULO_GALERIA_UNAS } from '../data/nailsServices.js';
import { appendServiceCards } from '../utils/serviceCards.js';
import { BrandsSection } from '../components/BrandsSection.js';
import { nailBrands } from '../data/brandsData.js';

export class NailsHubController {
    constructor(app, pageKey) {
        this.app = app;
        this.pageKey = pageKey;
        this.config = pagesData[this.pageKey];
    }

    init() {
        this.renderServicesGrid();
        this.renderGallery();
        this.renderBrands();
    }

    renderBrands() {
        if (document.getElementById('nail-brands-root')) {
            new BrandsSection('nail-brands-root', nailBrands).render();
        }
    }

    /** Pinta el grid en desarrollo; con el build ya llega pintado por el SSG. */
    renderServicesGrid() {
        const grid = document.getElementById('nail-services-grid');
        if (!grid || grid.children.length > 0) return;

        appendServiceCards(grid, nailsCardsFor(this.pageKey));
    }

    renderGallery() {
        const root = document.getElementById('nails-gallery-root') || document.getElementById('bento-gallery-root');
        pintarGaleria(root, this.config, { app: this.app, subtitulo: SUBTITULO_GALERIA_UNAS });
    }
}
