import { DetailsFormatter } from "./details-formatter.js";
import { Receipt } from "./receipt.js";
import { TaxCalculator } from "./tax-calculator.js";
import { TextParser } from "./text-parser.js";

const EXEMPTS = ["book", "chocolate", "pill"];

export class App {
  receiptDetails(input) {
    const receipt = Receipt.parse(input, new TextParser());
    const taxCalculator = new TaxCalculator(EXEMPTS);
    const detailsFormatter = new DetailsFormatter(taxCalculator);
    return receipt.format(detailsFormatter);
  }
}
