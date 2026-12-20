//  assignments

// 1. Create a BankAccount class.
// 2. Add private balance and public deposit/withdraw methods.
// 3. Create a Person class and an Employee class using inheritance.
// 4. Create an abstract Payment class.
// 5. Implement EsewaPayment and StripePayment.
// 6. Create a notification interface and implement it with two classes.


// ==========================================
// 1 & 2 BankAccount Class
// ==========================================

class  BankAccount  {
    private balance: number 

    constructor(initialBalance: number = 0){
        this.balance = initialBalance
    }

    public deposit(amount: number){
        if(amount <= 0){
            console.log("Deposit amount mist be positive");
            return
        }

         this.balance += amount;
         console.log(`Deposit ${amount}`)
    }


    public withdrow(amount: number): void {
        if(amount <= 0){
            console.log("Withdrow amount must be positive");
            return
        }

        if(amount > this.balance){
            console.log("Insufficent balance")
        }
        
         this.balance -= amount
         console.log(`Withrow ${amount}`)

    }

    public getBalance(): number {
        return this.balance
    }
}

const account = new BankAccount(20000)

account.deposit(5000);
account.withdrow(2000)


// ==========================================
// 3. Person and Employee Classes (Inheritance)
// ==========================================

class Person{
    constructor(
        public name: string,
        public age : number
    ) {}


    introduce(): void {
        console.log(`My name is ${this.name}. I am ${this.age} years old`)
    }
}

class Employee extends Person {
    constructor(
        name: string,
        age: number,
        public positon: string,
        public salary: number
    ) {
        super(name, age)
    }

    showEmployeeDetail(): void{
        console.log(`My name is ${this.name}`)
        console.log(`I am ${this.age} Years old`)
        console.log(`Positon ${this.positon}`)
        console.log(`Salary ${this.salary}`)
    }
}

const employee = new Employee("Bhavesh", 300 , "Developer", 50000000)

employee.introduce();
employee.showEmployeeDetail();



// ==========================================
// 4 & 5. Abstract Payment Class
// ==========================================

abstract class Payment {
    constructor(protected amount: number) {}

    abstract processPayment(): void;

    showAmount(): void {
        console.log(`Payment Amount: ${this.amount}`);
    }
}

// Esewa Payment
class EsewaPayment extends Payment {
    processPayment(): void {
        console.log(`Rs. ${this.amount} paid successfully through eSewa.`);
    }
}

// Stripe Payment
class StripePayment extends Payment {
    processPayment(): void {
        console.log(`$${this.amount} paid successfully through Stripe.`);
    }
}

// Testing Payment Classes
const esewa = new EsewaPayment(1500);
esewa.showAmount();
esewa.processPayment();

const stripe = new StripePayment(100);
stripe.showAmount();
stripe.processPayment();


// ==========================================
// 6. Notification Interface
// ==========================================

interface Notification {
    send(message: string): void;
}

// Email Notification
class EmailNotification implements Notification {
    send(message: string): void {
        console.log(`Email Notification: ${message}`);
    }
}

// SMS Notification
class SMSNotification implements Notification {
    send(message: string): void {
        console.log(`SMS Notification: ${message}`);
    }
}

// Testing Notification Classes
const email = new EmailNotification();
email.send("Welcome to our application!");

const sms = new SMSNotification();
sms.send("Your verification code is 123456.");