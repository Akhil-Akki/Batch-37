// Task -1 Library Book Return Tracker

let book = {
    bookId: "BK101",
    bookName: "JavaScript Basics",
    studentName: "Akhil"
};

let issueDate = new Date("2026-08-01");

let returnDate = new Date("2026-08-12");

let allowedDays = 7;

let difference = returnDate - issueDate;
let borrowedDays = difference / (1000 * 60 * 60 * 24);

let lateDays = borrowedDays - allowedDays;

if (lateDays < 0) {
    lateDays = 0;
}

let fine = lateDays * 10;

console.log("========== Library Book Return Tracker ==========");
console.log("Book ID        :", book.bookId);
console.log("Book Name      :", book.bookName);
console.log("Student Name   :", book.studentName);
console.log("Issue Date     :", issueDate.toDateString());
console.log("Return Date    :", returnDate.toDateString());
console.log("Borrowed Days  :", borrowedDays);
console.log("Late Days      :", lateDays);
console.log("Fine Amount    : ₹" + fine);

if (fine > 0) {
    console.log("Status         : Returned Late");
} else {
    console.log("Status         : Returned On Time");
}


// Task -2 Online Event Registration System

let event = {
    eventId: "EVT101",
    eventName: "JavaScript Workshop",
    organizer: "Stackly Academy"
};

let participant = {
    name: "Akhil",
    email: "akhil@gmail.com"
};

let today = new Date();

let lastDate = new Date("2026-08-15");

let eventDate = new Date("2026-08-20");

let timeDifference = eventDate - today;
let daysLeft = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));

console.log("========== Event Registration ==========");
console.log("Event ID           :", event.eventId);
console.log("Event Name         :", event.eventName);
console.log("Organizer          :", event.organizer);

console.log("\nParticipant Name   :", participant.name);
console.log("Email              :", participant.email);

console.log("\nToday's Date       :", today.toDateString());
console.log("Registration Ends  :", lastDate.toDateString());
console.log("Event Date         :", eventDate.toDateString());

if (today <= lastDate) {
    console.log("\nRegistration Status: Open");
} else {
    console.log("\nRegistration Status: Closed");
}

if (daysLeft > 0) {
    console.log("Days Left for Event:", daysLeft);
} else if (daysLeft === 0) {
    console.log("Event Status       : Today");
} else {
    console.log("Event Status       : Event Completed");
}