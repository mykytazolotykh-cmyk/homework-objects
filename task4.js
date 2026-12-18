const person = {
    firstName: "Марія",
    lastName: "Коваленко",
    age: 25
};

person.email = "maria.kovalenko@example.com";
delete person.age;

console.log(person);