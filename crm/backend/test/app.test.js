import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';

Object.assign(process.env, {
  NODE_ENV: 'test',
  PORT: '5100',
  API_PREFIX: '/api',
  API_VERSION: 'v1',
  MONGO_URI: 'mongodb://127.0.0.1:27017',
  MONGO_DB_NAME: 'metlifedm_crm_test',
  CRM_FRONTEND_URL: 'http://localhost:5175',
  CRM_ADMIN_URL: 'http://localhost:5176',
  CORS_ORIGINS: 'http://localhost:5175,http://localhost:5176',
  JWT_ACCESS_SECRET: 'access-secret-that-is-longer-than-thirty-two-characters',
  JWT_REFRESH_SECRET: 'refresh-secret-that-is-different-and-long-enough',
  COOKIE_SECRET: 'cookie-secret-that-is-longer-than-thirty-two-characters',
});

const { default: createApp } = await import('../src/app.js');
const app = createApp();

test('serves CRM API identity with a request ID', async () => {
  const response = await request(app).get('/');
  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.data.api, '/api/v1');
  assert.ok(response.headers['x-request-id']);
});

test('reports degraded health while MongoDB is disconnected', async () => {
  const response = await request(app).get('/api/v1/health');
  assert.equal(response.status, 503);
  assert.equal(response.body.data.database.status, 'disconnected');
});

test('rejects an origin outside the CRM allowlist', async () => {
  const response = await request(app).get('/').set('Origin', 'https://attacker.example');
  assert.equal(response.status, 403);
  assert.equal(response.body.message, 'Origin is not allowed by CRM CORS policy');
});
