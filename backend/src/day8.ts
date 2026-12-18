// Required
//Required make every property mandatory

interface User {
    id: number,
    name: string,
    address?: string
}

type userData = Required<User>

const user1 : userData ={
    id: 1,
    name: "Bhavesh Yadav",
    address: "Lahan",
    email: "Bhavesh12@gmail.com",
    password: "Bhavesh0537"

}

console.log(user1);





//Withou Required
//not mandatory not need to print optional property
interface  Product {
    id: number,
    productName: string,
    description?: string
}

const productDetail: Product = {
     id:4,
     productName: "Laptop"
}

console.log(productDetail)


//-------------------------------------------
//PICK
//-------------------------------------------

//Pick select the specific properties from an existing type

interface User {
    id: number,
    email: string,
    name: string,
    password: string
}

type publicDetail = Pick<User , "id" | "name" | "email" | "password" >

//OMIT
//Omit removes selected properties.
//type SafeUser = Omit<User, "password">;

const userDetail : publicDetail = {
    id: 4,
    name: "Bhavesh Yadav",
    email: "bhavesh60@gmail.com",
    password: "bhavesh",
}


console.log(userDetail)



//Useful when sending user information to the frontend without exposing passwords.


          //TODAY ASSIGNMENTS
// 1. Create a User interface with 6 properties.
// 2. Create UpdateUser using Partial.
// 3. Create PublicUser using Pick.
// 4. Create SafeUser using Omit.
// 5. Create CompleteUser using Required.
// 6. Create a Record for user roles and their permissions.



interface Man {
    id: number;
    name: string;
    email: string;
    password: string;
    age?: number;
    address?: string;
}

 
type manDetail = Partial<Man>

const printMan: manDetail ={
    id: 1,
    name: "Bhavesh yadav",
    email: "Bhavesh59@gmail.com",
    password: "Bhavesh12345",
    age: 25,
    address: "Kathmandu"
}

console.log(printMan)


//PICK

type publicUser = Pick<Man , "id" | "name" | "email" | "age" | "address" >

const PublicUsers: publicUser ={
    id:6,
    name: "Bhavesh yadav",
    email: "bhavesh43@gmail.com",
    age: 23,
    address:"Kathmandu"
}

console.log("PublicUser", PublicUsers)

//OMIT


type safeUser = Omit<Man , "password" >

const safeUsers : safeUser ={
    id:3,
    name: "Bhavesh yadav",
    email: "bhavesh35@gmail.com",
    address: "Kathmandu",
    age: 23
}

console.log(safeUsers)

//REQUIRE 

type RequireUser = Required<Man>

const requireUsers: RequireUser ={
    id: 9,
    name: "Bhavesh Yadav",
    email: "bhavesh4@gmail.com",
    address: "Sirah",
    age: 30,
    password: "Bhavesh12345"
}


console.log(requireUsers)


type userRole = "admin" | "user" | "manager"

const permission :  Record<userRole, boolean> = {
    admin: true,
    user: false,
    manager: true
}

console.log(permission)