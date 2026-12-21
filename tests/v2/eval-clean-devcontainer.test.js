import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { CLI_PATH, runCommand } from './helpers/commands.js';

// A versão exata mantém a eval reproduzível e ainda suporta Node 20 no CI.
const devContainerCli = ['exec', '--yes', '--package=@devcontainers/cli@0.91.0', '--', 'devcontainer'];
const healthSmoke = `import assert from 'node:assert/strict';
import { buildApp } from './dist/infrastructure/web/fastify/app.js';

const app = await buildApp();
try {
  const address = await app.listen({ host: '127.0.0.1', port: 0 });
  const response = await fetch(address + '/health', { signal: AbortSignal.timeout(5000) });
  assert.equal(response.status, 200);
  assert.equal((await response.json()).status, 'ok');
} finally {
  await app.close();
}
`;

async function verifyApp(run) {
  await run('npm', 'run', 'lint');
  await run('npm', 'run', 'build');
  const output = await run('npm', 'test');
  assert.match(output, /GET \/health returns 200/);
  await run('node', 'health-smoke.mjs');
}

test('V2 E2E Eval - Clean com Dev Container opcional no host e no container', async () => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'fastify-devcontainer-'));
  const projectName = 'clean devcontainer app';
  const projectPath = path.join(directory, projectName);
  const label = 'fastify-boilerplate.eval=' + randomUUID();
  const marker = path.join(projectPath, 'node_modules', 'host-only.txt');
  const inHost = (command, ...args) => runCommand(command, args, projectPath);
  const devContainer = (action, ...args) => inHost('npm', ...devContainerCli, action, '--workspace-folder', '.', '--id-label', label, ...args);
  const inDevContainer = (...args) => devContainer('exec', '--', ...args);

  try {
    await runCommand('node', [CLI_PATH, '--profile', 'clean', '--devcontainer', '--projectName', projectName], directory);
    const config = JSON.parse(await fs.readFile(path.join(projectPath, '.devcontainer/devcontainer.json'), 'utf8'));
    assert.deepEqual(config.forwardPorts, [3000]);
    assert.equal(config.remoteUser, 'node');
    const readme = await fs.readFile(path.join(projectPath, 'README.md'), 'utf8');
    assert.match(readme, /Dev Containers: Reopen in Container/);
    await fs.writeFile(path.join(projectPath, 'health-smoke.mjs'), healthSmoke);

    console.log('[E2E-Clean-DevContainer] Validando o app gerado no host...');
    await inHost('npm', 'install');
    await fs.writeFile(marker, 'host');
    await verifyApp(inHost);

    console.log('[E2E-Clean-DevContainer] Criando ambiente pelo Dev Container CLI...');
    await devContainer('up');
    assert.equal((await inDevContainer('id', '-un')).trim(), 'node');
    const nodeVersion = await inDevContainer('node', '--version');
    assert.match(nodeVersion.trim(), /^v22\./);
    await inDevContainer('test', '-d', 'node_modules/fastify');
    await inDevContainer('test', '!', '-e', 'node_modules/host-only.txt');
    await verifyApp(inDevContainer);
    assert.equal(await fs.readFile(marker, 'utf8'), 'host');
  } finally {
    try {
      const output = await runCommand('docker', ['ps', '-aq', '--filter', 'label=' + label], directory);
      const containers = output.trim().split(/\s+/).filter(Boolean);
      if (containers.length) await runCommand('docker', ['rm', '-f', '-v', ...containers], directory);
    } finally {
      await fs.rm(directory, { recursive: true, force: true, maxRetries: 3 });
    }
  }
});

test('V2 E2E Eval - Dev Container é rejeitado fora do perfil Clean', async (t) => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'fastify-invalid-devcontainer-'));
  t.after(() => fs.rm(directory, { recursive: true, force: true }));

  await assert.rejects(
    runCommand('node', [CLI_PATH, '--profile', 'modular', '--devcontainer', '--projectName', 'rejeitado'], directory),
    /--devcontainer está disponível somente para o profile clean/
  );
  await assert.rejects(fs.stat(path.join(directory, 'rejeitado')), { code: 'ENOENT' });
});
