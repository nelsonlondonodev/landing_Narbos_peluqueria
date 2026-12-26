/**
 * AnalyticsService - Carga diferida de Google Analytics y Clarity.
 *
 * Es el único sitio desde el que se cargan. Clarity iba incrustado en el `<head>` de cada
 * página y grababa también a quien no había aceptado las cookies (hasta 2026-12-26).
 */
class AnalyticsService {
    /**
     * @param {string} measurementId - ID de Google Analytics.
     * @param {string} [clarityId] - ID del proyecto de Clarity.
     */
    constructor(measurementId, clarityId) {
        this.measurementId = measurementId;
        this.clarityId = clarityId;
        this.gaLoaded = false;
        this.clarityLoaded = false;
        this.consentRequired = false; // Por defecto asumimos que no, hasta que se detecte zona regulada

        if (typeof window !== 'undefined') {
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function() {
                window.dataLayer.push(arguments);
            };
        }
    }

    /**
     * Define si se requiere consentimiento previo antes de cargar.
     */
    setConsentRequired(required) {
        this.consentRequired = required;
    }

    /**
     * Inicializa el servicio. Si se requiere consentimiento, espera a que se llame a enable().
     */
    init() {
        if (this.gaLoaded) return;

        // Si no se requiere consentimiento (fuera de la UE), cargamos normalmente con estrategia idle
        if (!this.consentRequired) {
            this._scheduleLoad();
            this.addInteractionListeners();
            this._scheduleClarity();
        }
    }

    /** Si alguna de las dos herramientas está ya midiendo esta visita. */
    get activo() {
        return this.gaLoaded || this.clarityLoaded;
    }

    /**
     * Activa manualmente la carga de GA (llamado desde el banner de cookies).
     */
    enable() {
        this._loadNow();
        this._loadClarity();
    }

    /**
     * Cola de Clarity: guarda los eventos hasta que llega su script. Solo existe cuando se
     * puede medir; sin ella, `trackClarityEvent` no hace nada.
     */
    _crearColaClarity() {
        window.clarity = window.clarity || function() {
            (window.clarity.q = window.clarity.q || []).push(arguments);
        };
    }

    /**
     * Clarity espera al evento `load` y a un hueco ocioso, o a la primera interacción: el
     * navegador concede huecos entre frames aunque queden recursos críticos en vuelo, y ahí
     * le robaría ancho de banda a la imagen LCP.
     */
    _scheduleClarity() {
        if (!this.clarityId) return;
        this._crearColaClarity();

        const cargar = () => this._loadClarity();
        const enReposo = () => {
            if (window.requestIdleCallback) requestIdleCallback(cargar, { timeout: 4000 });
            else setTimeout(cargar, 4000);
        };
        if (document.readyState === 'complete') enReposo();
        else window.addEventListener('load', enReposo, { once: true });

        ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(evt =>
            window.addEventListener(evt, cargar, { once: true, passive: true }));
    }

    _loadClarity() {
        if (this.clarityLoaded || !this.clarityId) return;
        this.clarityLoaded = true;
        this._crearColaClarity();

        const script = document.createElement('script');
        script.src = `https://www.clarity.ms/tag/${this.clarityId}?ref=bwt`;
        script.async = true;
        document.head.appendChild(script);
    }

    _scheduleLoad() {
        if (window.requestIdleCallback) {
            requestIdleCallback(() => this._loadNow(), { timeout: 4000 });
        } else {
            setTimeout(() => this._loadNow(), 4000);
        }
    }

    _loadNow() {
        if (this.gaLoaded) return;
        this.gaLoaded = true;

        const script = document.createElement('script');
        script.src = `https://www.googletagmanager.com/gtag/js?id=${this.measurementId}`;
        script.async = true;
        document.head.appendChild(script);

        gtag('js', new Date());
        gtag('config', this.measurementId);
    }

    addInteractionListeners() {
        const events = ['scroll', 'touchstart', 'mousemove', 'click'];
        const handler = () => {
            if (!this.consentRequired) {
                this._loadNow();
            }
            events.forEach(evt => document.removeEventListener(evt, handler));
        };

        events.forEach(evt => 
            document.addEventListener(evt, handler, { once: true, passive: true })
        );
    }
}

export { AnalyticsService };
