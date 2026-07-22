// Task 1: Employee Login System
let username = prompt("Enter Username:");
let password = prompt("Enter Password:");

if (username === "admin" && password === "12345") {
    console.log("Login Successful");
    alert("Login Successful");
} else {
    console.log("Invalid Username or Password");
    alert("Invalid Username or Password");
}

// Task 2: E-Commerce Discount
let amount = 6500;
let finalAmount;

if (amount >= 5000) {
    let discount = amount * 0.20;
    finalAmount = amount - discount;

    console.log("20% Discount Applied");
    console.log("Discount Amount: ₹" + discount);
    console.log("Final Amount: ₹" + finalAmount);
} else {
    finalAmount = amount;

    console.log("No Discount");
    console.log("Final Amount: ₹" + finalAmount);
}

// Task 3: ATM Withdrawal
let balance = 10000;
let withdraw = 4000;

if (withdraw <= balance) {
    balance -= withdraw;

    console.log("Transaction Successful");
    console.log("Withdrawn Amount: ₹" + withdraw);
    console.log("Remaining Balance: ₹" + balance);
} else {
    console.log("Insufficient Balance");
    console.log("Available Balance: ₹" + balance);
}

// Task 4: Student Grade System
let mark = Number(prompt("Enter Student Marks:"));

if (mark >= 90) {
    console.log("Grade A");
    alert("Grade A");
} 
else if (mark >= 80) {
    console.log("Grade B");
    alert("Grade B");
} 
else if (mark >= 70) {
    console.log("Grade C");
    alert("Grade C");
} 
else {
    console.log("Fail");
    alert("Fail");
}

// Task 5: Traffic Signal
let signal = prompt("Enter Signal Color (red, yellow, green):").toLowerCase();

switch (signal) {
    case "red":
        alert("Stop");
        console.log("Stop");
        break;

    case "yellow":
        alert("Ready");
        console.log("Ready");
        break;

    case "green":
        alert("Go");
        console.log("Go");
        break;

    default:
        alert("Invalid Signal");
        console.log("Invalid Signal");
}

// Task 6: Online Shopping Delivery Charge
let orderAmount = Number(prompt("Enter Order Amount:"));
let deliveryCharge;
let total;

if (orderAmount >= 1000) {
    deliveryCharge = 0;
    alert("Free Delivery");
} else {
    deliveryCharge = 80;
}

total = orderAmount + deliveryCharge;

console.log("Order Amount : ₹" + orderAmount);
console.log("Delivery : ₹" + deliveryCharge);
console.log("Total : ₹" + total);

alert(
    "Order Amount : ₹" + orderAmount +
    "\nDelivery : ₹" + deliveryCharge +
    "\nTotal : ₹" + total
);

// Task 7: User Age Verification
let age = Number(prompt("Enter your age:"));

if (age >= 18) {
    console.log("Eligible");
    alert("Eligible");
} else {
    console.log("Not Eligible");
    alert("Not Eligible");
}

// Task 8: Find Largest Among Three Numbers
let a = Number(prompt("Enter First Number:"));
let b = Number(prompt("Enter Second Number:"));
let c = Number(prompt("Enter Third Number:"));

if (a > b && a > c) {
    alert("Largest Number: " + a);
    console.log("Largest Number: " + a);
} else if (b > a && b > c) {
    alert("Largest Number: " + b);
    console.log("Largest Number: " + b);
} else {
    alert("Largest Number: " + c);
    console.log("Largest Number: " + c);
}

// Task 9: Mobile Password Verification
let pin = prompt("Enter your 4-digit PIN:");

if (pin.length === 4 && pin === "1234") {
    console.log("Login Success");
    alert("Login Success");
} else {
    console.log("Invalid PIN");
    alert("Invalid PIN");
}

// Task 10: Product Stock
let stock = Number(prompt("Enter Product Stock:"));

if (stock === 0) {
    console.log("Out of Stock");
    alert("Out of Stock");
} else {
    console.log("Available");
    alert("Available");
}

// Task 11: Employee Salary Bonus
let salary = 60000;
let bonus;

if (salary > 50000) {
    bonus = 10000;
    console.log("Bonus: ₹" + bonus);
}
else if (salary > 30000) {
    bonus = 5000;
    console.log("Bonus: ₹" + bonus);
}
else {
    bonus = 2000;
    console.log("Bonus: ₹" + bonus);
}

// Task 12: Electricity Bill
let units = Number(prompt("Enter Electricity Units:"));
let bill;

if (units <= 100) {
    bill = units * 2;
}
else if (units <= 200) {
    bill = units * 4;
}
else {
    bill = units * 6;
}

console.log("Units Consumed: " + units);
console.log("Total Electricity Bill: ₹" + bill);

alert(
    "Units Consumed: " + units +
    "\nTotal Electricity Bill: ₹" + bill
);

// Task 13: Movie Ticket Booking
let age = Number(prompt("Enter Your Age:"));
let ticketPrice;

if (age < 5) {
    ticketPrice = 0;
    alert("Ticket is Free");
    console.log("Ticket is Free");
}
else if (age <= 18) {
    ticketPrice = 100;
    alert("Ticket Price: ₹" + ticketPrice);
    console.log("Ticket Price: ₹" + ticketPrice);
}
else {
    ticketPrice = 200;
    alert("Ticket Price: ₹" + ticketPrice);
    console.log("Ticket Price: ₹" + ticketPrice);
}

