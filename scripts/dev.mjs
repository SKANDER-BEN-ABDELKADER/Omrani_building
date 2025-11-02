import { spawn } from 'node:child_process';

function run(command, args, options = {}) {
  const child = spawn(command, args, { stdio: 'inherit', shell: true, ...options });
  return child;
}

const api = run('npm', ['run', 'start:dev', '--workspace', 'api']);
const renderer = run('npm', ['run', 'dev', '--workspace', '@omrani/renderer']);

// wait a bit for renderer then start electron
setTimeout(() => {
  const electron = run('npm', ['run', 'dev', '--workspace', '@omrani/electron'], {
    env: { ...process.env, RENDERER_URL: 'http://localhost:5173' }
  });

  const shutdown = () => {
    api.kill();
    renderer.kill();
    electron.kill();
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}, 3000);
