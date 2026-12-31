const assert = require('assert');
const express = require('express');
const createSubscribersRoutes = require('../src/routes/subscribers');
const createDownloadsRoutes = require('../src/routes/downloads');
const createLeadsRoutes = require('../src/routes/leads');

async function testPrivateListRoute(name, createRoutes, repo) {
  const previousAdminPassword = process.env.ADMIN_PASSWORD;
  process.env.ADMIN_PASSWORD = 'test-admin-password';

  const app = express();
  app.use(express.json());
  app.use(name === 'subscribers' ? '/api/subscribers' : '/api/downloads', createRoutes(repo));

  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const path = name === 'subscribers' ? '/api/subscribers' : '/api/downloads';

  try {
    const unauthorized = await fetch(path ? `${baseUrl}${path}` : baseUrl);
    assert.strictEqual(unauthorized.status, 401, `${name} list should require authentication`);

    const authorized = await fetch(`${baseUrl}${path}`, {
      headers: { Authorization: 'Bearer test-admin-password' },
    });
    assert.strictEqual(authorized.status, 200, `${name} list should allow authenticated access`);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });
    if (previousAdminPassword === undefined) {
      delete process.env.ADMIN_PASSWORD;
    } else {
      process.env.ADMIN_PASSWORD = previousAdminPassword;
    }
  }
}

async function testPublicLeadCapture() {
  const previousAdminPassword = process.env.ADMIN_PASSWORD;
  process.env.ADMIN_PASSWORD = 'test-admin-password';

  const app = express();
  app.use(express.json());
  app.use('/api/leads', createLeadsRoutes({
    findByEmail: async () => null,
    create: async (payload) => ({ id: 'lead-1', ...payload }),
  }));

  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  try {
    const response = await fetch(`${baseUrl}/api/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'visitor@example.com' }),
    });
    assert.strictEqual(response.status, 201, 'lead capture should remain public');
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });
    if (previousAdminPassword === undefined) {
      delete process.env.ADMIN_PASSWORD;
    } else {
      process.env.ADMIN_PASSWORD = previousAdminPassword;
    }
  }
}

async function runTests() {
  const repo = {
    findAll: async () => [{ id: 'test-record' }],
  };

  await testPrivateListRoute('subscribers', createSubscribersRoutes, repo);
  await testPrivateListRoute('downloads', createDownloadsRoutes, repo);
  await testPublicLeadCapture();
  console.log('✓ private lists require authentication and public lead capture remains available');
}

runTests().catch((error) => {
  console.error(error);
  process.exit(1);
});
