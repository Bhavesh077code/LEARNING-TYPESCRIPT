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