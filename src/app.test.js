const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('./app');

const withServer = async (callback) => {
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const { port } = server.address();
  try {
    await callback(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
};

test('health endpoint reports readiness', async () => {
  await withServer(async (url) => {
    const response = await fetch(`${url}/health`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { status: 'ok' });
  });
});

test('grade creation validates and normalizes input', async () => {
  await withServer(async (url) => {
    const invalid = await fetch(`${url}/grades`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name: '', subject: 'Math', score: 105 })
    });
    assert.equal(invalid.status, 400);

    const valid = await fetch(`${url}/grades`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name: '  Fily  ', subject: 'DevOps', score: '92' })
    });
    const body = await valid.json();
    assert.equal(valid.status, 200);
    assert.equal(body.name, 'Fily');
    assert.equal(body.subject, 'DevOps');
    assert.equal(body.score, 92);
    assert.ok(body.id);
  });
});
