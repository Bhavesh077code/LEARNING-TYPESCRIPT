interface User {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

const users: User[] = [
    {
        id: 1,
        name: "Alex",
        email: "alex@gmail.com",
        isActive: true
    },
    {
        id: 2,
        name: "John",
        email: "john@gmail.com",
        isActive: false
    }
];

function getUsers(): User[] {
    return users;
}

function getUserById(id: number): User | undefined {
    return users.find(user => user.id === id);
}

function getActiveUsers(): User[] {
    return users.filter(user => user.isActive);
}

console.log(getUsers());
console.log(getUserById(1));
console.log(getActiveUsers());