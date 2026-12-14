//Generic Identity

//Create a generic function that accepts any value and returns the same value without losing its type.

function acceptAnyValue<T>(item: T): T{
    return item
}

const number = acceptAnyValue(25);
const name = acceptAnyValue("Bhavesh Yadav");
const boolean = acceptAnyValue(true);

console.log(number);
console.log(name);
console.log(boolean);


//Create a function that accepts an array and returns its length.

function products<T>(arr: T[]): T | undefined{
    return arr[3];
}

const productlist = products(["laptop", "phone", "Tab", "Tablet"])
console.log(productlist)