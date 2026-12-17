import { test } from 'node:test';
import assert from 'node:assert/strict';
import { env } from '../src/config/env.js';

test('environment config exposes expected fields', () => {
  assert.equal(typeof env.port, 'number');
  assert.equal(typeof env.frontendOrigin, 'string');
  assert.equal(typeof env.mongodbUri, 'string');
  assert.equal(typeof env.postmanApiKey, 'string');
});

test('Postman API key is loaded from environments/postman.env', () => {
  assert.ok(
    env.postmanApiKey.startsWith('PMAK-'),
    `expected POSTMAN_API_KEY to start with "PMAK-", got: ${env.postmanApiKey || '(empty)'}`,
  );
});