# Pecunia · Can I trace a chart slice back to a bill?

I built Pecunia to make my own spending easier to understand. I wanted to see why a category looked large without keeping separate totals for the chart. The public dashboard uses **five sample expenses** in Canadian dollars.

## Reconcile the sample ledger

| Category | Sample amounts in CAD | Subtotal |
|---|---|---:|
| Housing | 6.00 | 6.00 |
| Utilities | 9.00 + 16.00 + 3.70 | 28.70 |
| Transportation | 16.00 | 16.00 |
| **Total** | **Five entries** | **50.70** |

[The ledger](src/sampleExpenses.js) rounds each amount to cents before summing. [Expenses](src/Expenses.js) displays the rows and [Chart](src/Chart.js) converts the totals back to dollars. The [sample check](sample.test.mjs) passed for all three categories and the 5,070-cent total.

## Change just the internet bill

Increasing the sample bill from CAD 3.70 to 4.70 should move utilities from 28.70 to 29.70 and the total to 51.70. Housing and transportation should stay fixed. That edit would intentionally break the original fixture assertions.

The data entry panel remains separate. The check covers arithmetic on the fixed ledger and leaves the full interaction from entering a bill to redrawing the chart untested.

<details>
<summary>Check the numbers locally</summary>

With Node 22.12 or newer, run the original fixture check without installing React.

```sh
node sample.test.mjs
```

Use `npm ci` and `npm start` to inspect the dashboard. After trying the edit, restore the original sample before rerunning the check.

</details>
