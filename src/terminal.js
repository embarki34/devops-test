// Tiny dependency-free terminal helpers: one colorful style everywhere.
// ANSI colors work in PowerShell, bash and GitHub Actions; set NO_COLOR=1 to disable.

const WIDTH = 58;
const COLOR = !process.env.NO_COLOR;

const CODE = {
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  bold: '\x1b[1m',
  reset: '\x1b[0m',
};

// Named styles: red + bold for alerts, green + bold for passes.
const STYLE = {
  alert: [CODE.red, CODE.bold],
  ok: [CODE.green, CODE.bold],
  warn: [CODE.yellow, CODE.bold],
  info: [CODE.cyan, CODE.bold],
};

function style(text, kind) {
  const codes = STYLE[kind];
  if (!COLOR || !codes) return text;
  return codes.join('') + text + CODE.reset;
}

function bottom(kind) {
  console.log(style('+' + '-'.repeat(WIDTH) + '+', kind));
}

function top(title, kind) {
  const label = title ? ` ${title} ` : '';
  const text = '+' + label + '-'.repeat(Math.max(0, WIDTH - label.length)) + '+';
  console.log(style(text, kind));
}

// Pad BEFORE adding color codes, otherwise the box edges will not line up.
function line(text = '', kind) {
  console.log(style('| ' + text.padEnd(WIDTH - 2) + ' |', kind));
}

// Print the project banner once at startup / before tests.
function banner() {
  // Big block letters spelling DEVOPS.
  const glyphs = [
    [' ####  ', '##   ##', '##   ##', '##   ##', ' ####  '],
    ['###### ', '##     ', '#####  ', '##     ', '###### '],
    ['##   ##', '##   ##', '##   ##', ' ## ## ', '  ###  '],
    [' ####  ', '##   ##', '##   ##', '##   ##', ' ####  '],
    ['#####  ', '##   ##', '#####  ', '##     ', '##     '],
    [' ##### ', '##     ', ' ##### ', '     ##', '#####  '],
  ];
  const art = Array.from({ length: 5 }, (_, row) =>
    glyphs.map((letter) => letter[row]).join(' ')
  );
  bottom('info');
  line('', 'info');
  art.forEach((row) => line('  ' + row, 'info'));
  line('', 'info');
  line('  studenthub-mini :: tiny Express API demo', 'info');
  line('', 'info');
  bottom('info');
}

// Section header, e.g. "Tests" or "Docker build".
function section(title, kind = 'info') {
  console.log();
  top(title, kind);
}

// Clean, readable panel: red "emergency" for failures, green for success.
function box(title, message, kind = 'info') {
  console.log();
  top(title, kind);
  if (kind === 'alert') line('  /!\\  /!\\  /!\\  FAILURE  /!\\  /!\\  /!\\', kind);
  if (kind === 'ok') line('  [PASS] GREEN LIGHT - ALL CLEAR', kind);
  String(message).split('\n').forEach((row) => line('  ' + row, kind));
  bottom(kind);
}

module.exports = { banner, section, box, line };
