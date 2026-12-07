// Task 11: cartTotal (Medium)
// Calculate how much the customer pays for the products that are in stock.
//
// - Chain filter and reduce.
// - The price of one line is price * quantity.
// - Log the total.
//
// Expected result:
// 84

const cart = [
  { name: "Keyboard", price: 12, quantity: 2, inStock: true },
  { name: "Mouse", price: 5, quantity: 3, inStock: false },
  { name: "Monitor", price: 60, quantity: 1, inStock: true },
];

// your code
const total = cart
  .filter((c) => c.inStock)
  .reduce((sum, t) => sum + (t.price * t.quantity), 0);

console.log(total);
