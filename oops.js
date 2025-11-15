class person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    greet() {
        console.log(`hello, i am ${this.name} and i am ${this.age} years old`);
    }
}


const vipul = new person("vipul", 22)
const rahul = new person("rahul", 21)

vipul.greet();