// Task 14: Hospital Token System
let category = "Emergency";

switch (category) {
    case "Emergency":
        console.log("Token 1");
        break;

    case "Senior Citizen":
        console.log("Priority");
        break;

    case "Normal":
        console.log("Regular Queue");
        break;

    default:
        console.log("Invalid Category");
}

// Task 15: Company Attendance
let status = prompt("Enter Attendance Status (Present/Leave/Absent):");

switch (status) {
    case "Present":
        alert("Working");
        console.log("Working");
        break;

    case "Leave":
        alert("Leave Approved");
        console.log("Leave Approved");
        break;

    case "Absent":
        alert("Salary Deduction");
        console.log("Salary Deduction");
        break;

    default:
        alert("Invalid Attendance Status");
        console.log("Invalid Attendance Status");
}

// Task 16: Grocery Cart Total
let rice = 500;
let sugar = 300;
let oil = 250;

let total = rice + sugar + oil;
let discount;
let finalAmount;

if (total > 1000) {
    discount = total * 0.10;
    finalAmount = total - discount;

    console.log("10% Discount Applied");
    console.log("Discount Amount: ₹" + discount);
    console.log("Final Amount: ₹" + finalAmount);
}
else {
    finalAmount = total;

    console.log("No Discount");
    console.log("Final Amount: ₹" + finalAmount);
}

// Task 17: Array Task
let products = ["Laptop", "Mouse", "Keyboard", "Monitor"];

for (let i = 0; i < products.length; i++) {
    console.log((i + 1) + " " + products[i]);
}

// Task 18: Employee Database
let employee = {
    name: "Rahul",
    role: "Developer",
    salary: 50000
};

for (let key in employee) {
    console.log(employee[key]);
}

// Task 19: Type Casting
let num = Number("100");
let bool = Boolean("true");
let str = String(200);

console.log(num);
console.log(bool);
console.log(str);

// Task 20: Banking Menu
let choice = 1;
let balance = 5000;
let amount = 1000;

switch (choice) {
    case 1:
        balance += amount;
        console.log("Deposit Successful");
        console.log("Balance: ₹" + balance);
        break;

    case 2:
        if (amount <= balance) {
            balance -= amount;
            console.log("Withdrawal Successful");
            console.log("Balance: ₹" + balance);
        } else {
            console.log("Insufficient Balance");
        }
        break;

    case 3:
        console.log("Current Balance: ₹" + balance);
        break;

    case 4:
        console.log("Thank You for Banking");
        break;

    default:
        console.log("Invalid Choice");
}

//Mini Project (Interview Level) Employee Management System (Console)
let employees = [];
function addEmployee() {

    let employee = {
        id: employees.length + 1,
        name: prompt("Enter Employee Name:"),
        role: prompt("Enter Employee Role:"),
        salary: Number(prompt("Enter Employee Salary:")),
        attendance: prompt("Enter Attendance (Present/Absent):")
    };

    employees.push(employee);

    console.log("Employee Added Successfully");
}
function showEmployees() {

    if (employees.length === 0) {
        console.log("No Employees Found");
    } 
    else {

        for (let employee of employees) {

            console.log("------ Employee Details ------");

            for (let key in employee) {
                console.log(`${key}: ${employee[key]}`);
            }
        }
    }
}
function calculateBonus() {

    let id = Number(prompt("Enter Employee ID:"));

    for (let employee of employees) {

        if (employee.id === id) {

            let bonus;

            if (employee.salary > 50000) {
                bonus = 10000;
            }
            else if (employee.salary > 30000) {
                bonus = 5000;
            }
            else {
                bonus = 2000;
            }

            console.log(
                `Employee: ${employee.name}
Bonus: ₹${bonus}`
            );

            return;
        }
    }

    console.log("Employee Not Found");
}
function checkAttendance() {

    let id = Number(prompt("Enter Employee ID:"));

    for (let employee of employees) {

        if (employee.id === id) {

            if (employee.attendance === "Present") {
                console.log(
                    `${employee.name} is Present`
                );
            }
            else {
                console.log(
                    `${employee.name} is Absent`
                );
            }

            return;
        }
    }

    console.log("Employee Not Found");
}
function printSalary() {

    let id = Number(prompt("Enter Employee ID:"));

    for (let employee of employees) {

        if (employee.id === id) {

            console.log(
                `Employee Name: ${employee.name}
Salary: ₹${employee.salary}`
            );

            return;
        }
    }

    console.log("Employee Not Found");
}

let choice;

do {

    choice = Number(prompt(
`Employee Management System

1. Add Employee
2. Show Employee Details
3. Calculate Bonus
4. Check Attendance
5. Print Salary
6. Exit`
    ));

    switch(choice) {

        case 1:
            addEmployee();
            break;

        case 2:
            showEmployees();
            break;

        case 3:
            calculateBonus();
            break;

        case 4:
            checkAttendance();
            break;

        case 5:
            printSalary();
            break;

        case 6:
            console.log("Exiting System...");
            break;

        default:
            console.log("Invalid Choice");
    }

} while(choice !== 6);