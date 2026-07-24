function User(name, age) {
    this.name = name;
    this.age = age;
}

// Shared method
User.prototype.greet = function () {
    console.log(`Hello, my name is ${this.name}`);
};

User.prototype.isAdult = function () {
    if (this.age >= 18) {
        console.log(`${this.name} is an adult`);
    } else {
        console.log(`${this.name} is not an adult`);
    }
};

const user1 = new User("Varshini", 21);
const user2 = new User("John", 16);

user1.greet();
user2.greet();

user1.isAdult();
user2.isAdult();

console.log(user1.greet === user2.greet);