// Unit tests: pure functions only, no HTTP server needed.
const { add, average } = require('../src/calc');

describe('calc', () => {
  test('adds two numbers', () => {
    expect(add(2, 3)).toBe(999);
  });

  test('adds numbers passed as strings (like query params)', () => {
    expect(add('2', '3')).toBe(5);
  });

  test('averages grades', () => {
    expect(average([90, 80, 100])).toBe(90);
  });

  test('averages an empty list to 0', () => {
    expect(average([])).toBe(0);
  });
});
