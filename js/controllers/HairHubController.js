import { ServiceCard } from '../components/ServiceCard.js';
import { hairSalonServices } from '../data/hairSalonServices.js';

/**
 * HairHubController
 * Gestiona el Hub de Peluquería. Las subpáginas no cargan `service-page.js`: las
 * lleva `hair-page.js`, con el registro de `hairPageServices.js`.
 */
export class HairHubController {
    constructor(app, pageKey) {
        this.app = app;
        this.pageKey = pageKey;
    }

    /**
     * Inicializa todos los componentes de la página de Peluquería.
     */
    init() {
        this.renderServicesGrid();
    }

    /**
     * Renderiza el grid de servicios del hub.
     */
    renderServicesGrid() {
        const grid = document.getElementById('hair-services-grid');
        if (!grid) return;

        grid.innerHTML = '';
        const fragment = document.createDocumentFragment();

        hairSalonServices.forEach(data => {
            const processedData = {
                ...data,
                image: this.app.resolvePath(data.image),
                link: this.app.resolvePath(data.link)
            };
            fragment.appendChild(new ServiceCard(processedData).render());
        });

        grid.appendChild(fragment);
    }
}
