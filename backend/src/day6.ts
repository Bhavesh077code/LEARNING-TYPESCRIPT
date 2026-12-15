//Generic Identity

//Create a generic function that accepts any value and returns the same value without losing its type.

function acceptAnyValue<T>(item: T): T {
  return item;
}

const number = acceptAnyValue(25);
const name = acceptAnyValue("Bhavesh Yadav");
const boolean = acceptAnyValue(true);

console.log(number);
console.log(name);
console.log(boolean);

//Create a function that accepts an array and returns its length.

function products<T>(arr: T[]): T | undefined {
  return arr[3];
}

const productlist = products(["laptop", "phone", "Tab", "Tablet"]);
console.log(productlist);

//Generic API Response

//Create an interface that supports:
//- success
//- message
//- data
//- Optional errors
//It should work with User, Product and Expense data.

interface response<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string | string[];
}

interface User {
  id: number;
  name: string;
  age: number;
  address?: string;
  provence?: string;
  district?: string;
}

interface Product {
  id: number;
  title: string;
  price: number;
}

interface Expense {
  id: number;
  category: string;
  amount: number;
}

function userResponse<T>(
  success: boolean,
  message: string,
  data?: T,
  error?: string | string[],
): response<T> {
  return {
    success,
    message,
    data,
    error,
  };
}

const userResponse1 = userResponse<User>(true, "User fetched successfully", {
  id: 1,
  name: "Bhavesh Yadav",
  age: 20,
  address: "123 Main St",
  provence: "Madhesh",
  district: "Siraha",
});

console.log(userResponse1);

const productResponse = userResponse<Product>(
  true,
  "Product fetched successfully",
  {
    id: 1,
    title: "Laptop",
    price: 1000,
  },
);
console.log(productResponse);

const expenseResponse = userResponse<Expense>(
  true,
  "Expense fetched successfully",
  {
    id: 1,
    category: "Food",
    amount: 50,
  },
  "No errors",
);
console.log(expenseResponse);

//Create a generic class that supports:
//- Adding records.
//- Finding a record by ID.
//- Returning all records.
//- Deleting a record.
//Constrain your generic so each record has a numeric ID.

interface Record {
  id: number;
}

class RecordManager<T extends Record> {
  private records: T[] = [];

  addRecord(record: T): T | undefined {
    this.records.push(record);
    return record;
  }

  findRecordById(id: number): T | undefined {
    return this.records.find((record) => record.id === id);
  }

  getAllRecords(): T[] {
    return this.records;
  }

  deleteRecord(id: number): boolean {
    const Record = this.records.length;
    this.records = this.records.filter((record) => record.id !== id);
    return this.records.length < Record;
  }
}

interface UserRecord extends Record {
  name: string;
  age: number;
}

interface User {
  id: number;
  name: string;
  age: number;
}

const userRepo = new RecordManager<User>();

userRepo.addRecord({ id: 1, name: "Aarav", age: 25 });
userRepo.addRecord({ id: 2, name: "Sita", age: 28 });

console.log(userRepo.findRecordById(1)); // { id: 1, name: "Aarav", age: 25 }
console.log(userRepo.getAllRecords()); // Both users
console.log(userRepo.deleteRecord(2)); // true

//Create a function that accepts an object and one of its valid keys, then returns the corresponding value with the correct type.

function getPropertyValue<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const User = {
  id: 1,
  name: "Bhavesh Yadav",
  isActive: true,
};

const userid = getPropertyValue(User, "id");
const userName = getPropertyValue(User, "name");
const userActive = getPropertyValue(User, "isActive");

console.log(userid);
console.log(userName);
console.log(userActive);
