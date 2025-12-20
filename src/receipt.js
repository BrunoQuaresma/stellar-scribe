export class Receipt {
  items = [];

  constructor(items) {
    this.items = items;
  }

  static import(text, importer) {
    return new Receipt(importer.import(text));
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
