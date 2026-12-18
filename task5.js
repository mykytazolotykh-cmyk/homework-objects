const users = [
    { name: "Іван", email: "ivan@example.com", age: 20 },
    { name: "Олена", email: "olena@example.com", age: 22 },
    { name: "Максим", email: "maksym@example.com", age: 19 }
];

for (const { name, email, age } of users) {
    console.log(`Ім'я: ${name}, Email: ${email}, Вік: ${age}`);
}