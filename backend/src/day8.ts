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

console.log(user1)