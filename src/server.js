// Only this file starts the HTTP server; tests import src/app.js directly.
const app = require('./app');
const { banner, box, line, section } = require('./terminal');

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  banner();
  section('API ready', 'ok');
  line(`  http://localhost:${PORT}`);
  line('  GET /                       Hello World');
  line('  GET /ui                     live API console');
  line('  GET /health                 { status: ok }');
  line('  GET /students               all students');
  line('  GET /students/:id/average   one average');
  line('  GET /add?a=2&b=3            { result: 5 }');
  console.log();
});

// Friendly panel for common startup errors (e.g. port already in use).
server.on('error', (err) => {
  const detail = err.code === 'EADDRINUSE'
    ? `Port ${PORT} is already in use.\nStop the other server or run with PORT=3001 npm start.`
    : err.message;
  box('!! RED ALERT - STARTUP FAILED !!', detail, 'alert');
  process.exitCode = 1;
});
