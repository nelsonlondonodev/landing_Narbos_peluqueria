import { test } from 'node:test';
import assert from 'node:assert/strict';
import { camposAMano } from '../scripts/negocioEnSchema.js';

test('señala los datos del salón copiados, a cualquier profundidad', () => {
    const datos = { '@graph': [{ '@type': 'Service', provider: { '@type': 'BeautySalon', name: "Narbo's", telephone: '1', sameAs: [] } }] };
    assert.deepEqual(camposAMano(datos), ['telephone', 'sameAs']);
    assert.deepEqual(camposAMano({ '@type': ['BeautySalon', 'DaySpa'], priceRange: '$$' }), ['priceRange']);
    assert.deepEqual(camposAMano({ '@type': 'Organization', name: "Narbo's Salón Spa", logo: {} }), ['logo']);
});

test('deja lo propio de la página y lo que no es del salón', () => {
    assert.deepEqual(camposAMano({ '@type': 'BeautySalon', '@id': 'x', name: "Narbo's", image: 'y', aggregateRating: {}, hasOfferCatalog: {} }), []);
    assert.deepEqual(camposAMano({ '@type': 'Organization', name: "Narbo's Salón Spa", url: 'x', address: {} }), []);
    assert.deepEqual(camposAMano({ '@type': 'Organization', name: 'Otra', logo: {} }), []);
    assert.deepEqual(camposAMano({ '@type': 'WebPage', url: 'x' }), []);
});
