// ======================================
// Task 1: Age Category Finder
// ======================================

let age = 25;

if (age <= 12) {
    console.log("Child");
} else if (age <= 19) {
    console.log("Teenager");
} else if (age <= 59) {
    console.log("Adult");
} else {
    console.log("Senior Citizen");
}

// ======================================
// Task 2: Salary Hike Calculator
// ======================================

let salary = 30000;
let newSalary;

if (salary < 20000) {
    newSalary = salary + salary * 0.20;
} else if (salary <= 50000) {
    newSalary = salary + salary * 0.10;
} else {
    newSalary = salary + salary * 0.05;
}

console.log("Old Salary:", salary);
console.log("New Salary:", newSalary);

// ======================================
// Task 3: Electricity Department
// ======================================

let units = 250;
let bill;

if (units <= 100) {
    bill = units * 5;
} else if (units <= 200) {
    bill = units * 7;
} else {
    bill = units * 10;
}

console.log("Electricity Bill:", bill);

// ======================================
// Task 4: Simple ATM
// ======================================

let balance = 10000;
let withdrawAmount = 3000;

if (withdrawAmount <= balance) {
    balance -= withdrawAmount;
    console.log("Withdrawal Successful");
    console.log("Remaining Balance:", balance);
} else {
    console.log("Insufficient Funds");
}

// ======================================
// Task 5: Login Validation
// ======================================

let username = "admin";
let password = "12345";

if (username === "admin" && password === "12345") {
    console.log("Login Successful");
} else {
    console.log("Invalid Credentials");
}

// ======================================
// Task 6: Mobile Recharge Offer
// ======================================

let recharge = 500;

if (recharge >= 499) {
    console.log("Netflix Offer");
} else if (recharge >= 299) {
    console.log("2GB Extra Data");
} else {
    console.log("No Offer");
}

// ======================================
// Task 7: Traffic Signal System
// ======================================

let signal = "Red";

switch (signal) {
    case "Red":
        console.log("Stop");
        break;
    case "Yellow":
        console.log("Ready");
        break;
    case "Green":
        console.log("Go");
        break;
    default:
        console.log("Invalid Signal");
}

// ======================================
// Task 8: Employee Attendance
// ======================================

let workingDays = 30;
let presentDays = 25;

let attendance = (presentDays / workingDays) * 100;

console.log("Attendance:", attendance + "%");

if (attendance >= 75) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}

// ======================================
// Task 9: Bus Ticket Booking
// ======================================

let ticketPrice = 500;
let tickets = 4;

let totalAmount = ticketPrice * tickets;
let gst = totalAmount * 0.05;
let finalAmount = totalAmount + gst;

console.log("Total Amount:", totalAmount);
console.log("GST:", gst);
console.log("Final Amount:", finalAmount);

// ======================================
// Task 10: Restaurant Bill
// ======================================

let foodCost = 2500;
let finalBill;

if (foodCost > 2000) {
    finalBill = foodCost - (foodCost * 0.10);
} else {
    finalBill = foodCost;
}

console.log("Final Bill:", finalBill);

// ======================================
// Task 11: Police Recruitment
// ======================================

let policeAge = 22;
let height = 170;
let weight = 60;

if (policeAge >= 18) {
    if (height >= 160) {
        if (weight >= 55) {
            console.log("Selected");
        } else {
            console.log("Rejected: Weight Less Than 55");
        }
    } else {
        console.log("Rejected: Height Less Than 160");
    }
} else {
    console.log("Rejected: Age Less Than 18");
}

// ======================================
// Task 12: Student Result
// ======================================

let m1 = 90;
let m2 = 85;
let m3 = 80;
let m4 = 75;
let m5 = 95;

let total = m1 + m2 + m3 + m4 + m5;
let percentage = total / 5;

console.log("Total:", total);
console.log("Percentage:", percentage);

if (percentage >= 90) {
    console.log("Grade A+");
} else if (percentage >= 80) {
    console.log("Grade A");
} else if (percentage >= 70) {
    console.log("Grade B");
} else if (percentage >= 60) {
    console.log("Grade C");
} else {
    console.log("Fail");
}

// ======================================
// Task 13: Employee Shift Finder
// ======================================

let time = 15;

if (time >= 6 && time < 14) {
    console.log("Morning Shift");
} else if (time >= 14 && time < 22) {
    console.log("Afternoon Shift");
} else {
    console.log("Night Shift");
}

// ======================================
// Task 14: Loan Eligibility
// ======================================

let loanAge = 25;
let loanSalary = 30000;
let experience = 3;

if (loanAge >= 21 && loanSalary >= 25000 && experience >= 2) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}

// ======================================
// Task 15: Cab Fare Calculator
// ======================================

let distance = 10;
let fare;

if (distance <= 5) {
    fare = distance * 20;
} else {
    fare = (5 * 20) + ((distance - 5) * 15);
}

console.log("Cab Fare:", fare);

// ======================================
// Task 16: Multiplication Table Generator
// ======================================

let number = 5;

for (let i = 1; i <= 10; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
}

// ======================================
// Task 17: Password Checker
// ======================================

let passwordLength = 8;

if (passwordLength < 6) {
    console.log("Weak");
} else if (passwordLength <= 10) {
    console.log("Medium");
} else {
    console.log("Strong");
}

// ======================================
// Task 18: Company Bonus System
// ======================================

let empSalary = 40000;
let exp = 6;
let bonus;

if (exp <= 2) {
    bonus = empSalary * 0.05;
} else if (exp <= 5) {
    bonus = empSalary * 0.10;
} else {
    bonus = empSalary * 0.20;
}

console.log("Bonus:", bonus);

// ======================================
// Task 19: Countdown Timer
// ======================================

let count = 10;

while (count >= 1) {
    console.log(count);
    count--;
}

console.log("Happy New Year");

// ======================================
// Task 20: Interview Selection System
// ======================================

let degreeCompleted = true;
let communication = "Good";
let technicalScore = 80;

if (degreeCompleted) {
    if (communication === "Good") {
        if (technicalScore >= 70) {
            console.log("Selected");
        } else {
            console.log("Rejected: Technical Score Below 70");
        }
    } else {
        console.log("Rejected: Communication Not Good");
    }
} else {
    console.log("Rejected: Degree Not Completed");
}