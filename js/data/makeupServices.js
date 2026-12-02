import { masterPrices } from './masterPrices.js';

export const makeupServices = Object.freeze([
    {
        id: 1,
        category: 'hub',
        title: "Maquillaje social",
        description: "Luce espectacular en tus eventos. Maquillaje de alta duración adaptado a tus facciones y tipo de piel.",
        image: "images/pages/maquillaje/maquillaje-social-chia-trabajo-1.webp",
        price: `Desde ${masterPrices.makeup.social}`,
        duration: '60 min',
        reserva: true
    },
    {
        id: 2,
        category: 'hub',
        title: "Maquillaje de Novia",
        description: "Tu día soñado merece un look perfecto. Paquetes especiales que incluyen prueba de maquillaje y peinado. Contáctanos para asesoría VIP.",
        image: "images/pages/maquillaje/maquillaje-novias-y-eventos-4.webp",
        price: 'Consultar planes',
        duration: '120 min',
        reserva: true
    },
    {
        id: 3,
        category: 'hub',
        title: "Maquillaje profesional diario",
        description: "Un look natural y elegante. Ideal para reuniones importantes, fotos corporativas o simplemente sentirte hermosa en tu día a día.",
        image: "images/pages/maquillaje/maquillaje-profesional-chia-narbos-spa.webp",
        price: `Desde ${masterPrices.makeup.diario}`,
        duration: '45 min',
        reserva: true
    }
]);
