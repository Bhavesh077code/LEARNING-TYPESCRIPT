
//
class User {
    name: string;
    email: string;

    constructor(name:string, email:string) {
        this.name = name,
        this.email = email
    }

    introduce(): string{
        return `My name is ${this.name}`
    }

    introduce1(): string{
        return `${this.email}`
    }
}


const user1 = new User("Bhavesh", "bhavesh12@gmail.com")

console.log(user1.introduce())
console.log(user1.introduce1())