import { DetailsFormatter } from "./details-formatter.js";
import { Receipt } from "./receipt.js";
import { TaxCalculator } from "./tax-calculator.js";
import { TextImporter } from "./text-importer.js";

const EXEMPTS = ["book", "chocolate", "pill"];

export class App {
  receiptDetails(input) {
    const receipt = Receipt.import(input, new TextImporter());
    const taxCalculator = new TaxCalculator(EXEMPTS);
    const detailsFormatter = new DetailsFormatter(taxCalculator);
    return receipt.format(detailsFormatter);
  }
}
