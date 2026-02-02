// EXE 1
let car = {
    brand : 'toyota',
    model : 'aqua',
    year : 2012

};
for (let keys in car){
    console.log(car[keys])
};

// EXE 2
car.color = 'red';
car.year = 2020;
delete car.model;

console.log(car);

// EXE 3
const user = {
  username: "faisal123",
  email: "faisal@gmail.com"
};

console.log(user.username);
console.log(user['email']);
let userName = user.username;
console.log(userName);

// EXE 4
const person = {
    name : 'Faisal',
    age : 50,
    introduce () {
        return `Hi, my name is ${this.name} and i am ${this.age} year old.`
    }
};

console.log(person.introduce());

// EXE 5
let calculator = {    
    add (a, b) {
        return Number( a + b)
    },
    subtract (a, b) {
        return a - b;
    },
    multiply (a, b) {
        return a * b;
    },
    divide (a, b) {
        return a / b;
    },
}

console.log(calculator.add(10, 10));
console.log(calculator.subtract(15, 10));
console.log(calculator.multiply(10, 10));
console.log(calculator.divide(30, 15));

/// EXE 6

const scores = {
  math: 80,
  english: 75,
  science: 90
};

// EXE 7
for(let keys in scores) {
    console.log(`${keys} : ${scores[keys]}`)
}
for(let keys in scores) {
    console.log(`${keys} `)
}
for(let keys in scores) {
    console.log(`${scores[keys]}`)
}

let allEntries = Object.entries(scores);

console.log(allEntries)

// LEVEL 4 EXERCISE 8 CHECK THIS ONE COMPLETELY MY OWN LOGIC GIVE YOUR REVIEW FOR THIS ONE SPECIALLY.

let student = {
  name: "Faisal",
  grades: {
    math: 85,
    science: 90
  }
}

let studentEntries = Object.entries(student);


for (let i = 1; i < studentEntries.length; i ++ ) { 
    
    if (studentEntries[i][1].science !== undefined){
        console.log(studentEntries[i][1].science);
    }  
    if (studentEntries[i][1].math !== undefined){
        studentEntries[i][1].math = 100;
        console.log(studentEntries[i][1].math);
    }
    if (studentEntries[i][1].english === undefined) {
        studentEntries[i][1].english = 90,
        console.log(studentEntries[i][1]);
    
    }    
}

//////////////////////////////////////////////////////////

// LEVEL 5 Mini Logic Challenges

let account = {
    owner : 'Faisal',
    balance : 100,
    deposit (amount) {
        return this.balance += amount; 
    },
    withdraw (amount) {
        return this.balance -= amount;
    },
    checkBalnce () {
        console.log(this.balance);
    }
};
account.deposit(200);
account.checkBalnce();
account.withdraw(50);
account.checkBalnce();

///////////////////////////////////////////////
// exercise 10
const product = {
  name: "Laptop",
  price: 120000,
  brand: "Dell"
};

let {name, price} = product;
console.log(name, price);
///
/////////////////////////////////////////////////////////////////////

let todoApp = {
    todos: [],

    addTodo(task) {
        if (!task) return;
        this.todos.push(task);
    },

    removeTodo(index) {
        if (index < 1 || index > this.todos.length) {
            console.log("Invalid index");
            return;
        }
        this.todos.splice(index - 1, 1);
    },

    listTodos() {
        if (this.todos.length === 0) {
            console.log("No todos yet");
            return;
        }

        this.todos.forEach((todo, index) => {
            console.log(`${index + 1}. ${todo}`);
        });
    }
};
