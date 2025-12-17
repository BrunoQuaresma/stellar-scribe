export function parseInput(input) {
  const lines = input.split("\n")
  const items = lines.filter(l => l !== "").flatMap(parseLine)
  return generateReceipt(items)
}

function parseLine(line) {
  const parts = line.trim().split(" ")
  const quantity = parseInt(parts[0]);
  
  const atIndex = parts.indexOf("at");
  const price = parseFloat(parts[atIndex + 1]);

  const name = parts.slice(1, atIndex).join(" ");
  const imported = name.includes("imported");
  const exempt = isExempt(name);

  return { quantity, name, price, imported, exempt };
}

function isExempt(name) {
  const keywords = ["book", "chocolate", "pill"];
  return keywords.some((k) => name.includes(k));
}

function generateReceipt(items) {
  let totalTaxes = 0;
  let total = 0;

  const output = items.map((item) => {
    const tax = calculateTax(item) * item.quantity;
    const itemTotal = (item.price * item.quantity) + tax;

    totalTaxes += tax;
    total += itemTotal;

    return `${item.quantity} ${item.name}: ${itemTotal.toFixed(2)}`;
  });

  output.push(`Sales Taxes: ${totalTaxes.toFixed(2)}`);
  output.push(`Total: ${total.toFixed(2)}`);


  return "\n" + output.join("\n\n") + "\n";
}

function calculateTax(item) {
  let tax = 0;

  if (!item.exempt) {
    tax += item.price * 0.10;
  }
  if (item.imported) {
    tax += item.price * 0.05;
  }

  return roundTax(tax);
}

function roundTax(value) {
  return Math.ceil(value / 0.05) * 0.05;
}