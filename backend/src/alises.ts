type User = {
  readonly id: number;
  name: string;
  age: number;
  email: string;
  profileImage?: string;
  phoneNumber?: number;
  isActive: boolean;
  createdAt: Date;
};

const user1: User = {
  id: 1,
  name: "Bhavesh yadav",
  age: 20,
  email: "bhavesh12@gmail.com",
  phoneNumber: 9702614470,
  isActive: true,
  createdAt: new Date(),
};

const user2: User = {
  id: 2,
  name: "Sandesh yadav",
  age: 20,
  email: "sandesh12@gmail.com",
  profileImage: "000000000.bhavesh.jpg",
  isActive: false,
  createdAt: new Date(),
};

console.log(user1);
console.log(user2);
