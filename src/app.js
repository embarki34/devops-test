const express = require('express');
const students = require('../data/students.json');
const { add, average } = require('./calc');
const uiHtml = require('./ui');

// Export the app (without listening) so Supertest can import it in tests.
const app = express();

app.get('/', (_req, res) => res.send('Hello World'));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.get('/ui', (_req, res) => res.type('html').send(uiHtml));

app.get('/students', (_req, res) => res.json(students));

app.get('/students/:id/average', (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));
  if (!student) return res.status(404).json({ error: 'Student not found' });
  res.json({ average: average(student.grades) });
});

app.get('/add', (req, res) => {
  const { a, b } = req.query;
  if (a === undefined || b === undefined) {
    return res.status(400).json({ error: 'Provide both a and b' });
  }
  res.json({ result: add(a, b) });
});

module.exports = app;
