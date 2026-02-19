let person = {
    name: "Ana",
    lastname: "Zuquila",
    age:"20"
}
/*
console.log(person.name);
console.log(person.lastname);
console.log(person.age);
*/
person["age"] = 21;

const students = [
    {name: "Sergio", age:21},
    {name: "Julian", age:20},
    {name: "Laura", age:19},
    {name: "Memo Albert", age:25}
];

students.forEach(student=>{
    console.log(student.name);
});
