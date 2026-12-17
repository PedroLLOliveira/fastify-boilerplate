import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import path from 'node:path';

const [directory, ...options] = process.argv.slice(2);
const files = readdirSync(directory)
  .filter((name) => name.endsWith('.test.js'))
  .map((name) => path.join(directory, name));

if (files.length === 0) throw new Error('Nenhum teste encontrado em ' + directory);

const result = spawnSync(process.execPath, ['--test', ...options, ...files], { stdio: 'inherit' });
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
