import { test, expect } from "vitest";
import { App } from "./app.js";

const input1 =
  "\n2 book at 12.49\n\n1 music CD at 14.99\n\n1 chocolate bar at 0.85\n";
const expectedOutput1 =
  "\n2 book: 24.98\n\n1 music CD: 16.49\n\n1 chocolate bar: 0.85\n\nSales Taxes: 1.50\n\nTotal: 42.32\n";

const input2 =
  "\n1 imported box of chocolates at 10.00\n\n1 imported bottle of perfume at 47.50\n";
const expectedOutput2 =
  "\n1 imported box of chocolates: 10.50\n\n1 imported bottle of perfume: 54.65\n\nSales Taxes: 7.65\n\nTotal: 65.15\n";

const input3 =
  "\n1 imported bottle of perfume at 27.99\n\n1 bottle of perfume at 18.99\n\n1 packet of headache pills at 9.75\n\n3 imported boxes of chocolates at 11.25\n";
const expectedOutput3 =
  "\n1 imported bottle of perfume: 32.19\n\n1 bottle of perfume: 20.89\n\n1 packet of headache pills: 9.75\n\n3 imported boxes of chocolates: 35.55\n\nSales Taxes: 7.90\n\nTotal: 98.38\n";

test.each([
  ["1", input1, expectedOutput1],
  ["2", input2, expectedOutput2],
  ["3", input3, expectedOutput3],
])("Entry %s", (name, input, expected) => {
  const app = new App();
  const output = app.receiptDetails(input);
  expect(output).toBe(expected);
});
