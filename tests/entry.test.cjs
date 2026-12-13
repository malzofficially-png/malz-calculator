const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const { join } = require('node:path');

// Run the same handlers that receive the keypad and keyboard events.
function calculator() {
  const elements = { keys: { append() {} }, display: {}, history: {}, clear: {}, equation: {} };
  const app = {
    document: {
      createElement: () => ({}),
      addEventListener() {}
    },
    $: id => elements[id],
    read: (_, fallback) => fallback,
    save() {},
    notify() {},
    escapeText: String
  };
  runInNewContext(readFileSync(join(__dirname, '../js/app.js'), 'utf8'), app);
  return (...keys) => {
    for (const key of keys) app.press(key);
    return elements.display.textContent;
  };
}

test('a sign can start a negative number after an operator', () => {
  const keys = calculator();
  assert.equal(keys('5', '×', '±', '2', '='), '-10');
  assert.equal(keys('AC', '±', '.', '5', '+', '1', '='), '0.5');
});

test('changing sign preserves the decimal point and trailing zeros', () => {
  const keys = calculator();
  assert.equal(keys('1', '.', '±', '0', '5'), '-1.05');
  assert.equal(keys('±', '0', '±'), '-1.050');
});

test('backspace cannot leave a partial exponent in the display', () => {
  const keys = calculator();
  assert.equal(keys('1', '÷', ...'10000000', '='), '1e-7');
  assert.equal(keys('⌫'), '0');
  assert.equal(keys('4', '+', '2', '='), '6');
});

test('recover from division by zero and chain calculations', () => {
  const keys = calculator();
  assert.equal(keys('8', '÷', '0', '=', '2', '=', '+', '1', '='), '5');
  assert.equal(keys('AC', '2', '+', '3', '×', '4', '='), '20');
  assert.equal(keys('AC', '0', '.', '1', '+', '0', '.', '2', '='), '0.3');
});
