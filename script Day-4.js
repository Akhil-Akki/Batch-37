// Task 1: Student Registration Form

let studentName = "Akhil";
let age = 21;
let department = "Computer Science";
let cgpa = 9.5;

console.log("Student Name:", studentName);
console.log("Age:", age);
console.log("Department:", department);
console.log("CGPA:", cgpa);

// Task 2: Employee Details

let employee = {
    employeeId: "EMP101",
    employeeName: "Akhil",
    department: "IT",
    salary: 50000
};

console.log("Employee Name:", employee.employeeName);
console.log("Salary:", employee.salary);

// Task 3: Shopping Cart

let products = ["Laptop", "Mouse", "Keyboard", "Monitor", "Headset"];

console.log("First Product:", products[0]);
console.log("Last Product:", products[products.length - 1]);
console.log("Total Number of Products:", products.length);

// Task 4: Student Marks

let English = 100;
let Maths = 92;
let Science = 98;
let Social = 99;
let Computer = 95;

let total = English + Maths + Science + Social + Computer;
let average = total / 5;

console.log("Total Marks:", total);
console.log("Average Marks:", average);

// Task 5: Age Checker

let age = 20;

if (age >= 18) {
    console.log("Eligible to Vote");
} else {
    console.log("Not Eligible");
}

// Task 6: Login System

let username = "admin";
let password = "12345";

if (username === "admin" && password === "12345") {
    console.log("Login Successful");
} else {
    console.log("Invalid Username or Password");
}

// Task 7: Calculator

let num1 = 20;
let num2 = 5;

let addition = num1 + num2;
let subtraction = num1 - num2;
let multiplication = num1 * num2;
let division = num1 / num2;
let modulus = num1 % num2;

console.log("Addition:", addition);
console.log("Subtraction:", subtraction);
console.log("Multiplication:", multiplication);
console.log("Division:", division);
console.log("Modulus:", modulus);

// Task 8: Electricity Bill

let customerName = "Akhil";
let unitsConsumed = 150;
let billAmount;

if (unitsConsumed <= 100) {
    billAmount = unitsConsumed * 2;
} else if (unitsConsumed <= 200) {
    billAmount = unitsConsumed * 4;
} else {
    billAmount = unitsConsumed * 6;
}

console.log("Customer Name:", customerName);
console.log("Units Consumed:", unitsConsumed);
console.log("Bill Amount: ₹" + billAmount);

// Task 9: Employee Salary

let basicSalary = 50000;
let bonus = 10000;

let grossSalary = basicSalary + bonus;

console.log("Basic Salary: ₹" + basicSalary);
console.log("Bonus: ₹" + bonus);
console.log("Gross Salary: ₹" + grossSalary);

// Task 10: Movie Ticket Price

let ticketPrice = 200;
let numberOfTickets = 4;

let totalAmount = ticketPrice * numberOfTickets;

console.log("----- Movie Ticket Bill -----");
console.log("Ticket Price: ₹" + ticketPrice);
console.log("Number of Tickets:", numberOfTickets);
console.log("Total Amount: ₹" + totalAmount);

// Task 11: Product Discount

let productName = "Laptop";
let price = 60000;
let discount;
let finalPrice;

if (price > 30000) {
    discount = price * 0.20; // 20% discount
} else {
    discount = price * 0.10; // 10% discount
}

finalPrice = price - discount;

console.log("Product Name:", productName);
console.log("Original Price: ₹" + price);
console.log("Discount: ₹" + discount);
console.log("Final Price: ₹" + finalPrice);

// Task 12: Function Practice
function studentDetails(name, department, cgpa) {
    console.log("Student Name:", name);
    console.log("Department:", department);
    console.log("CGPA:", cgpa);
}

studentDetails("Akhil", "Computer Science", 9.5);

// Task 13: Bank Balance

let accountHolder = "Akhil";
let currentBalance = 500000;
let withdrawAmount = 10000;

let remainingBalance = currentBalance - withdrawAmount;

console.log("Account Holder:", accountHolder);
console.log("Current Balance: ₹" + currentBalance);
console.log("Withdraw Amount: ₹" + withdrawAmount);
console.log("Remaining Balance: ₹" + remainingBalance);

// Task 14: Mobile Recharge

let mobileNumber = "9888640222";
let rechargeAmount = 999;

console.log("Mobile Recharge Details");
console.log("-----------------------");
console.log("Mobile Number:", mobileNumber);
console.log("Recharge Amount: ₹" + rechargeAmount);
console.log("Recharge Successful");

// Task 15: Restaurant Bill

let foodName = "Pizza";
let quantity = 3;
let price = 250;

let totalBill = quantity * price;

console.log("----- Restaurant Invoice -----");
console.log("Food Name:", foodName);
console.log("Quantity:", quantity);
console.log("Price per Item: ₹" + price);
console.log("Total Bill: ₹" + totalBill);

// Mini Project: Employee Management System
function addEmployee() {
    let employee = {
        empId: "EMP1001",
        empName: "Akhil",
        department: "Frontend Development",
        salary: 100000,
        experience: 3,
        skills: ["HTML", "CSS", "JavaScript", "React"]
    };

    return employee;
}
function displayEmployee(employee) {
    console.log("----- Employee Details -----");
    console.log("Employee ID:", employee.empId);
    console.log("Employee Name:", employee.empName);
    console.log("Department:", employee.department);
    console.log("Salary: ₹" + employee.salary);
    console.log("Experience:", employee.experience + " Years");
    console.log("Skills:", employee.skills);
}
function calculateSalary(employee) {
    let bonus = 5000;
    let totalSalary = employee.salary + bonus;

    console.log("Basic Salary: ₹" + employee.salary);
    console.log("Bonus: ₹" + bonus);
    console.log("Total Salary: ₹" + totalSalary);
}
function checkExperience(employee) {
    if (employee.experience >= 5) {
        console.log("Experience Level: Senior Employee");
    } else if (employee.experience >= 2) {
        console.log("Experience Level: Experienced Employee");
    } else {
        console.log("Experience Level: Fresher");
    }
}

let employeeDetails = addEmployee();

displayEmployee(employeeDetails);

calculateSalary(employeeDetails);

checkExperience(employeeDetails);