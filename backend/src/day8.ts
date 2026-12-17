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
    address: "Lahan"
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

type publicDetail = Pick<User , "id" | "name" | "email" >

const userDetail : publicDetail = {
    id: 4,
    name: "Bhavesh Yadav",
    email: "bhavesh60@gmail.com"
}

console.log(userDetail)