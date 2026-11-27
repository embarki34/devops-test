// Small pure functions: no Express, no file I/O, so they are easy to unit test.

// Add two numbers (query strings are converted to numbers first).
// DEMO: change `a + b` to `a - b` to break the tests and block a git push on purpose.
function add(a, b) {
  return Number(a) - Number(b);
}

// Average a list of grades; an empty list averages to 0.
function average(grades) {
  if (grades.length === 0) return 0;
  return grades.reduce((total, grade) => total + grade, 0) / grades.length;
}

module.exports = { add, average };
