/** @type {import('../core/types.d.ts').TraitDefinition} */
export const nodeNativeTestTrait = {
  id: 'node-native-test',
  dependencies: {
    dev: []
  },
  scripts: {
    test: 'node scripts/run-node-tests.mjs'
  },
  files: [
    {
      path: 'scripts/run-node-tests.mjs',
      content: `import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import path from 'node:path';

const files = readdirSync('tests')
  .filter((name) => name.endsWith('.test.ts'))
  .map((name) => path.join('tests', name));

if (files.length === 0) throw new Error('Nenhum arquivo .test.ts encontrado em tests/.');

const args = ['--import', 'tsx', '--test', ...process.argv.slice(2), ...files];
const result = spawnSync(process.execPath, args, {
  env: { ...process.env, NODE_ENV: 'test' },
  stdio: 'inherit'
});
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
`
    }
  ]
};

/** @type {import('../core/types.d.ts').TraitDefinition} */
export const vitestTrait = {
  id: 'vitest',
  dependencies: {
    dev: ['vitest']
  },
  scripts: {
    test: 'node scripts/run-vitest.mjs run'
  },
  files: [
    {
      path: 'scripts/run-vitest.mjs',
      content: `process.env.NODE_ENV = 'test';
await import('vitest/vitest.mjs');
`
    },
    {
      path: 'vitest.config.ts',
      content: `import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    include: ['tests/**/*.test.ts']
  }
});
`
    }
  ]
};
