import test from 'node:test';
import assert from 'node:assert/strict';

const validEnvironment = () => ({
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

Object.assign(process.env, validEnvironment());
const { parseEnvironment } = await import('../src/config/env.js');

test('parses and normalizes a valid CRM environment', () => {
  const config = parseEnvironment(validEnvironment());
  assert.equal(config.server.apiPrefix, '/api/v1');
  assert.deepEqual(config.cors.allowedOrigins, ['http://localhost:5175', 'http://localhost:5176']);
  assert.equal(config.database.name, 'metlifedm_crm_test');
});

test('rejects shared JWT secrets', () => {
  const environment = validEnvironment();
  environment.JWT_REFRESH_SECRET = environment.JWT_ACCESS_SECRET;
  assert.throws(() => parseEnvironment(environment), /must be different/);
});

test('requires secure cookies in production', () => {
  const environment = { ...validEnvironment(), NODE_ENV: 'production', COOKIE_SECURE: 'false' };
  assert.throws(() => parseEnvironment(environment), /COOKIE_SECURE must be true/);
});
