export class DetailsFormatter {
  constructor(taxCalculator) {
    this.taxCalculator = taxCalculator;
  }

  format(items) {
    let totalTaxes = 0;
    let total = 0;

    const output = items.map((item) => {
      const itemTax = this.taxCalculator.calc(item) * item.quantity;
      const itemTotal = item.price * item.quantity + itemTax;
      totalTaxes += itemTax;
      total += itemTotal;
      return `${item.quantity} ${item.name}: ${itemTotal.toFixed(2)}`;
    });

    output.push(`Sales Taxes: ${totalTaxes.toFixed(2)}`);
    output.push(`Total: ${total.toFixed(2)}`);

    return "\n" + output.join("\n\n") + "\n";
  }
}
