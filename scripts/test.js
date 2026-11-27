// npm test wrapper: tidy banner + a clean summary when Jest fails.
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { banner, box, section } = require('../src/terminal');

const jestBin = path.join(__dirname, '..', 'node_modules', 'jest', 'bin', 'jest.js');

banner();
section('Tests: Jest + Supertest');

// Jest still prints its own details; we add a short, readable verdict at the end.
const result = spawnSync(process.execPath, [jestBin, '--runInBand'], {
  stdio: 'inherit',
});

if (result.status === 0) {
  box('GREEN LIGHT - TESTS PASSED', 'All tests passed. Safe to push.', 'ok');
} else {
  box(
    '!! RED ALERT - TESTS FAILED !!',
    'Fix the failing test above, then run npm test again.\nThe pre-push hook will block the push until it passes.',
    'alert'
  );
}

process.exitCode = result.status === null ? 1 : result.status;
