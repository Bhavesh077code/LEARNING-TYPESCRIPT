//7. Generics in TypeScript
// Generics allow you to create reusable functions, classes and interfaces that work with different data types while maintaining type safety.
function identity<T>(value: T): T {
  return value;
}

const username = identity<string>("Alex");

const age = identity<number>(25);

const isActive = identity<boolean>(true);

const userDetails = identity<{ name: string; age: number }>({
  name: "John",
  age: 30,
});

const successresponse = identity<{ success: boolean; message: string }>({
  success: true,
  message: "User fetched successfully",
});

console.log(username); // Output: Alex
console.log(age); // Output: 25
console.log(isActive); // Output: true
console.log(userDetails); // Output: { name: "John", age: 30 }
console.log(successresponse); // Output: { success: true, message: "User fetched successfully" }

// Generic functions with arrays

function getFirstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}

const number = getFirstElement<number>([1, 2, 3, 4, 5]);

const string = getFirstElement<string>(["apple", "banana", "cherry"]);

const boolean = getFirstElement<boolean>([true, false, true]);

const object = getFirstElement<{ id: number; name: string }>([
  { id: 1, name: "John" },
  { id: 2, name: "Jane" },
]);

console.log(number); // Output: 1
console.log(string);
console.log(boolean);
console.log(object); // Output: { id: 1, name: "John" }



//Generic interface
// Generic interfaces allow you to define a contract for objects that can work with different data types while maintaining type safety.
interface response<T> {
  success: boolean;
  message: string;
  data: T;
}

interface User {
  id: number;
  name: string;
  age: number;
  email: string;
}

interface Product {
  id: number;
  name: string;
  price: number;
}

function createRespone<T>(
  success: boolean,
  message: string,
  data: T,
): response<T> {
  return {
    success,
    message,
    data,
  };
}


const userResponse = createRespone<User>(true, "User fetched successfully", {
  id: 1,
  name: "Bhavesh Yadav",
  age: 20,
  email: "bhavesh21@gmail.com",
});



const productResponse = createRespone<Product>(
  true,
  "Product fetched successfully",
  {
    id: 1,
    name: "Laptop",
    price: 100000,
  }
);


console.log(userResponse); // Output: { success: true, message: "User fetched successfully", data: { id: 1, name: "Bhavesh Yadav", age: 20, email: "bhavesh21@gmail.com" } }
console.log(productResponse); // Output: { success: true, message: "Product fetched successfully", data: { id: 1, name: "Laptop", price: 999.99 } }
