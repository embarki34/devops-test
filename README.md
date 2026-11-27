# studenthub-mini
Tiny Express API for a beginner DevOps demo (Node 20).

npm install   # deps + Husky pre-push hook
npm start     # http://localhost:3000
npm test      # unit + API tests

Routes: `/`, `/health`, `/students`, `/students/:id/average`, `/add?a=2&b=3`
Pushes run tests via Husky; GitHub Actions runs tests and `docker build`.
See `commands.txt` for the full demo, including how to break a test on purpose.
