import { ESSENTIAL_CATEGORIES } from "./constants.js";

function createData(name, date, amount, category) {
  return { name, date, amount, category };
}

export const rows = [
  createData("Rent", "2022-06-02", 6.0, ESSENTIAL_CATEGORIES[1]),
  createData("Electricity & Water", "2022-06-02", 9.0, ESSENTIAL_CATEGORIES[4]),
  createData("Phone", "2022-06-02", 16.0, ESSENTIAL_CATEGORIES[4]),
  createData("Internet", "2022-06-02", 3.7, ESSENTIAL_CATEGORIES[4]),
  createData("Transportation", "2022-06-02", 16.0, ESSENTIAL_CATEGORIES[2]),
];

export const totals = rows.reduce((result, {category, amount}) => {
  result[category] = (result[category] || 0) + Math.round(amount * 100);
  return result;
}, {});
