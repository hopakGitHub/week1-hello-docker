const request = require('supertest');
const app = require('../src/server');

describe('Week1 SPECs', () => {
  test('SPEC-W1-001: /health -> 200 {"status":"ok"}', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  test('SPEC-W1-002: / -> "Hello, Docker!"', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.text).toBe('Hello, Docker!');
    expect(res.headers['content-type']).toMatch(/text\/plain/);
  });
});
