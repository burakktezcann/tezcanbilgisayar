import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const root = path.resolve(import.meta.dirname, '..');
const builderSource = fs.readFileSync(path.join(root, 'assets/js/pages/system-builder-page.js'), 'utf8');
const adapterEnd = builderSource.indexOf("const storageKey = 'tezcan-system-builder-cpu-v1';");
assert.notEqual(adapterEnd, -1, 'Catalog adapter boundary exists');
const localCatalog = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/builder-products.json'), 'utf8'));
const context = vm.createContext({ console, Intl, URL });
vm.runInContext(`${builderSource.slice(0, adapterEnd)}\nmapCatalogToBuilder(globalThis.__products);`, context);
context.__products = localCatalog.products;
// Run mapping with the catalog in the isolated context.
vm.runInContext('mapCatalogToBuilder(__products);', context);
const counts = vm.runInContext(`({
  cpu: Object.values(processorFamilies).flat().reduce((n, family) => n + family.models.length, 0),
  motherboards: Object.values(motherboardsBySocket).flat().length,
  ram: Object.values(ramKitsByType).flat().length,
  gpu: Object.values(graphicsCards).flat().length,
  storage: Object.values(storageProducts).flat().length,
  cases: pcCases.length,
  coolers: cpuCoolers.length,
  psu: powerSupplies.length,
  images: builderCatalogProducts.filter(product => catalogProductImage(product)).length
})`, context);
assert.deepEqual({ ...counts }, { cpu: 65, motherboards: 21, ram: 11, gpu: 24, storage: 15, cases: 9, coolers: 8, psu: 11, images: 41 });

const extraProducts = [
  { id: 'test-cpu', categoryId: 'cpu', status: 'active', brand: 'Intel', name: 'Intel Core i5-14500 Test', model: 'i5-14500 Test', attributes: { family: 'Core i5', socket: 'LGA 1700' } },
  { id: 'test-board', categoryId: 'motherboard', status: 'active', name: 'Test B760 DDR5', attributes: { socket: 'LGA 1700', memory_type: 'DDR5', form_factor: 'ATX', chipset: 'Intel B760' } }
];
context.__products = [...localCatalog.products, ...extraProducts];
vm.runInContext('mapCatalogToBuilder(__products);', context);
const dynamicChecks = vm.runInContext(`({
  cpu: Object.values(processorFamilies).flat().some(family => family.socket === 'LGA1700' && family.models.includes('i5-14500 Test')),
  motherboard: Boolean(motherboardsBySocket.LGA1700?.some(board => board.name === 'Test B760 DDR5'))
})`, context);
assert.equal(dynamicChecks.cpu, true, 'New CPU appears from catalog family/socket attributes');
assert.equal(dynamicChecks.motherboard, true, 'LGA socket values are normalized consistently');

for (const product of localCatalog.products.filter(item => item.image?.startsWith('assets/'))) {
  assert.ok(fs.existsSync(path.join(root, product.image)), `Image exists: ${product.image}`);
}
console.log('Builder catalog tests passed:', counts, dynamicChecks);
