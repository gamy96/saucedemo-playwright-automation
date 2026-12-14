import { test, expect } from '@playwright/test';

/**
 * SauceDemo is a static front-end with no documented public REST API.
 * These checks therefore cover HTTP-level availability only; see docs/TEST-STRATEGY.md.
 */
test.describe('HTTP availability (no public API exposed)', () => {
  test('API-01 login page is served over HTTPS with status 200', async ({ request, baseURL }) => {
    const response = await request.get('/', { timeout: 30_000 });
    expect(response.status(), `GET ${baseURL}/`).toBe(200);
    expect(response.headers()['content-type']).toContain('text/html');
  });

  test('API-02 unknown paths do not expose server errors', async ({ request }) => {
    const response = await request.get('/this-page-does-not-exist-12345', { timeout: 30_000 });
    expect(response.status(), 'Unknown path should not cause a 5xx error').toBeLessThan(500);
  });
});
