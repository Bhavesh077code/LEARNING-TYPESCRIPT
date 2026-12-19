// keyof, typeof and Indexed Access Types

//-------------------------
           //keyof
//-------------------------
function getValue<T, K extends keyof T>(
    object: T,
    key: K
): T[K] {
    return object [key]
}


const student = {
  id:1,
  name: "Bhavesh yadav",
  age: 24
}


const studentName = getValue(student, "name");
const studentAge = getValue(student, "age")
const studentId = getValue(student, "id")


console.log(studentId)
console.log(studentName)
console.log(studentAge)



//-------------------------------
//typeof
//-------------------------------

