import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

test('Planeja a publicação e só aceita uma versão inédita com 404 do npm', async (t) => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'fastify-npm-plan-'));
  t.after(() => fs.rm(directory, { recursive: true, force: true }));

  await fs.mkdir(path.join(directory, 'scripts'));
  await fs.copyFile(
    new URL('../scripts/plan-npm-publish.js', import.meta.url),
    path.join(directory, 'scripts/plan-npm-publish.js')
  );
  await fs.writeFile(path.join(directory, 'registry.mjs'), `
import assert from 'node:assert/strict';
globalThis.fetch = async (url) => {
  assert.equal(url, 'https://registry.npmjs.org/fastify-boilerplate/' + process.env.EXPECTED_VERSION);
  return Response.json(
    { name: 'fastify-boilerplate', version: process.env.EXPECTED_VERSION },
    { status: Number(process.env.FIXTURE_STATUS) }
  );
};
`);

  const cases = [
    { version: '2.2.0', registryStatus: 404, tag: 'latest' },
    { version: '2.2.0-rc.1', registryStatus: 404, tag: 'next' },
    { version: '2.2.0+build.1', registryStatus: 404, tag: 'latest' },
    { version: '2.1.1', registryStatus: 200, tag: '' },
    { version: '2.2.0', registryStatus: 503, error: /HTTP 503/ },
    { version: '2.2.0-rc.01', registryStatus: 404, error: /SemVer inválida/ }
  ];

  for (const [index, { version, registryStatus, tag, error }] of cases.entries()) {
    await t.test(version + ' com HTTP ' + registryStatus, async () => {
      const output = path.join(directory, 'output-' + index);
      await fs.writeFile(path.join(directory, 'package.json'), JSON.stringify({
        name: 'fastify-boilerplate',
        type: 'module',
        version
      }));

      const registry = pathToFileURL(path.join(directory, 'registry.mjs')).href;
      const result = spawnSync(process.execPath, ['--import', registry, 'scripts/plan-npm-publish.js'], {
        cwd: directory,
        encoding: 'utf8',
        env: { ...process.env, EXPECTED_VERSION: version.split('+', 1)[0], FIXTURE_STATUS: String(registryStatus), GITHUB_OUTPUT: output }
      });

      if (error) {
        assert.equal(result.status, 1);
        assert.match(result.stderr, error);
        await assert.rejects(fs.access(output), { code: 'ENOENT' });
      } else {
        assert.equal(result.status, 0, result.stderr);
        assert.equal(await fs.readFile(output, 'utf8'), 'tag=' + tag + '\n');
      }
    });
  }
});
