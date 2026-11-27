// API tests: Supertest calls the exported Express app in-process.
const request = require('supertest');
const app = require('../src/app');
const students = require('../data/students.json');

describe('API routes', () => {
  test('GET / says hello', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.text).toBe('Hello World');
  });

  test('GET /ui serves the console page', async () => {
    const res = await request(app).get('/ui');
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/text\/html/);
    expect(res.text).toContain('studenthub-mini');
    expect(res.text).toContain('/students/:id/average');
  });

  test('GET /health is ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  test('GET /students returns the list', async () => {
    const res = await request(app).get('/students');
    expect(res.status).toBe(200);
    expect(res.body).toEqual(students);
    expect(res.body).toHaveLength(5);
  });

  test('GET /students/:id/average returns that average', async () => {
    const student = students[0];
    const expected = student.grades.reduce((sum, g) => sum + g, 0) / student.grades.length;
    const res = await request(app).get(`/students/${student.id}/average`);
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ average: expected });
  });

  test('GET /add adds query params', async () => {
    const res = await request(app).get('/add?a=2&b=3');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ result: 5 });
  });
});
