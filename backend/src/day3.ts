//Day 3 practical project: Order Management

//Requirements:
//1. Create a PaymentStatus union.
//2. Create a UserRole union.
//3. Create a User interface.
//4. Create an Order type.
//5. Create an intersection type combining customer information and order information.
//6. Write a function that accepts a payment status and displays the appropriate message.

type PaymentStatus = "pending" | "completed" | "failed";

type UserRole = "admin" | "customer" | "guest";

interface User {
  id: number;
  name: string;
  role: UserRole;
}

interface Customer {
  id: number;
  name: string;
}

interface Order {
  orderId: number;
  amount: number;
}

type CustomerOrder = Customer & Order;

function displayPaymentStatus(status: PaymentStatus): void {
  switch (status) {
    case "pending":
      console.log("Payment is pending.");
      break;
    case "completed":
      console.log("Payment has been completed.");
      break;
    case "failed":
      console.log("Payment has failed.");
      break;
  }
}

const customer1: Customer = {
  id: 1,
  name: "John Doe",
};

const order1: Order = {
  orderId: 101,
  amount: 250,
};

const customerOrder1: CustomerOrder = {
  ...customer1,
  ...order1,
};

console.log("Customer Order:", customerOrder1);

// Type Guards, Discriminated Unions & Advanced Narrowing
//Today we'll learn how to safely handle different types of data.

//This is particularly important in backend development.
//1. What are Type Guards?
//Type Guards are checks that help TypeScript identify the actual type of a value.

//The most common type guard is typeof.

//2. Using instanceof
//3. Using the in operator
//4. Custom Type Guards
//5. Discriminated Unions
//6. Exhaustiveness Checking with never

//     npx tsx src/day4.ts

function processValue(value: string | number): void {
  if (typeof value === "string") {
    console.log("Processing string:", value.toUpperCase());
  }
  if (typeof value === "number") {
    console.log("Processing number:", value.toFixed(2));
  }
}

processValue("hello"); // Output: Processing string: HELLO
processValue(42); // Output: Processing number: 42.00

//2. Using instanceof
//= Suppose we have two classes admin and user. We can use instanceof to check the type of an object.

class Admin {
  deleteUser() {
    console.log("User deleted");
  }
}

class User {
  deleteAccount() {
    console.log("Account deleted");
  }
}

function handleUser(user: Admin | User): void {
  if (user instanceof Admin) {
    user.deleteUser();
  } else {
    user.deleteAccount();
  }
}

//5. Discriminated Unions
//Important professional concept
//A Discriminated Union uses a common property to identify which object variant you're working with.

//Consider an API that can return success or failure.

type ApiResponse =
  | {
      status: "success";
      data: {
        id: number;
        name: string;
      };
    }
  | {
      status: "error";
      message: string;
    };

function handleResponse(response: ApiResponse): void {
  if (response.status === "success") {
    console.log(response.data.name);
  } else {
    console.log(response.message);
  }
}
