import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const CLI_PATH = fileURLToPath(new URL('../../../bin/cli.js', import.meta.url));

const isWindows = process.platform === 'win32';

function startCommand(command, args, cwd, { detached = false } = {}) {
  const { NODE_TEST_CONTEXT, ...env } = process.env;
  let executable = command === 'node' ? process.execPath : command;
  let spawnArgs = args;
  if (command === 'npm' && path.basename(env.npm_execpath ?? '') === 'npm-cli.js') {
    executable = process.execPath;
    spawnArgs = [env.npm_execpath, ...args];
  } else if (command === 'npm' && isWindows) {
    // Fallback para node --test direto. Os argumentos do npm são fixos nas evals.
    executable = process.env.ComSpec || 'cmd.exe';
    spawnArgs = ['/d', '/c', 'npm.cmd', ...args];
  }

  const proc = spawn(executable, spawnArgs, { cwd, detached, env, windowsHide: true });
  let stdout = '';
  let stderr = '';
  proc.stdout.setEncoding('utf8').on('data', (data) => { stdout += data; });
  proc.stderr.setEncoding('utf8').on('data', (data) => { stderr += data; });
  const closed = new Promise((resolve) => {
    proc.once('error', (error) => { stderr += error.message; });
    proc.once('close', (code, signal) => resolve({ code, signal }));
  });
  return { proc, closed, getStdout: () => stdout, getOutput: () => stderr + '\n' + stdout };
}

export async function runCommand(command, args, cwd) {
  const child = startCommand(command, args, cwd);
  const { code, signal } = await child.closed;
  if (code !== 0) {
    throw new Error('Comando ' + [command, ...args].join(' ') + ' falhou (' + (signal ?? code) + ').\n' + child.getOutput());
  }
  return child.getStdout();
}

export function startDev(cwd) {
  return startCommand('npm', ['run', 'dev'], cwd, { detached: !isWindows });
}

export async function stopDev(dev) {
  if (!dev?.proc.pid || dev.proc.exitCode !== null || dev.proc.signalCode !== null) {
    return;
  }
  const pid = dev.proc.pid;
  if (isWindows) {
    await runCommand('taskkill.exe', ['/pid', String(pid), '/t', '/f']);
    await dev.closed;
    return;
  }

  let forced = false;
  const forceKill = setTimeout(() => {
    forced = true;
    signalGroup(pid, 'SIGKILL');
  }, 10000);
  try {
    signalGroup(pid, 'SIGTERM');
    await dev.closed;
    if (forced) throw new Error('npm run dev precisou de SIGKILL para encerrar.');
  } finally {
    clearTimeout(forceKill);
  }
}

function signalGroup(pid, signal) {
  try {
    process.kill(-pid, signal);
  } catch (error) {
    if (error.code !== 'ESRCH') throw error;
  }
}

export async function waitForHealth(url, timeoutMs, dev) {
  const start = Date.now();
  let lastError;
  while (Date.now() - start < timeoutMs && dev.proc.pid &&
         dev.proc.exitCode === null && dev.proc.signalCode === null) {
    try {
      return await fetch(url, { signal: AbortSignal.timeout(1000) });
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
  throw new Error('Servidor indisponível em ' + url + ' (' + (lastError ?? 'sem resposta') + ').\n' + dev.getOutput());
}
