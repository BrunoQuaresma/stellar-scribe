import { ReceiptItem } from "./receipt.js";

export class TextImporter {
  import(text) {
    const lines = text.split("\n");
    return lines.filter((l) => l !== "").flatMap(this.#parseLine);
  }

  #parseLine(line) {
    const parts = line.trim().split(" ");
    const atIndex = parts.indexOf("at");

    const quantity = parseInt(parts[0]);
    const name = parts.slice(1, atIndex).join(" ");
    const price = parseFloat(parts[atIndex + 1]);
    const imported = name.includes("imported");

    return new ReceiptItem(name, price, quantity, imported);
  }
}
