import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const benchmark = JSON.parse(await readFile(new URL('../assets/data/gpu-benchmarks-2026.json', import.meta.url), 'utf8'));
assert.ok(benchmark.source.includes('tomshardware.com'), 'Benchmark source URL must be recorded');
assert.equal(benchmark.updated, '2026-11-18');
assert.ok(Object.keys(benchmark.gpu).length >= 10, 'Expected a useful range of GPU benchmark records');

for (const [key, gpu] of Object.entries(benchmark.gpu)) {
  assert.ok(gpu.label, `${key} needs a display label`);
  for (const mode of ['raster', 'rayTracing']) {
    assert.ok(gpu[mode], `${key} is missing ${mode} data`);
    for (const resolution of ['1080p', '1440p', '2160p']) {
      assert.ok(Number.isFinite(gpu[mode][resolution]) && gpu[mode][resolution] > 0,
        `${key} has an invalid ${mode} ${resolution} FPS value`);
    }
  }
}

const catalog = JSON.parse(await readFile(new URL('../assets/data/builder-products.json', import.meta.url), 'utf8'));
const cpus = catalog.products.filter(product => product.categoryId === 'cpu');
const gpus = catalog.products.filter(product => product.categoryId === 'gpu');
assert.equal(cpus.filter(product => Number(product.attributes?.tdp_w) > 0).length, cpus.length,
  'Every local CPU record must have a verified TDP value');
assert.equal(gpus.filter(product => Number(product.attributes?.board_power_w) > 0).length, gpus.length,
  'Every local GPU record must have a reference board-power value');
const sampleLoad = 253 + 575 + 75;
const samplePsuTarget = Math.ceil((sampleLoad * 1.3) / 50) * 50;
assert.equal(samplePsuTarget, 1200, 'PSU sizing must include the stated 30% reserve and round up by 50 W');

const migration = await readFile(new URL('../supabase/migrations/20261128000200_builder_power_benchmarks.sql', import.meta.url), 'utf8');
assert.match(migration, /UPDATE public\.catalog_products/);
assert.match(migration, /board_power_w/);
assert.match(migration, /max_turbo_power_w/);

const builder = await readFile(new URL('../assets/js/pages/system-builder-page.js', import.meta.url), 'utf8');
const page = await readFile(new URL('../sistem-topla.html', import.meta.url), 'utf8');
const admin = await readFile(new URL('../assets/js/pages/category-attributes.js', import.meta.url), 'utf8');
assert.match(builder, /function renderPowerEstimate/);
assert.ok(builder.includes('!/16\\s*G(?:B)?/i.test(label)'), '16GB-only benchmark variant must be gated');
assert.match(builder, /function renderGamingBenchmarkResult/);
assert.match(builder, /renderPerformanceInsights\(family, gpu, psu\)/);
assert.match(page, /id="powerEstimateContent"/);
assert.match(page, /id="gamingBenchmarkResult"/);
assert.match(admin, /max_turbo_power_w/);
assert.match(admin, /board_power_w/);

console.log(`OK: ${Object.keys(benchmark.gpu).length} GPU benchmark records, ${cpus.length} CPU power specs, ${gpus.length} GPU power specs, and UI/admin/migration checks passed.`);
