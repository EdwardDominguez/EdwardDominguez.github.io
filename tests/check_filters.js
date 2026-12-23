'use strict';
// Exercise the production filter handler with a minimal DOM fixture.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const script = fs.readFileSync(path.join(__dirname, '../site/assets/main.js'), 'utf8');
const choices = ['all', 'embedded', 'ai', 'research'];
const buttons = choices.map(filter => ({
  dataset: { filter }, attrs: {},
  setAttribute(key, value) { this.attrs[key] = value; }
}));
const cards = ['embedded', 'ai research', 'embedded ai', 'embedded', 'ai']
  .map(category => ({dataset: { category }, hidden: false}));
let callback;
const filters = {
  hidden: true,
  addEventListener(type, fn) { assert.equal(type, 'click'); callback = fn; },
  contains(item) { return buttons.includes(item); },
  querySelectorAll() { return buttons; }
};
const status = {textContent: ''};
const document = {
  querySelector(id) { return id === '#filters' ? filters : status; },
  querySelectorAll() { return cards; }
};
vm.runInNewContext(script, {document});
assert.equal(filters.hidden, false);
for (const [name, expected] of [['embedded',3],['ai',3],['research',1],['all',5]]) {
  const button = buttons.find(item => item.dataset.filter === name);
  callback({target:{closest: () => button}});
  assert.equal(cards.filter(card => !card.hidden).length, expected);
  assert.equal(status.textContent, `Showing ${expected} project${expected === 1 ? '' : 's'}.`);
  assert.equal(button.attrs['aria-pressed'], 'true');
  assert.equal(buttons.filter(item => item.attrs['aria-pressed'] === 'true').length, 1);
}
callback({target:{closest: () => null}});
assert.equal(cards.filter(card => !card.hidden).length, 5);
console.log('PASS: project filter selection, counts, aria-pressed and ignored unrelated clicks.');
