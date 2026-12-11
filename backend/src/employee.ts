interface Employee {
  readonly id: number;
  name: string;
  email: string;
  department: string;
  salary: number;
}

interface Admin extends Employee {
  role: string;
  permisson: string[];
}

const employee1: Employee = {
  id: 1,
  name: "Sandesh yadav",
  email: "sandesh12@gmail.com",
  department: "Engineering",
  salary: 50000,
};

const admin1: Admin = {
  id: 2,
  name: "Bhavesh yadav",
  email: "bhavesh.admin2@company.com",
  department: "engineering",
  salary: 100000,
  role: "Admin",
  permisson: ["User read", "Delete", "Edit"],
};

console.log(employee1);
console.log(admin1);


export interface Product {
  readonly id: number;
  name: string;
  price: number;
  quantity: number;
  description?: string;
  isAvailable: boolean;
}

// 1. Returns total inventory value (price × quantity)
export function calculateProductValue(product: Product): number {
  return product.price * product.quantity;
}

// 2. Returns formatted product information
export function getProductInfo(product: Product): string {
  const desc = product.description ? ` - ${product.description}` : "";
  const status = product.isAvailable ? "In Stock" : "Out of Stock";
  return `[#${product.id}] ${product.name}${desc} | Price: $${product.price} | Qty: ${product.quantity} (${status})`;
}

// 3. Returns whether the product is available
export function isProductAvailable(product: Product): boolean {
  return product.isAvailable && product.quantity > 0;
}

// --- Example Usage ---
const laptop: Product = {
  id: 1,
  name: "Mechanical Keyboard",
  price: 120,
  quantity: 15,
  description: "RGB backlit wireless keyboard",
  isAvailable: true,
};

console.log(getProductInfo(laptop));
console.log("Total Value:", calculateProductValue(laptop));
console.log("Available:", isProductAvailable(laptop));
