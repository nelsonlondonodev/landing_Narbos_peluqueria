import { getHomeModalsHTML } from '../components/HomeModals.js';
import { ServiceCard } from '../components/ServiceCard.js';
import { servicesData } from '../data/servicesData.js';
import { siteConfig } from '../config.js';

/**
 * HomeHubController
 * Controlador exclusivo para la lógica dinámica de la página principal (Home).
 */
export class HomeHubController {
    constructor(app) {
        this.app = app;
    }

    /**
     * Inicializa todos los componentes de la página de inicio.
     */
    init() {
        this.mountHomeModals();
        this.mountHomeServices();
        this.initHeroParallax();
        this.initInteractiveComponents();
        this.initMapLazyLoad();
    }

    /**
     * Monta el contenedor de los modales dinámicos específicos del Home.
     */
    mountHomeModals() {
        const modalsRoot = document.getElementById('modals-root');
        if (modalsRoot && modalsRoot.children.length === 0) {
            modalsRoot.innerHTML = getHomeModalsHTML();
        }
    }

    /**
     * Monta las tarjetas de servicio dinámicamente en el Grid de la portada.
     */
    mountHomeServices() {
        const grid = document.getElementById('services-grid');
        if (!grid || grid.children.length > 0 || !servicesData) return;

        grid.innerHTML = '';
        servicesData.forEach(data => {
            const processedData = {
                ...data,
                link: this.app.resolvePath(data.link),
                image: this.app.resolvePath(data.image),
                imageMobile: data.imageMobile ? this.app.resolvePath(data.imageMobile) : undefined
            };
            grid.appendChild(new ServiceCard(processedData).render());
        });
    }

    /**
     * Activa el movimiento del mosaico del hero. El módulo se pide en la primera entrada
     * del ratón, así no pesa en la carga ni llega a los móviles.
     */
    initHeroParallax() {
        const mosaico = document.querySelector('.hero-mosaic');
        const conRaton = '(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)';
        if (!mosaico || !window.matchMedia(conRaton).matches) return;

        mosaico.addEventListener('pointerenter', async (evento) => {
            const { seguirCursor } = await import('../components/HeroMosaicParallax.js');
            seguirCursor(mosaico, evento);
        }, { once: true });
    }

    /**
     * Carga diferida de componentes no críticos.
     */
    initInteractiveComponents() {
        // Slider de Marcas
        this.app.observeAndInit('#home-brands-root', async () => {
            const { BrandsSection } = await import('../components/BrandsSection.js');
            const { allBrands } = await import('../data/brandsData.js');
            new BrandsSection('home-brands-root', allBrands).render();
        });

        // Galería de Videos de YouTube
        this.app.observeAndInit('#video-gallery-root', async () => {
            const { YouTubeGallery } = await import('../components/YouTubeGallery.js');
            const { galleryVideos } = await import('../data/videoData.js');
            new YouTubeGallery('video-gallery-root', galleryVideos).render();
        });

        // Inicialización en tiempo de inactividad para componentes de UI secundarios
        const initSecondary = async () => {
            const [ { ModalController }, { ShareButton } ] = await Promise.all([
                import('./ModalController.js'),
                import('../components/ShareButton.js')
            ]);
            new ModalController();
            new ShareButton();
        };

        if (window.requestIdleCallback) {
            requestIdleCallback(initSecondary, { timeout: 2000 });
        } else {
            setTimeout(initSecondary, 2000);
        }
    }

    /**
     * Inicializa el escuchador para la carga diferida del mapa interactivo de la Home.
     */
    initMapLazyLoad() {
        const button = document.getElementById('load-map-home-btn');
        if (!button) return;

        button.addEventListener('click', () => {
            this.loadGoogleMap();
        });
    }

    /**
     * Crea e inserta el iframe de Google Maps en la sección del mapa de la Home.
     */
    loadGoogleMap() {
        const container = document.getElementById('map-home-container');
        const placeholder = document.getElementById('map-home-placeholder');
        if (!container || !placeholder) return;

        const iframe = document.createElement('iframe');
        iframe.src = siteConfig.contact.mapsEmbed;
        iframe.title = "Ubicación de Narbo's Salón Spa en Google Maps";
        iframe.className = "absolute inset-0 w-full h-full border-0 animate__animated animate__fadeIn";
        iframe.allowFullscreen = "";
        iframe.referrerPolicy = "no-referrer-when-downgrade";

        placeholder.style.opacity = '0';
        setTimeout(() => {
            placeholder.remove();
            container.appendChild(iframe);
        }, 500);
    }
}

