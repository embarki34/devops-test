// The /ui console is a standalone HTML page. Keep it in its own file so the
// markup and styles stay readable, and read it once when the app starts.
// src/ is copied into the Docker image, so /ui works in containers too.
const fs = require('node:fs');
const path = require('node:path');

const uiHtml = fs.readFileSync(path.join(__dirname, 'ui.html'), 'utf8');

module.exports = uiHtml;
