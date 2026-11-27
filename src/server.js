// Only this file starts the HTTP server; tests import src/app.js directly.
const app = require('./app');

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`studenthub-mini listening on http://localhost:${PORT}`));
