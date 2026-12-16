//Your application must support:
//1. Admin and customer roles.
//2. Multiple payment statuses.
//3. Success and error API responses.
//4. Type-safe order management.
//5. Generic API response functions.
//6. Generic repository class.
//7. Safe handling of unknown data.

type userRole = "admin" | "user";

interface User {
  id: number;
  name: string;
  email: string;
  role: userRole;
}

interface Product {
  id: number;
  title: string;
  price: number;
  inStock: boolean;
}

type PaymentStatus = "success" | "pending" | "refunded" | "failed";

interface orderItem {
  productId: number;
  quantity: number;
  unitPrice: number;
}

interface Order {
  id: number;
  userId: number;
  items: orderItem[];
  totalAmount: number;
  paymentStatus: PaymentStatus;
}

type ApiResponse<T> =
  | { success: true; message: string; data: T }
  | { success: false; message: string; error: string };

function createSuccessResponse<T>(data: T, message: string): ApiResponse<T> {
  return { success: true, message, data };
}

function createErrorResponse<T = never>(
  message: string,
  error: string,
): ApiResponse<T> {
  return { success: false, message, error };
}

function persUnkownError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === "string") {
    return error;
  }
  return "An unknown error occurred";
}

function isValidOrderPayload(
  payload: unknown,
): payload is { userId: number; totalAmount: number } {
  if (typeof payload !== "object" || payload === null) {
    return false;
  }
  const { userId, totalAmount } = payload as {
    userId: number;
    totalAmount: number;
  };
  return typeof userId === "number" && typeof totalAmount === "number";
}

//-----------------------------------
// Generic Repository Class
//----------------------------------

interface Identifiable {
  id: number;
}

class Repository<T extends Identifiable> {
  private items: T[] = [];

  add(record: T): T {
    this.items.push(record);
    return record;
  }

  findById(id: number): T | undefined {
    return this.items.find((item) => item.id === id);
  }

  getAll(): T[] {
    return [...this.items];
  }

  update(id: number, updatedRecord: Partial<Omit<T, "id">>): T | undefined {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) return undefined;

    this.items[index] = { ...this.items[index], ...updatedRecord } as T;
    return this.items[index];
  }

  delete(id: number): boolean {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) return false;

    this.items.splice(index, 1);
    return true;
  }
}

//-----------------------------------
//ORder Management  EXCLUTIVE
//-----------------------------------

const userRepository = new Repository<User>();
const productRepository = new Repository<Product>();
const orderRepository = new Repository<Order>();

userRepository.add({
  id: 1,
  name: "Alice",
  email: "bhavesh32@admin.com",
  role: "admin",
});
userRepository.add({
  id: 2,
  name: "Bob",
  email: "bob@example.com",
  role: "user",
});
productRepository.add({ id: 1, title: "Laptop", price: 1000, inStock: true });
productRepository.add({ id: 2, title: "Mouse", price: 25, inStock: false });
orderRepository.add({
  id: 1,
  userId: 2,
  items: [],
  totalAmount: 0,
  paymentStatus: "pending",
});

//This function creates an order for a user with the specified items and calculates the total amount. It returns a success response if the order is created successfully or an error response if there is an issue.
function createOrder(userId: number, items: orderItem[]): ApiResponse<Order> {
  try {
    const user = userRepository.findById(userId);
    if (!user) {
      return createErrorResponse("User not found", "Invalid user ID");
    }

    const totalAmount = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0); 

    const newOrder: Order = {
      id: Date.now(),
      userId: user.id,
      items,
      totalAmount,
      paymentStatus: "pending",
    };

    orderRepository.add(newOrder);
    return createSuccessResponse(newOrder, "Order created successfully");
  } catch (error) {
    const errorMessage = persUnkownError(error);
    return createErrorResponse("Failed to create order", errorMessage);
  }
}


function updateOrderPayment(
  actorId: number,
  orderId: number,
  status: PaymentStatus
): ApiResponse<Order> {
  const actor = userRepository.findById(actorId);
  if (!actor || actor.role !== "admin") {
    return createErrorResponse("Unauthorized", "Only admins can update payment status");
  }

  const updated = orderRepository.update(orderId, { paymentStatus: status });
  if (!updated) {
    return createErrorResponse("Update failed", "Order not found");
  }

  return createSuccessResponse(updated, `Payment status updated successfully ${status}`);
} 


//-----------------------------------
// Testting Response
//-----------------------------------

const orderResponse = createOrder(2, [
  { productId: 1, quantity: 1, unitPrice: 1000 },
  { productId: 2, quantity: 2, unitPrice: 25 },
]);
 console.log(orderResponse);

 if(orderResponse.success) {
  const paymentUpdateResponse = updateOrderPayment(1, orderResponse.data.id, "success");
  console.log(paymentUpdateResponse);
 }

 const invalidOrderResponse = createOrder(999, [
  { productId: 1, quantity: 1, unitPrice: 1000 },
]);
console.log(invalidOrderResponse);

const userResponse = createOrder(2, [
  { productId: 1, quantity: 1, unitPrice: 1000 },
]);
console.log(userResponse);


















// With partial
//Partial makes every property optional.
interface user {
  id: number;
  name: string;
  email: string;
  role: userRole;
}


type userDetail = Partial<user>

const userData : userDetail = {
   email: "bhavesh00@gmail.com"
}

console.log(userData)


// Without Partial
//Without Partial, all properties would be required.
interface people{
    id:number,
    name: string
}

const printUser: people ={
 id: 5,
  name: "Bhavesh"
}

console.log(printUser)