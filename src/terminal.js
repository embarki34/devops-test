// Tiny dependency-free terminal helpers: one banner style everywhere.
// Plain ASCII only, so it works in PowerShell, bash and CI logs alike.

const WIDTH = 58;

function bottom() {
  console.log('+' + '-'.repeat(WIDTH) + '+');
}

function top(title) {
  const label = title ? ` ${title} ` : '';
  console.log('+' + label + '-'.repeat(Math.max(0, WIDTH - label.length)) + '+');
}

function line(text = '') {
  console.log('| ' + text.padEnd(WIDTH - 2) + ' |');
}

// Print the project banner once at startup / before tests.
function banner() {
  const art = [
    ' ____  _   _ __  __ __  __ ',
    '/ ___|| | | |  \\/  |  \\/  |',
    '\\___ \\| | | | |\\/| | |\\/| |',
    ' ___) | |_| | |  | | |  | |',
    '|____/ \\___/|_|  |_|_|  |_|',
  ];
  bottom();
  line();
  art.forEach((row) => line('  ' + row));
  line();
  line('  studenthub-mini :: tiny Express API demo');
  line();
  bottom();
}

// Section header, e.g. "Tests" or "Docker build".
function section(title) {
  console.log();
  top(title);
}

// Clean, readable error/success panel instead of a wall of text.
function box(title, message) {
  console.log();
  top(title);
  String(message).split('\n').forEach((row) => line('  ' + row));
  bottom();
}

module.exports = { banner, section, box, line };
