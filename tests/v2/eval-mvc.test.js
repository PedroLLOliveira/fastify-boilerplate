import test from 'node:test';
import assert from 'node:assert';
import fs from 'fs/promises';
import path from 'path';
import os from 'os';
import { CLI_PATH, runCommand } from './helpers/commands.js';

test('V2 E2E Eval - Profile MVC', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'fastify-v2-eval-mvc-'));
  const projectName = 'mvc-e2e-app';
  const projectPath = path.join(tmpDir, projectName);

  try {
    console.log('[E2E-MVC] Generating project in', tmpDir);
    await runCommand('node', [CLI_PATH, '--profile', 'mvc', '--projectName', projectName], tmpDir);

    const pkgContent = await fs.readFile(path.join(projectPath, 'package.json'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    assert.ok(pkg.scripts.dev, 'Should have dev script');
    assert.ok(pkg.scripts.build, 'Should have build script');
    assert.ok(pkg.scripts.start, 'Should have start script');
    assert.ok(pkg.scripts.lint, 'Should have lint script');
    assert.ok(pkg.scripts.test, 'Should have test script');

    const controllerStats = await fs.stat(path.join(projectPath, 'src/controllers/health.controller.ts'));
    assert.ok(controllerStats.isFile(), 'health.controller.ts should exist');

    console.log('[E2E-MVC] Installing dependencies...');
    await runCommand('npm', ['install'], projectPath);

    console.log('[E2E-MVC] Running lint...');
    await runCommand('npm', ['run', 'lint'], projectPath);

    console.log('[E2E-MVC] Running build...');
    await runCommand('npm', ['run', 'build'], projectPath);

    console.log('[E2E-MVC] Running native tests...');
    const testOutput = await runCommand('npm', ['test'], projectPath);
    assert.ok(testOutput.includes('GET /health returns 200'), 'Test output should indicate success on /health');

    console.log('[E2E-MVC] Eval finished perfectly!');
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
});
