export class Receipt {
  items = [];

  constructor(items) {
    this.items = items;
  }

  static parse(text, parser) {
    return new Receipt(parser.parse(text));
  }

  format(formatter) {
    return formatter.format(this.items);
  }
}

export class ReceiptItem {
  constructor(name, price, quantity, imported) {
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.imported = imported;
  }
}
