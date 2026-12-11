//DAY 3 — Union Types, Intersection Types & Literal Type

type response = string | number | boolean;

function displayResponse(data: response): void {
  console.log(data);
}

displayResponse("Success");
displayResponse(200);
displayResponse(true);

type payment = "success" | "Pending" | "faill";

interface costomer {
  id: number;
  tableNo: number;
  name: string;
  status: payment;
}

const user1: costomer = {
  id: 1,
  tableNo: 10,
  name: "Bhavesh yadav",
  status: "Pending",
};

console.log(user1);









type OrderStatus = "placed" | "preparing" | "out_for_delivery" | "delivered" | "cancelled";
type PaymentMethod = "cash" | "esewa" | "khalti" | "card";

type TransactionId = string | number;



type CustomerInfo = {
  customerId: number;
  customerName: string;
  phone: string;
};

type PaymentInfo = {
  transactionId: TransactionId;
  method: PaymentMethod;
  amount: number;
};

// Intersection (&): Must have ALL properties from CustomerInfo AND PaymentInfo + status
type FoodOrder = CustomerInfo & PaymentInfo & {
  status: OrderStatus;
};

const order1: FoodOrder = {
  customerId: 101,
  customerName: "Bhavesh Yadav",
  phone: "9800000000",
  transactionId: "KHL-45210",
  method: "khalti",
  amount: 850,
  status: "preparing",
};

function trackOrder(order: FoodOrder): string {
  if (order.status === "delivered") {
    return `Order #${order.transactionId} for ${order.customerName} has been delivered!`;
  }
  return `Order #${order.transactionId} (${order.method}) is currently: ${order.status}`;
}

console.log(trackOrder(order1));
