

interface apiResponse<T> {
    success: boolean,
    message: string,
    data: T
}

interface user {
    id: number,
    name: string,
    email: string
}

interface product {
    id: number,
    name: string,
    price: number
}


function apiResponseHandler<T>(message: string, data: T): apiResponse<T> {
    return {
        success: true,
        message,
        data
    };
}


const userResponse = apiResponseHandler<user>("User fetched successfully", {
    id: 1,
    name: "John Doe",
    email: "bhavesh12@gmail.com",
});

const productResponse = apiResponseHandler<product>("Product fetched successfully", {
    id: 101,
    name: "Mechanical Keyboard",
    price: 2500,
});

console.log(userResponse);
console.log(productResponse)






//7. Generics in TypeScript
// Generics allow you to create reusable functions, classes and interfaces that work with different data types while maintaining type safety.
function identity<T>(value: T): T {
    return value;
}

const username = identity<string>("Alex");

const age = identity<number>(25);

const isActive = identity<boolean>(true);

const userDetails = identity<{ name: string; age: number }>({ name: "John", age: 30 });

const successresponse = identity<{ success: boolean; message: string }>({
    success: true,
    message: "User fetched successfully",
})

console.log(username); // Output: Alex
console.log(age); // Output: 25
console.log(isActive); // Output: true
console.log(userDetails); // Output: { name: "John", age: 30 }
console.log(successresponse); // Output: { success: true, message: "User fetched successfully" }