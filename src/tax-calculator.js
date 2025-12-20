export class TaxCalculator {
  exempts = [];

  constructor(exempts) {
    this.exempts = exempts;
  }

  calc(item) {
    let tax = 0;

    if (!this.#isExempt(item.name)) {
      tax += item.price * 0.1;
    }

    if (item.imported) {
      tax += item.price * 0.05;
    }

    return this.#roundTax(tax);
  }

  #isExempt(productName) {
    return this.exempts.some((k) => productName.includes(k));
  }

  #roundTax(value) {
    return Math.ceil(value / 0.05) * 0.05;
  }
}
