import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const root = path.resolve(import.meta.dirname, '..');
const source = fs.readFileSync(path.join(root, 'assets/js/pages/system-builder-page.js'), 'utf8');
const marker = "const storageKey = 'tezcan-system-builder-cpu-v1';";
const boundary = source.indexOf(marker);
assert.notEqual(boundary, -1, 'Compatibility engine is declared before page initialization');
const context = vm.createContext({ console, Intl });
vm.runInContext(source.slice(0, boundary), context);
const run = (fixture) => vm.runInContext(`evaluateBuilderCompatibility(${JSON.stringify(fixture)})`, context);
const statuses = (checks) => Object.fromEntries(checks.map(check => [check.title, check.status]));

const family = { socket: 'LGA1700' };
const board = { socket: 'LGA1700', memory: 'DDR5', form: 'ATX', _catalogProduct: { attributes: { memory_slots: 4, m2_slots: 2 } } };
const ram = { memory: 'DDR5', _catalogProduct: { attributes: { memory_type: 'DDR5', module_count: 2 } } };
const gpu = { name: 'Test GPU', psuMin: 750, _catalogProduct: { attributes: { length_mm: 320, power_connector: '12V-2x6' } } };
const storage = { spec: 'NVMe M.2 PCIe 4.0', _catalogProduct: { attributes: { interface: 'M.2 NVMe' } } };
const pcCase = { supports: ['ATX'], gpu: 340, cooler: 165, psu: 180, radiators: [240, 360] };
const cooler = { name: 'Test cooler', sockets: ['LGA1700'], height: 160, radiator: 0 };
const psu = { watts: 850, length: 160, _catalogProduct: { attributes: { pcie_power_connectors: '12V-2x6' } } };

let result = statuses(run({ family, board, ram, gpu, storage, pcCase, cooler, psu }));
assert.equal(result['İşlemci ve anakart soketi'], 'compatible');
assert.equal(result['Anakart ve RAM nesli'], 'compatible');
assert.equal(result['RAM modül yuvası'], 'compatible');
assert.equal(result['Azami RAM kapasitesi'], 'unknown', 'Missing maximum RAM capacity is not guessed');
assert.equal(result['RAM çalışma hızı'], 'unknown', 'Missing memory speed ceiling is not guessed');
assert.equal(result['Ekran kartı ve kasa uzunluğu'], 'compatible');
assert.equal(result['Depolama bağlantısı'], 'compatible');
assert.equal(result['Ekran kartı güç konektörü'], 'compatible');

result = statuses(run({ family: { socket: 'AM5' }, board, ram, gpu, storage, pcCase, cooler, psu }));
assert.equal(result['İşlemci ve anakart soketi'], 'incompatible', 'Socket conflict is definitive');

result = statuses(run({ family, board: { ...board, memory: 'DDR4' }, ram, gpu, storage, pcCase, cooler, psu }));
assert.equal(result['Anakart ve RAM nesli'], 'incompatible', 'DDR generation conflict is definitive');

result = statuses(run({ family, board, ram, gpu: { ...gpu, _catalogProduct: { attributes: {} } }, storage, pcCase: { ...pcCase, gpu: 300 }, cooler, psu }));
assert.equal(result['Ekran kartı ve kasa uzunluğu'], 'unknown', 'Missing GPU length must not be guessed or blocked');

result = statuses(run({ family, board, ram, gpu, storage, pcCase: { ...pcCase, gpu: 300 }, cooler, psu }));
assert.equal(result['Ekran kartı ve kasa uzunluğu'], 'incompatible', 'Known physical clearance conflict is definitive');

result = statuses(run({ family, board, ram, gpu, storage, pcCase, cooler, psu: { watts: 650, length: 160 } }));
assert.equal(result['Ekran kartı ve PSU gücü'], 'warning', 'Below manufacturer PSU recommendation is a warning');

result = statuses(run({ family, board: { ...board, _catalogProduct: { attributes: { memory_slots: 2, m2_slots: 0 } } }, ram, gpu, storage, pcCase, cooler, psu }));
assert.equal(result['Depolama bağlantısı'], 'incompatible', 'Zero M.2 slots conflicts with NVMe storage');

result = statuses(run({ family, board: { ...board, _catalogProduct: { attributes: { memory_slots: 4, m2_slots: 2, max_memory_gb: 32, max_memory_speed_mts: 5600 } } }, ram: { memory: 'DDR5', capacity: 64, _catalogProduct: { attributes: { memory_type: 'DDR5', module_count: 2, capacity_gb: 64, speed_mts: 6000 } } }, gpu, storage: { spec: '2.5 inç SATA SSD', _catalogProduct: { attributes: { interface: 'SATA III' } } }, pcCase, cooler, psu }));
assert.equal(result['Azami RAM kapasitesi'], 'incompatible', 'RAM capacity over motherboard maximum is definitive');
assert.equal(result['RAM çalışma hızı'], 'warning', 'RAM speed above listed board value is a warning');
assert.equal(result['Depolama bağlantısı'], 'unknown', 'Missing SATA port count stays unknown');

result = statuses(run({ family, board: { socket: 'LGA1700', memory: 'DDR5', form: '', _catalogProduct: { attributes: {} } }, ram, gpu, storage, pcCase: { supports: [], gpu: 0, cooler: 0, psu: 0, radiators: [] }, cooler: { name: 'Unknown cooler', sockets: [], height: 0 }, psu }));
assert.equal(result['Anakart ve kasa boyutu'], 'unknown', 'Missing case support data must remain unknown');
assert.equal(result['İşlemci ve soğutucu soketi'], 'unknown', 'Missing cooler socket data must remain unknown');
assert.ok(Object.values(result).includes('unknown'));

console.log('Builder compatibility tests passed: socket, DDR, RAM slots, GPU clearance, M.2, PSU warning, connector, and unknown-data handling.');
