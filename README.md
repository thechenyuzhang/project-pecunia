# Pecunia · A spending table that agrees with its chart

Five sample expenses feed both a transaction table and a category chart. The chart now derives its values from the same rows, so editing a sample amount changes both views.

## Reconcile the sample ledger

| Category | Sample amounts in CAD | Subtotal |
|---|---|---:|
| Housing | 6.00 | 6.00 |
| Utilities | 9.00 + 16.00 + 3.70 | 28.70 |
| Transportation | 16.00 | 16.00 |
| **Total** | **Five entries** | **50.70** |

The reduction rounds each amount to cents before summing. The utility subtotal is therefore stored as 2,870 cents. For a small experiment, increase the internet row from 3.70 to 4.70. The expected utility subtotal becomes 29.70 and the overall total becomes 51.70. Housing and transportation should stay fixed.

## Implementation

[Sample expenses](src/sampleExpenses.js) aggregate amounts as integer cents. [Expenses](src/Expenses.js) renders each row and [Chart](src/Chart.js) converts totals back to Canadian dollars. The input panel is still a separate prototype.

Use `npm ci` and `npm start` for the interface. With Node 22.12 or newer, the sample check below works without React or a chart renderer. Adjust one utility bill and inspect the resulting category sum.

## Local check

```sh
node sample.test.mjs
```

## Verification and limits

The local test matched all three category sums and the combined total.

The automated check covers the sample arithmetic. Entering a new expense through the separate input panel would require a further integration test.
