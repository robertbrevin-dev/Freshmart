export type Category = {
  id: string;
  name: string;
  color: string;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  unit: string;
  category: string;
  deliveryMins: number;
  stock: number;
  popular?: boolean;
  trending?: boolean;
  description: string;
  tags?: string[];
};

export const categories: Category[] = [
  { id: "fruits", name: "Fruits", color: "oklch(0.92 0.1 30)" },
  { id: "vegetables", name: "Vegetables", color: "oklch(0.92 0.1 145)" },
  { id: "dairy", name: "Dairy", color: "oklch(0.94 0.04 240)" },
  { id: "snacks", name: "Snacks", color: "oklch(0.93 0.09 75)" },
  { id: "beverages", name: "Beverages", color: "oklch(0.92 0.1 350)" },
  { id: "household", name: "Household", color: "oklch(0.93 0.06 200)" },
  { id: "bakery", name: "Bakery", color: "oklch(0.93 0.08 60)" },
  { id: "meat", name: "Meat & Fish", color: "oklch(0.92 0.09 20)" },
];

export const products: Product[] = [
  { id: "p1", name: "Hass Avocados", price: 180, unit: "pack of 4", category: "fruits", deliveryMins: 25, stock: 42, popular: true, trending: true, description: "Creamy, ripe Hass avocados sourced from local farms. Perfect for toast, salads, or guacamole.", tags: ["organic", "local"] },
  { id: "p2", name: "Sweet Bananas", price: 120, unit: "1 kg", category: "fruits", deliveryMins: 20, stock: 86, popular: true, description: "Naturally ripened sweet bananas, packed with potassium and energy." },
  { id: "p3", name: "Strawberries", price: 350, unit: "250g punnet", category: "fruits", deliveryMins: 30, stock: 18, trending: true, description: "Juicy, hand-picked strawberries. Wash before serving." },
  { id: "p4", name: "Fresh Spinach", price: 80, unit: "bunch", category: "vegetables", deliveryMins: 25, stock: 30, popular: true, description: "Crisp baby spinach leaves, washed and ready to cook." },
  { id: "p5", name: "Vine Tomatoes", price: 140, unit: "1 kg", category: "vegetables", deliveryMins: 20, stock: 54, trending: true, description: "Plump, vine-ripened tomatoes bursting with flavor." },
  { id: "p6", name: "Bell Peppers Mix", price: 220, unit: "3 pack", category: "vegetables", deliveryMins: 25, stock: 22, description: "Red, yellow, and green bell peppers — perfect for stir-fry." },
  { id: "p7", name: "Whole Milk", price: 95, unit: "1 litre", category: "dairy", deliveryMins: 20, stock: 120, popular: true, description: "Fresh whole milk from grass-fed cows." },
  { id: "p8", name: "Greek Yogurt", price: 240, unit: "500g tub", category: "dairy", deliveryMins: 25, stock: 28, trending: true, description: "Thick, creamy Greek yogurt — high protein, no added sugar." },
  { id: "p9", name: "Cheddar Cheese", price: 380, unit: "200g block", category: "dairy", deliveryMins: 30, stock: 15, description: "Aged sharp cheddar, perfect for sandwiches and grating." },
  { id: "p10", name: "Mixed Nuts", price: 450, unit: "300g pack", category: "snacks", deliveryMins: 25, stock: 40, popular: true, description: "Roasted almonds, cashews, and walnuts. Lightly salted." },
  { id: "p11", name: "Dark Chocolate", price: 280, unit: "100g bar", category: "snacks", deliveryMins: 20, stock: 60, trending: true, description: "70% cocoa dark chocolate — rich and smooth." },
  { id: "p12", name: "Sea Salt Chips", price: 150, unit: "150g bag", category: "snacks", deliveryMins: 20, stock: 90, description: "Kettle-cooked potato chips with sea salt." },
  { id: "p13", name: "Sparkling Water", price: 120, unit: "6 x 500ml", category: "beverages", deliveryMins: 25, stock: 75, description: "Crisp, refreshing sparkling water with a hint of citrus." },
  { id: "p14", name: "Cold Brew Coffee", price: 320, unit: "1 litre", category: "beverages", deliveryMins: 30, stock: 22, popular: true, description: "Smooth cold brew, slow-steeped for 18 hours." },
  { id: "p15", name: "Orange Juice", price: 260, unit: "1 litre", category: "beverages", deliveryMins: 25, stock: 35, description: "100% squeezed Valencia oranges. No sugar added." },
  { id: "p16", name: "Dish Soap", price: 180, unit: "500ml", category: "household", deliveryMins: 30, stock: 50, description: "Plant-based, biodegradable dish soap with lemon scent." },
  { id: "p17", name: "Paper Towels", price: 320, unit: "6 rolls", category: "household", deliveryMins: 35, stock: 40, description: "Strong, absorbent paper towels — 2-ply." },
  { id: "p18", name: "Sourdough Loaf", price: 280, unit: "500g loaf", category: "bakery", deliveryMins: 25, stock: 12, popular: true, trending: true, description: "Artisan sourdough, baked daily with a crisp crust." },
  { id: "p19", name: "Croissants", price: 240, unit: "4 pack", category: "bakery", deliveryMins: 30, stock: 18, description: "Buttery, flaky French-style croissants." },
  { id: "p20", name: "Free-Range Eggs", price: 320, unit: "12 pack", category: "dairy", deliveryMins: 20, stock: 65, popular: true, description: "Large free-range eggs from happy hens." },
  { id: "p21", name: "Chicken Breast", price: 580, unit: "500g", category: "meat", deliveryMins: 35, stock: 20, description: "Boneless, skinless chicken breast, hormone-free." },
  { id: "p22", name: "Atlantic Salmon", price: 950, unit: "300g fillet", category: "meat", deliveryMins: 40, stock: 8, trending: true, description: "Fresh-caught Atlantic salmon fillet, ready to cook." },
  { id: "p23", name: "Apples (Royal Gala)", price: 220, unit: "1 kg", category: "fruits", deliveryMins: 20, stock: 70, description: "Sweet and crunchy Royal Gala apples." },
  { id: "p24", name: "Carrots", price: 90, unit: "1 kg", category: "vegetables", deliveryMins: 20, stock: 80, description: "Fresh, crunchy carrots — great raw or roasted." },
];

export const formatPrice = (n: number) => `KSh ${n.toLocaleString()}`;
