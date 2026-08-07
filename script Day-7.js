//Task-1 Student Registration

let student = {
    name: "Akhil",
    age: 21,
    department: "Computer Science",
    courseFee: 25000
};

console.log("Student Name:", student.name);
console.log("Age:", student.age);
console.log("Department:", student.department);
console.log("Course Fee:", student.courseFee);

if (student.age >= 18) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}


//Task-2 Employee Salary Calculator

function calculateSalary(basicSalary, bonus, deduction) {
    let totalSalary = basicSalary + bonus - deduction;

    console.log("Basic Salary:", basicSalary);
    console.log("Bonus:", bonus);
    console.log("Deduction:", deduction);
    console.log("Total Salary:", totalSalary);
}

calculateSalary(30000, 5000, 2000);


//Task-3 Shopping Cart

let cart = ["Laptop", "Mouse", "Keyboard", "Headphone"];

cart.push("Monitor");
console.log("After Adding:", cart);

cart.pop();
console.log("After Removing Last Product:", cart);

console.log("Total Products:", cart.length);

console.log("First Product:", cart[0]);

console.log("Last Product:", cart[cart.length - 1]);


//Task-4 Login Validation

let storedUsername = "admin";
let storedPassword = "12345";

let username = "admin";
let password = "12345";

if (username === storedUsername && password === storedPassword) {
    console.log("Login Success");
} else {
    console.log("Invalid Username or Password");
}


//Task-5: Movie Ticket Booking

let age = 20;

let eligibility = age >= 18 ? "Eligible" : "Not Eligible";

console.log("Age:", age);
console.log("Result:", eligibility);


//Task-6 Employee Search (Array + Find)

let employees = [
    { name: "Arun", salary: 25000 },
    { name: "Kavin", salary: 40000 },
    { name: "Ravi", salary: 55000 }
];

let employee = employees.find(function(emp) {
    return emp.name === "Kavin";
});

console.log("Employee Details:");
console.log(employee);


//Task-7 Product Filter (Filter)

let products = [
    { name: "Mouse", price: 400 },
    { name: "Keyboard", price: 700 },
    { name: "Headphone", price: 450 },
    { name: "Monitor", price: 5000 }
];

let filteredProducts = products.filter(function(product) {
    return product.price < 500;
});

console.log("Products below ₹500:");
console.log(filteredProducts);


//Task-8 Student Marks (Map)

let marks = [45, 56, 67, 89];

let newMarks = marks.map(function(mark) {
    return mark + 5;
});

console.log("Original Marks:", marks);
console.log("New Marks:", newMarks);


//Task-9 Student Marks (Every)

let marks = [90, 85, 70, 65];

let result = marks.every(function(mark) {
    return mark > 50;
});

console.log("Every student scored above 50:", result);


//Task-10 OTP Generator (Math + String)

let otp = Math.floor(100000 + Math.random() * 900000);

let otpString = otp.toString();

console.log("Your OTP is:", otpString);


//Task-11 Password Strength Checker (String)

let password = "Abc@1234";

