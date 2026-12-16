# Pecunia • A spending table that agrees with its chart

Five sample expenses feed both a transaction table and a category chart. The chart now derives its values from the same rows, so editing a sample amount changes both views.

## How it works

[Sample expenses](src/sampleExpenses.js) aggregate amounts as integer cents. [Expenses](src/Expenses.js) renders each row and [Chart](src/Chart.js) converts totals back to Canadian dollars. The input panel is still a separate prototype.

Use `npm ci` and `npm start` for the interface. With Node 22.12 or newer, the sample check below works without React or a chart renderer. Adjust one utility bill and inspect the resulting category sum.

## Offline check

```sh
node sample.test.mjs
```

## Results and limits

The five rows total CAD 50.70. Housing contributes 6.00, utilities 28.70 and transportation 16.00. All three sums and the combined total passed locally.
