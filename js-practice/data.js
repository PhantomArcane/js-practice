const menuItems = [
  { id: 1, name: "Iced Spanish Latte", category: "Coffee", price: 140, soldToday: 25 },
  { id: 2, name: "Matcha Espresso Fusion", category: "Coffee", price: 160, soldToday: 18 },
  { id: 3, name: "Classic Croissant", category: "Pastry", price: 95, soldToday: 30 },
  { id: 4, name: "Strawberry Refresher", category: "Non-Coffee", price: 120, soldToday: 12 },
  { id: 5, name: "Blueberry Cheesecake", category: "Pastry", price: 175, soldToday: 9 }
];
const priceTags = menuItems.map((item) => `${item.name} - PHP ${item.price}`);
console.log("Menu Price Tags:", priceTags);
const bestsellers = menuItems.filter((item) => item.soldToday >= 20);
console.log("Bestsellers:", bestsellers);
const totalRevenue = menuItems.reduce(
  (sum, item) => sum + item.price * item.soldToday,
  0
);
console.log(`Total Revenue Today: PHP ${totalRevenue}`);
const report = menuItems.map((item) => ({
  Name: item.name,
  Category: item.category,
  Price: item.price,
  Sold: item.soldToday,
  ItemRevenue: item.price * item.soldToday
}));
console.log("\n--- Daily Sales Mini Report ---");
console.table(report);