let hasMinimumLength = password.length >= 8;
let hasNumber = /[0-9]/.test(password);
let hasUppercase = /[A-Z]/.test(password);
let hasSpecialCharacter = /[@#$%^&*!]/.test(password);

if (hasMinimumLength && hasNumber && hasUppercase && hasSpecialCharacter) {
    console.log("Strong Password");
} else {
    console.log("Weak Password");
}


//Task-12 Product Search (Includes)

let products = ["Laptop", "Mobile", "Watch", "Camera"];

let searchProduct = "Mobile";

if (products.includes(searchProduct)) {
    console.log("Available");
} else {
    console.log("Not Available");
}


//Task-13 Current Digital Clock (Date + SetInterval)

function displayClock() {

    let currentTime = new Date();

    let hours = currentTime.getHours();
    let minutes = currentTime.getMinutes();
    let seconds = currentTime.getSeconds();

    let ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;

    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    console.log(`${hours}:${minutes}:${seconds} ${ampm}`);
}

setInterval(displayClock, 1000);

displayClock();


//Task-14 Countdown Timer

let count = 10;

let timer = setInterval(function() {

    console.log(count);

    count--;

    if (count < 0) {
        clearInterval(timer);
        console.log("Countdown Completed");
    }

}, 1000);


//Task-15 Fake API Product Viewer (Fetch API)

let apiURL = "https://fakestoreapi.com/products";

fetch(apiURL)
    .then(function(response) {
        return response.json();
    })
    .then(function(products) {

        products.forEach(function(product) {

            console.log("Product Image:", product.image);
            console.log("Product Name:", product.title);
            console.log("Price: ₹", product.price);
            console.log("-------------------------");

        });

    })
    .catch(function(error) {
        console.log("Error fetching products:", error);
    });


//Task-16 Employee Dashboard

let employees = [
    { name: "Arun", salary: 25000 },
    { name: "Kavin", salary: 40000 },
    { name: "Ravi", salary: 55000 },
    { name: "Suresh", salary: 35000 }
];

let totalSalary = employees.reduce(function(total, employee) {
    return total + employee.salary;
}, 0);

let averageSalary = totalSalary / employees.length;

let highestSalary = employees.reduce(function(highest, employee) {
    return employee.salary > highest ? employee.salary : highest;
}, 0);

console.log("Total Salary:", totalSalary);
console.log("Average Salary:", averageSalary);
console.log("Highest Salary:", highestSalary);


//Task-17 Online Food Order

let menu = ["Pizza", "Burger", "Shawarma", "Fries"];

let order = [];

order.push("Pizza");
order.push("Burger");
order.push("Fries");

console.log("Order Items After Adding:", order);

order.pop();

console.log("Order Items After Removing:", order);

console.log("Total Items:", order.length);

console.log("------ Food Bill ------");

order.forEach(function(item, index) {
    console.log((index + 1) + ". " + item);
});

console.log("-----------------------");
console.log("Total Items Ordered:", order.length);


//Task-18 Bank Account

let account = {
    accountHolder: "Akhil",
    balance: 10000,

    deposit: function(amount) {
        this.balance += amount;
        console.log("Deposited Amount: ₹" + amount);
    },

    withdraw: function(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log("Withdrawn Amount: ₹" + amount);
        } else {
            console.log("Insufficient Balance");
        }
    },

    checkBalance: function() {
        console.log("Current Balance: ₹" + this.balance);
    }
};

console.log("Account Holder:", account.accountHolder);

account.checkBalance();

account.deposit(5000);

account.checkBalance();

account.withdraw(3000);

account.checkBalance();


//Task-19 To-Do List

let tasks = [];

function addTask(task) {
    tasks.push(task);
    console.log("Task Added:", task);
}

function deleteTask(index) {
    tasks.splice(index, 1);
    console.log("Task Deleted");
}

function updateTask(index, newTask) {
    tasks[index] = newTask;
    console.log("Task Updated");
}

function showTasks() {
    console.log("------ To-Do List ------");

    tasks.forEach(function(task, index) {
        console.log((index + 1) + ". " + task);
    });

    console.log("------------------------");
}

addTask("Learn JavaScript");
addTask("Practice Arrays");
addTask("Complete Projects");

showTasks();

updateTask(1, "Practice Objects");

showTasks();

deleteTask(0);

showTasks();


//Task-20 Mini E-Commerce Product Management

let products = [];

function addProduct(product) {
    products.push(product);
    console.log("Product Added:", product.name);
}

function searchProduct(productName) {

    let product = products.find(function(item) {
        return item.name === productName;
    });

    if (product) {
        console.log("Product Found:");
        console.log(product);
    } else {
        console.log("Product Not Found");
    }
}

function filterByCategory(category) {

    let filteredProducts = products.filter(function(product) {
        return product.category === category;
    });

    console.log("Products in Category:", category);
    console.log(filteredProducts);
}

function totalStock() {

    let stock = products.reduce(function(total, product) {
        return total + product.stock;
    }, 0);

    console.log("Total Stock:", stock);
}

function inventoryValue() {

    let value = products.reduce(function(total, product) {
        return total + (product.price * product.stock);
    }, 0);

    console.log("Total Inventory Value: ₹" + value);
}

let product1 = {
    name: "Laptop",
    price: 50000,
    category: "Electronics",
    stock: 5
};

let product2 = {
    name: "Mobile",
    price: 20000,
    category: "Electronics",
    stock: 10
};

let product3 = {
    name: "Shoes",
    price: 3000,
    category: "Fashion",
    stock: 15
};

addProduct(product1);
addProduct(product2);
addProduct(product3);

searchProduct("Mobile");

filterByCategory("Electronics");


totalStock();

inventoryValue();


