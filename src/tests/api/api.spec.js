const { test, expect } = require('@playwright/test');
const { log } = require('../../utils/logger');

test.describe('API tests', () => {
  test('GET /posts/1 - happy path', async ({ request }) => {
    log('API test: GET /posts/1');
    const res = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty('id');
    expect(body.id).toBe(1);
    log('API test passed: GET /posts/1');
  });

  test('GET /posts/invalid - negative case', async ({ request }) => {
    log('API test: GET /posts/invalid');
    const res = await request.get('https://jsonplaceholder.typicode.com/posts/invalid');
    expect(res.status()).toBe(404);
    log('API negative test passed: received 404');
  });
});
