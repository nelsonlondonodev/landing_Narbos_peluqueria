import test from 'node:test';
import assert from 'node:assert/strict';
import { hairCartaFor, hairOfferSchema, hairOffersFor, hairServicesFor, hairSubpageForCategory } from '../js/data/hairPageServices.js';
import { searchIndex } from '../js/data/searchIndex.js';

const PAGINA = 'tratamientos-capilares';

test('la carta de tratamientos trae sus dos grupos con precio', () => {
    const { groups } = hairCartaFor(PAGINA);

    assert.deepEqual(groups.map(grupo => grupo.items.length), [5, 8]);
    assert.ok(groups.flatMap(grupo => grupo.items).every(item => /\$\d/.test(item.price)));
});

test('una página sin carta no devuelve carta', () => {
    assert.equal(hairCartaFor('cortes-de-pelo'), null);
});

test('la carta se declara en las ofertas, pero no entra en el grid de tarjetas', () => {
    const tarjetas = hairServicesFor(PAGINA);
    const itemsCarta = hairCartaFor(PAGINA).groups.flatMap(grupo => grupo.items);

    assert.ok(tarjetas.length > 0);
    assert.deepEqual(hairOffersFor(PAGINA), [...tarjetas, ...itemsCarta]);
});

test('la oferta del schema lleva el importe solo cuando el precio trae cifras', () => {
    const fijo = hairOfferSchema({ title: 'Shampoo', description: 'Texto', price: '$12.000' });
    const desde = hairOfferSchema({ title: 'Quinoa 911', description: '<strong>Repara</strong>', price: 'Desde $120.000' });
    const sinPrecio = hairOfferSchema({ title: 'Cortina Invisible', description: 'Texto', price: 'Según valoración' });

    assert.equal(fijo.price, '12000');
    assert.equal(fijo.priceCurrency, 'COP');
    assert.equal(desde.itemOffered.description, 'Repara');
    assert.equal('price' in sinPrecio, false);
    assert.equal('priceCurrency' in sinPrecio, false);
    assert.equal('priceSpecification' in sinPrecio, false);
});

test('un precio «Desde» va como mínimo, no como precio exacto', () => {
    const desde = hairOfferSchema({ title: 'Balayage', description: 'Texto', price: 'Desde $450.000' });

    assert.equal('price' in desde, false);
    assert.deepEqual(desde.priceSpecification, { '@type': 'PriceSpecification', minPrice: '450000', priceCurrency: 'COP' });
});

test('un precio por unidad lleva la unidad, no se anuncia como el del servicio', () => {
    const punto = hairOfferSchema({ title: 'Extensiones Punto a Punto', description: 'Texto', price: 'Desde $18.000 por punto' });
    const par = hairOfferSchema({ title: 'Extensiones de Adhesivo', description: 'Texto', price: 'Desde $160.000 el par' });

    assert.equal('price' in punto, false);
    assert.deepEqual(punto.priceSpecification, {
        '@type': 'UnitPriceSpecification',
        minPrice: '18000',
        priceCurrency: 'COP',
        referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitText: 'punto' }
    });
    assert.equal(par.priceSpecification.minPrice, '160000');
    assert.equal(par.priceSpecification.referenceQuantity.unitText, 'par');
});

test('las tarjetas de extensiones escriben la unidad que lee el schema', () => {
    const extensiones = hairOffersFor('extensiones-cabello').filter(s => /\d/.test(s.price ?? ''));

    assert.deepEqual(
        extensiones.map(s => [s.title, hairOfferSchema(s).priceSpecification?.referenceQuantity?.unitText]),
        [['Extensiones Punto a Punto', 'punto'], ['Extensiones de Adhesivo', 'par'], ['Mantenimiento de Extensiones', 'punto']]
    );
});

test('las páginas sin carta ofrecen lo mismo que sus tarjetas', () => {
    assert.deepEqual(hairOffersFor('cortes-de-pelo'), hairServicesFor('cortes-de-pelo'));
});

test('el buscador lleva los tratamientos de la carta a su página', () => {
    assert.equal(hairSubpageForCategory('tratamientos-intensivos'), PAGINA);

    const entrada = searchIndex.find(item => item.title === 'Quinoa 911');
    assert.equal(entrada.link, `servicios/peluqueria/${PAGINA}`);
    assert.equal(entrada.meta, '$120.000');
});
