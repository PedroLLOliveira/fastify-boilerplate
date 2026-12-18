import { appendFileSync, readFileSync } from 'node:fs';

const { name, version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const semver = /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-(?<prerelease>[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/;
const match = typeof version === 'string' && version.match(semver);
const prerelease = match?.groups?.prerelease;
if (!match || prerelease?.split('.').some((identifier) => /^0\d+$/.test(identifier))) {
  throw new Error('Versão SemVer inválida em package.json.');
}

const registryVersion = version.split('+', 1)[0];
const url = 'https://registry.npmjs.org/' + encodeURIComponent(name) + '/' + encodeURIComponent(registryVersion);
const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(15000) });
let tag = '';

if (response.status === 404) {
  tag = prerelease ? 'next' : 'latest';
  console.log(name + '@' + registryVersion + ' será publicada em ' + tag + '.');
} else if (response.ok) {
  const published = await response.json();
  if (published.name !== name || published.version !== registryVersion) {
    throw new Error('O npm retornou dados inesperados para ' + name + '@' + registryVersion + '.');
  }
  console.log(name + '@' + registryVersion + ' já está publicada. Nenhuma publicação necessária.');
} else {
  throw new Error('Falha ao consultar o npm (HTTP ' + response.status + ').');
}

if (process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, 'tag=' + tag + '\n');
}
