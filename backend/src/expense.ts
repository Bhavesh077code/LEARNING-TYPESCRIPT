
function calculateTotal(expenses: number[]): number {
    return expenses.reduce((sum , expenses) => sum + expenses)
}


function calculateAverage(expenses: number[]): number {
    if(expenses.length === 0) return 0;
  return calculateTotal(expenses) / expenses.length
}

function calculateRemainingBalance(income: number , totalExpanses: number): number {
    return income - totalExpanses
}


const expenses : number[] = [1000, 2000, 1500, 500]
const income: number = 15000;

const total = calculateTotal(expenses);
const average = calculateAverage(expenses);
const remaning = calculateRemainingBalance(income , total)

console.log(`Total Expanses ${total}`)
console.log(`Average Expanses ${average}`)
console.log(`Remaning Balance ${remaning}`)







//Challenge 3 — Type Safety
//Create a product object with:
//- productName
//- price
//- quantity
//- isAvailable
//Write a function that calculates the total product value.

//Try intentionally passing a string where a number is required. Understand the TypeScript error.



interface product  {
    productName: string,
    price: number,
    quantity: number,
    isAviable: boolean
}

function clculateProductValue(product: product): number {
    return product.price * product.quantity
}


const laptop: product ={
    productName: "Asus Laptop",
    price: 900,
    quantity: 3,
    isAviable: true
}


console.log(`Tolal vlue of product: $${clculateProductValue(laptop)}`)


//Challenge 4 — Debugging
//Find and fix the errors:
//Your goal is to fix all errors without using any.

let username: string = "Bhavesh";

let age: number = 25;

let isLoggedIn: boolean = true;

function multiply(a: number, b: number): number {
    return a * b;
}

const prices: number[] = [200, 500];

console.log(username);
console.log(age);
console.log(isLoggedIn)
