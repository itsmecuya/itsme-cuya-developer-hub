import test from 'node:test';
import assert from 'node:assert/strict';
import { buildDocsPath, buildProductPath, normalizePathname, parseRoute } from './routes';

test('parseRoute resolves all primary routes cleanly', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home' });
  assert.deepEqual(parseRoute('/command-center'), { page: 'command-center' });
  assert.deepEqual(parseRoute('/console'), { page: 'command-center' });
  assert.deepEqual(parseRoute('/analytics'), { page: 'analytics' });
  assert.deepEqual(parseRoute('/integrations'), { page: 'integrations' });
  assert.deepEqual(parseRoute('/onboarding'), { page: 'onboarding' });
  assert.deepEqual(parseRoute('/security'), { page: 'security' });
  assert.deepEqual(parseRoute('/support'), { page: 'support' });
  assert.deepEqual(parseRoute('/products'), { page: 'products' });
  assert.deepEqual(parseRoute('/products/cuyara-core'), {
    page: 'product-detail',
    slug: 'cuyara-core',
  });
  assert.deepEqual(parseRoute('/downloads'), { page: 'downloads' });
  assert.deepEqual(parseRoute('/downloads/cuyax'), {
    page: 'downloads',
    requestedSlug: 'cuyax',
  });
  assert.deepEqual(parseRoute('/changelog'), { page: 'changelog' });
  assert.deepEqual(parseRoute('/docs'), { page: 'docs' });
  assert.deepEqual(parseRoute('/docs/cuyara-lite'), {
    page: 'docs',
    productId: 'cuyara-lite',
  });
  assert.deepEqual(parseRoute('/updates'), { page: 'updates' });
  assert.deepEqual(parseRoute('/about'), { page: 'about' });
});

test('normalizePathname strips trailing slash and query strings', () => {
  assert.equal(normalizePathname('/products/?filter=released'), '/products');
  assert.equal(normalizePathname('/about/'), '/about');
  assert.equal(normalizePathname('/'), '/');
});

test('parseRoute returns not-found for unknown paths', () => {
  assert.deepEqual(parseRoute('/unknown/route'), {
    page: 'not-found',
    path: '/unknown/route',
  });
  assert.deepEqual(parseRoute('/products/a/b'), {
    page: 'not-found',
    path: '/products/a/b',
  });
});

test('path builders generate expected URLs', () => {
  assert.equal(buildProductPath('cuyara-core'), '/products/cuyara-core');
  assert.equal(buildDocsPath(), '/docs');
  assert.equal(buildDocsPath('cuyax'), '/docs/cuyax');
});
