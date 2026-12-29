const { execFileSync } = require('node:child_process');
const { resolve } = require('node:path');

// Use a real drive letter on Windows and keep stdin attached to the test PTY.
const config = resolve('dry run.npmrc');
execFileSync('vp', ['remove', 'testnpm2', '--', `--userconfig=${config}`, '--no-audit'], {
  stdio: 'inherit',
});
