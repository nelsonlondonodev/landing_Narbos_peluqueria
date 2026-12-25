import { App } from './App.js';
import { appendServiceCards } from './utils/serviceCards.js';
import { pintarGaleria } from './utils/galeria.js';
import { pintarSeccionVideo } from './utils/seccionVideo.js';
import { removeExpiredBadges } from './utils/newBadge.js';
import { pagesData } from './data/pagesData.js';
import { makeupServices } from './data/makeupServices.js';

document.addEventListener('DOMContentLoaded', () => {
    initCoreApp();
    initPageComponents();
});

/**
 * Inicializa la aplicación principal (Navbar, Footer, etc.) si no existe
 */
function initCoreApp() {
    if (!window.narbosApp) {
        const app = new App();
        window.narbosApp = app;
        app.init();
    }
}

/**
 * Inicializa los componentes individuales de la página
 */
function initPageComponents() {
    initMakeupServicesGrid();
    pintarSeccionVideo(pagesData['maquillaje'], window.narbosApp);
    removeExpiredBadges();
    initGallery();
}

/* -------------------------------------------------------------------------- */
/*                                    GRID                                    */
/* -------------------------------------------------------------------------- */

/**
 * Pinta el grid de servicios en desarrollo; con el build ya llega pintado por el SSG.
 */
function initMakeupServicesGrid() {
    const gridContainer = document.getElementById('makeup-services-grid');
    if (!gridContainer || gridContainer.children.length > 0) return;

    appendServiceCards(gridContainer, makeupServices);
}

/**
 * Pinta la galería de maquillaje y le engancha el visor.
 */
function initGallery() {
    pintarGaleria(document.getElementById('makeup-gallery-root'), pagesData['maquillaje'], { app: window.narbosApp });
}
