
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



// Access Modifiers

class Bankaccount {
    public owner: string;
    private balance: number;
    protected accountType: string;

    constructor(owner:string, balance:number){
        this.owner = owner,
        this.balance = balance,
        this.accountType = "saving";
    }

    public getBalance(): number {
        return  this.balance
    }

}

const account = new Bankaccount("BHAVESH YADAV", 10000);


console.log(account.owner);
console.log(account.getBalance())





// inheritance
//A child class can inherit properties and methods from a parent class.
class Person {
    constructor(public name: string) {}

    introduce(): string {
       return `Hello I'am ${this.name}`
    }
}

class Admin extends Person {
  manageUser(): string{
    return "Admin can manage user"
  }
}

const admin = new Admin("Bhavesh")

console.log(admin.manageUser());
console.log(admin.introduce())






// Abstract Classes
// An abstract class provides a blueprint that other classes must follow.


abstract class Payment {
    abstract pay(amount: number): void;

    successMessage(): void{
        console.log("Your patment is created successfully...")
    }
}


class Esewapay extends Payment{
    pay(amount: number): void{
        console.log(`you pay. ${amount} using mobilebanking`)
    }
}

const paymentobj = new Esewapay()

 paymentobj.successMessage();
 paymentobj.pay(1000)

 //You cannot directly create an object of an abstract class.



 //----------------------------------
 //Implementing Interfaces
 //----------------------------------


 interface NotificationService{
    send(message: string): void ;
 }

 class EmailNotification implements NotificationService{
    send(message: string): void {
        console.log(`Email send ${message}`)
    }
 }

class SmsNotification implements NotificationService{
    send(message: string): void{
        console.log(`Sms send ${message}`)
    }
}
 
const email = new EmailNotification();
const sms = new SmsNotification();

email.send("Hello Bhavesh!");
sms.send("Your OTP is 1234");
