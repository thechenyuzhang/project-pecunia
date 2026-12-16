import assert from 'node:assert/strict';
import { rows, totals } from './src/sampleExpenses.js';

assert.equal(rows.length, 5);
assert.deepEqual(totals, { Housing: 600, Utilities: 2870, Transportation: 1600 });
assert.equal(Object.values(totals).reduce((a, b) => a + b, 0), 5070);
console.log('5 rows, 3 categories, CAD 50.70');
