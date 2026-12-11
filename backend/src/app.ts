let username: string = "Alex";

let age: number = 25;

let isActive: boolean = true;


console.log(username)
console.log(age)
console.log(isActive)


function greet(student: string): string {
    return `Hello ${student} welcome to codebyb`
}

const name: string = "Bhavesh"
console.log(greet(name))


const users: {
    id: number;
    name: string;
    email: string;
}[] = [
    {
        id: 1,
        name: "Alex",
        email: "alex@example.com"
    },
    {
        id: 2,
        name: "John",
        email: "john@example.com"
    },
    
];

console.log(users)




const user: {
    id: number,
     name: string,
     age: number,
     isAdmin: boolean
} = {
    id: 60,
    name: "Bhavesh Yadav",
    age: 20,
    isAdmin: true
}

console.log(user)



function add(a:number , b:number): number    {
    return a+b;
} 


console.log(add(300, 500))



let data: unknown = "Bhavesh";

if (typeof data === "string") {
    console.log(data.toUpperCase());
}


const userInfo : {
    id: number,
    name: string,
    email: string,
     age: number,
     isActive: boolean,
     skills: string[]
} = {
    id: 1,
    name: "Bhavesh Yadav",
    email: "Bhaveshy12@gmail.com",
     age: 20,
     isActive: true,
     skills: ["programming", "Typescript"]
}

console.log(userInfo)

