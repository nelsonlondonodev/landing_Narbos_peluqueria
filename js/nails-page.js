import { App } from './App.js';

import { BrandsSection } from './components/BrandsSection.js';
import { nailBrands } from './data/brandsData.js';
import { pagesData } from './data/pagesData.js';
import { nailsCardsFor, SUBTITULO_GALERIA_UNAS } from './data/nailsServices.js';
import { pintarGaleria } from './utils/galeria.js';
import { appendServiceCards } from './utils/serviceCards.js';

/**
 * Nails Page Logic
 * Custom logic for the Nails & Spa section.
 * Refactored for clean code and scalability.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Explicitly initialize Core App (Navbar, Footer, etc)
    if (!window.narbosApp) {
        const app = new App();
        window.narbosApp = app;
        app.init();
    }

    initPageComponents();
});

function initPageComponents() {

    initBrandsCarousel();
    initGallery();
    initNailServicesGrid();
}

/* -------------------------------------------------------------------------- */
/*                           COMPONENT INITIALIZERS                           */
/* -------------------------------------------------------------------------- */

function initGallery() {
    const config = pagesData[getPageKeyFromPath(window.location.pathname)];
    pintarGaleria(document.getElementById('nails-gallery-root'), config, {
        app: window.narbosApp,
        subtitulo: SUBTITULO_GALERIA_UNAS
    });
}

function getPageKeyFromPath(path) {
    if (path.includes('unas-acrilicas-gel')) return 'unas-acrilicas-gel';
    if (path.includes('manicure-pedicure')) return 'manicure-pedicure';
    return 'unas-spa'; // Default
}

function initBrandsCarousel() {
    new BrandsSection('nail-brands-root', nailBrands).render();
}



/* -------------------------------------------------------------------------- */
/*                                    GRID                                    */
/* -------------------------------------------------------------------------- */

/**
 * Pinta el grid en desarrollo; con el build ya llega pintado por el SSG.
 */
function initNailServicesGrid() {
    const grid = document.getElementById('nail-services-grid');
    if (!grid || grid.children.length > 0) return;

    appendServiceCards(grid, nailsCardsFor(getPageKeyFromPath(window.location.pathname)));
}
