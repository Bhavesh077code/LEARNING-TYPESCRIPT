// Build a Product Management System
//Create src/product.ts.

//Requirements:
//- Product ID.
//- Product name.
//- Price.
//- Quantity.
//- Optional description.
//- Available status.

//Write these functions:
//1. calculateProductValue() — price × quantity.
//2. getProductInfo() — returns product information.
//3. isProductAvailable() — returns whether the product is available.



export interface Product {
  readonly id: number;
  name: string;
  price: number;
  quantity: number;
  description?: string;
  isAvailable: boolean;
}


export function calculateProductValue(product: Product): number {
   return product.price * product.quantity;
};

export function getProductInfo(product: Product): string {
    const desc = product.description ? `-${product.description}` : "";
    const status = product.isAvailable ? "In Stoke" : "Out of Stoke";
    return `[#${product.id}] ${product.name}${desc} | price: $${product.price} | Qantity: ${product.quantity} | (${status})`
}

export function isProductAvailable(product: Product): boolean {
    return product.isAvailable && product.quantity > 0

}

const laptop: Product ={
  id: 1,
  name: "Mechanical Keyboard",
  price: 120,
  quantity: 20,
  description: "ASUS RGB backlit wireless keyboard",
  isAvailable: false,
}


console.log(getProductInfo(laptop))
console.log("Total Value :", calculateProductValue(laptop));
console.log("isAviable :", isProductAvailable(laptop))



interface User {
    readonly id: number;
    name: string;
    
}

const user: User = {
    id: 1,
    name: "Alex"
};

 console.log(user)


 