import test from 'node:test';
import assert from 'node:assert';
import fs from 'fs/promises';
import path from 'path';
import os from 'os';
import { CLI_PATH, runCommand, startDev, stopDev, waitForHealth } from './helpers/commands.js';

const PROFILES = [
  { id: 'minimal', needsDocker: false },
  { id: 'modular', needsDocker: false },
  { id: 'mvc', needsDocker: false },
  { id: 'clean', needsDocker: false },
  { id: 'modular-postgres-kysely', needsDocker: true },
  { id: 'modular-postgres-sequelize', needsDocker: true }
];

for (const { id, needsDocker } of PROFILES) {
  test(`V2 First-Command Eval - "npm install && npm run dev" - ${id}`, async () => {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'fastify-v2-first-cmd-'));
    const projectName = 'first-cmd-app';
    const projectPath = path.join(tmpDir, projectName);
    let dev;

    try {
      console.log(`[FIRST-CMD:${id}] Gerando projeto em`, tmpDir);
      await runCommand('node', [CLI_PATH, '--profile', id, '--projectName', projectName], tmpDir);

      // Contrato: README e .env.example coerentes com o que foi gerado —
      // todo script real do package.json precisa estar documentado.
      const pkg = JSON.parse(await fs.readFile(path.join(projectPath, 'package.json'), 'utf8'));
      const readme = await fs.readFile(path.join(projectPath, 'README.md'), 'utf8');
      for (const scriptName of Object.keys(pkg.scripts)) {
        assert.ok(
          readme.includes(`npm run ${scriptName}`),
          `README.md deveria documentar "npm run ${scriptName}" (existe em package.json)`
        );
      }

      console.log(`[FIRST-CMD:${id}] npm install...`);
      await runCommand('npm', ['install'], projectPath);

      console.log(`[FIRST-CMD:${id}] npm run dev...`);
      dev = startDev(projectPath);

      const healthRes = await waitForHealth('http://localhost:3000/health', 60000, dev);
      assert.strictEqual(healthRes.status, 200, '/health deveria responder 200');
      const healthBody = await healthRes.json();
      assert.strictEqual(healthBody.status, 'ok');

      if (needsDocker) {
        const readyRes = await fetch('http://localhost:3000/ready');
        assert.strictEqual(readyRes.status, 200, '/ready deveria responder 200 (banco migrado pelo predev)');

        const usersRes = await fetch('http://localhost:3000/users');
        assert.strictEqual(usersRes.status, 200);
        const usersBody = await usersRes.json();
        assert.ok(usersBody.data.length >= 1, 'o seed do predev deveria garantir pelo menos um usuário no primeiro GET');

        // Contrato: GET /health não depende de serviço externo (achado 11).
        // Derruba o Postgres com o app já de pé e confirma que /health
        // continua 200 (só /ready, que existe pra isso, deve degradar).
        console.log(`[FIRST-CMD:${id}] Derrubando Postgres pra confirmar independência do /health...`);
        await runCommand('docker', ['compose', 'stop', 'postgres'], projectPath);
        await new Promise((r) => setTimeout(r, 1000));

        const healthAfterDbDown = await fetch('http://localhost:3000/health');
        assert.strictEqual(healthAfterDbDown.status, 200, '/health deveria continuar 200 com o Postgres fora do ar');

        const readyAfterDbDown = await fetch('http://localhost:3000/ready');
        assert.strictEqual(readyAfterDbDown.status, 503, '/ready deveria refletir o banco fora do ar');
      }

      // No Unix, stopDev também valida o shutdown via SIGTERM.
      console.log(`[FIRST-CMD:${id}] Encerrando o servidor de desenvolvimento...`);
      await stopDev(dev);
      dev = undefined; // já finalizado, não repetir no finally

      console.log(`[FIRST-CMD:${id}] "npm install && npm run dev" honrou a promessa.`);
    } finally {
      try {
        await stopDev(dev);
      } finally {
        if (needsDocker) {
          await runCommand('docker', ['compose', 'down', '-v'], projectPath).catch(() => {});
        }
        await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
      }
    }
  });
}
