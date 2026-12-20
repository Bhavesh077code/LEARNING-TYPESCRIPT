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