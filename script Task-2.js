// Task 1 - Employee Profile
let employeeName = "Akhil";
let employeeId = 101;
let department = "Software Development";
let salary = 50000;
let isPermanent = true;

console.log("Employee Name:", employeeName);
console.log("Employee ID:", employeeId);
console.log("Department:", department);
console.log("Salary:", salary);
console.log("Is Permanent:", isPermanent);

// Task 2 - Student Details
let student = {
    name: "Akhil",
    age: 24,
    course: "JavaScript",
    college: "ABC College",
    passed: true
};

console.log("Student Name:", student.name);
console.log("Course:", student.course);
console.log("Passed Status:", student.passed);

// Task 3 - Shopping Cart
let shoppingCart = ["Milk", "Rice", "Oil", "Sugar", "Soap"];

console.log("First Product:", shoppingCart[0]);
console.log("Third Product:", shoppingCart[2]);
console.log("Last Product:", shoppingCart[shoppingCart.length - 1]);
console.log("Total Products:", shoppingCart.length);

// Task 4 - Company Employee Database
let employee = {
    name: "Akhil",
    designation: "Software Developer",
    salary: 60000,
    skills: ["HTML", "CSS", "JavaScript", "React"]
};

console.log("Employee Name:", employee.name);
console.log("Designation:", employee.designation);
console.log("Second Skill:", employee.skills[1]);

// Task 5 - Salary Calculation
let basicSalary = 25000;
let bonus = 5000;

let totalSalary = basicSalary + bonus;

console.log("Basic Salary:", basicSalary);
console.log("Bonus:", bonus);
console.log("Total Salary:", totalSalary);

// Task 6 - GST Calculator
let productPrice = 4500;
let gstPercentage = 18;

let gstAmount = (productPrice * gstPercentage) / 100;

let finalAmount = productPrice + gstAmount;

console.log("Product Price:", productPrice);
console.log("GST Percentage:", gstPercentage + "%");
console.log("GST Amount:", gstAmount);
console.log("Final Amount:", finalAmount);

// Task 7 - Even or Odd
let number = 25;

let result = (number % 2 === 0) ? "Even Number" : "Odd Number";

console.log(result);

// Task 8 - Login System
let username = "admin";
let password = "12345";

if (username === "admin" && password === "12345") {
    console.log("Login Success");
} else {
    console.log("Invalid Credentials");
}

// Task 9 - Voting Eligibility
let age = 22;

let result = (age >= 18) ? "Eligible for Vote" : "Not Eligible";

console.log(result);

// Task 10 - EMI Eligibility
let salary = 40000;
let experience = 3; // in years

if (salary > 30000 && experience >= 2) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}

// Task 11 - Product Discount
let price = 5000;
let discount = 10;

let discountAmount = (price * discount) / 100;

let finalPrice = price - discountAmount;

console.log("Product Price:", price);
console.log("Discount Percentage:", discount + "%");
console.log("Discount Amount:", discountAmount);
console.log("Final Price:", finalPrice);

// Task 12 - User Registration
let name = "Akhil";
let email = "akhil@gmail.com";
let phone = "9876543210";
let city = "Hyderabad";

console.log("----- User Details -----");
console.log("Name :", name);
console.log("Email :", email);
console.log("Phone :", phone);
console.log("City :", city);

// Task 13 - Social Media Profile
let profile = {
    username: "Akhil_Dev",
    followers: 5000,
    following: 300,
    posts: 120,
    verified: true
};

console.log("Username:", profile.username);
console.log("Followers:", profile.followers);
console.log("Verified Status:", profile.verified);

// Task 14 - Restaurant Menu
let menu = ["Idli", "Dosa", "Poori", "Meals", "Parotta"];

console.log("Second Item:", menu[1]);
console.log("Fourth Item:", menu[3]);
console.log("Last Item:", menu[menu.length - 1]);

// Task 15 - Banking System
let accountBalance = 25000;
let withdraw = 8000;

let remainingBalance = accountBalance - withdraw;

console.log("Account Balance:", accountBalance);
console.log("Withdraw Amount:", withdraw);
console.log("Remaining Balance:", remainingBalance);

// Task 16 - Mobile Store
let mobilePrice = 25000;
let exchange = 5000;
let coupon = 2000;

let finalAmount = mobilePrice - exchange - coupon;

console.log("Mobile Price:", mobilePrice);
console.log("Exchange Discount:", exchange);
console.log("Coupon Discount:", coupon);
console.log("Final Amount:", finalAmount);

// Task 17 - Employee Promotion
let experience = 5;
let performance = true;

if (experience >= 5 && performance == true) {
    console.log("Promotion Approved");
} else {
    console.log("Promotion Pending");
}

// Task 18 - Movie Ticket
let ticketPrice = 180;
let people = 5;

let totalAmount = ticketPrice * people;

console.log("Ticket Price:", ticketPrice);
console.log("Number of People:", people);
console.log("Total Amount:", totalAmount);

// Task 19 - Weather App
let temperature = 38;

let weatherStatus = (temperature > 35) ? "Hot Day" : "Normal Weather";

console.log(weatherStatus);

// Task 20 - Mini HR Management
let employee = {
    empCode: "1",
    name: "Akhil",
    department: "Frontend",
    designation: "Associate Software Engineer",
    salary: 50000,
    skills: ["HTML", "CSS", "JavaScript", "React"],
    permanent: true
};

console.log("Employee Code:", employee.empCode);
console.log("Employee Name:", employee.name);
console.log("Department:", employee.department);
console.log("Salary:", employee.salary);
console.log("Last Skill:", employee.skills[employee.skills.length - 1]);
console.log("Permanent Status:", employee.permanent);