// =======================================
// Task 1: Employee Salary Management
// =======================================

console.log("\nTask 1");

let employees = [
    { id: 1, name: "Rahul", salary: 25000 },
    { id: 2, name: "Kavin", salary: 50000 },
    { id: 3, name: "John", salary: 75000 }
];

let highSalaryEmployees = employees.filter(emp => emp.salary > 40000);
console.log("Salary Above 40000:", highSalaryEmployees);

let firstEmployee = employees.find(emp => emp.salary > 60000);
console.log("First Employee Above 60000:", firstEmployee);

let totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);
console.log("Total Salary Expense:", totalSalary);

let employeeNames = employees.map(emp => emp.name);
console.log("Employee Names:", employeeNames);

// =======================================
// Task 2: College Admission Form
// =======================================

console.log("\nTask 2");

function checkAdmission(student) {
    if (student.age >= 18 && student.percentage >= 60) {
        return "Admission Approved";
    }
    return "Admission Rejected";
}

let student = {
    name: "Madhu",
    age: 20,
    percentage: 75
};

console.log(checkAdmission(student));

// =======================================
// Task 3: E-Commerce Cart
// =======================================

console.log("\nTask 3");

let cart = [
    { product: "Shoes", price: 2000, qty: 2 },
    { product: "Watch", price: 1500, qty: 1 },
    { product: "Bag", price: 1000, qty: 3 }
];

let totalBill = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
);

console.log("Total Bill:", totalBill);

let expensiveProduct = cart.reduce(
    (max, item) => item.price > max.price ? item : max
);

console.log("Most Expensive Product:", expensiveProduct);

let productNames = cart.map(item => item.product);
console.log("Product Names:", productNames);

// =======================================
// Task 4: Traffic Fine System
// =======================================

console.log("\nTask 4");

let signal = "red";

switch (signal) {
    case "red":
        console.log("Stop - Fine ₹1000 for violation");
        break;

    case "yellow":
        console.log("Slow Down - Fine ₹500 for violation");
        break;

    case "green":
        console.log("Go");
        break;

    default:
        console.log("Invalid Signal");
}

// =======================================
// Task 5: Student Result Processing
// =======================================

console.log("\nTask 5");

let students = [
    { name: "A", mark: 95 },
    { name: "B", mark: 45 },
    { name: "C", mark: 80 },
    { name: "D", mark: 30 }
];

let passedStudents = students.filter(student => student.mark >= 50);
console.log("Passed Students:", passedStudents);

let failedStudents = students.filter(student => student.mark < 50);
console.log("Failed Students:", failedStudents);

let gradeList = students.map(student => {
    let grade;

    if (student.mark >= 90) {
        grade = "A";
    } else if (student.mark >= 70) {
        grade = "B";
    } else if (student.mark >= 50) {
        grade = "C";
    } else {
        grade = "F";
    }

    return {
        name: student.name,
        grade: grade
    };
});

console.log("Grade List:", gradeList);

// =======================================
// Task 13: Hospital Patient Management
// =======================================

console.log("\nTask 13");

let patients = [
    { id: 1, name: "Ravi", status: "Critical" },
    { id: 2, name: "Kiran", status: "Normal" },
    { id: 3, name: "Madhu", status: "Critical" }
];

let criticalPatients = patients.filter(
    patient => patient.status === "Critical"
);

console.log("Critical Patients:", criticalPatients);

let patientById = patients.find(
    patient => patient.id === 2
);

console.log("Patient ID 2:", patientById);

console.log("Total Patients:", patients.length);

// =======================================
// Task 14: Inventory Management System
// =======================================

console.log("\nTask 14");

let inventory1 = [
    { id: 1, product: "Mobile", price: 20000 }
];

let inventory2 = [
    { id: 2, product: "Laptop", price: 50000 }
];

let mergedInventory = [...inventory1, ...inventory2];

console.log("Merged Inventory:", mergedInventory);

let { id, product, price } = mergedInventory[0];

console.log("Destructured Product:");
console.log(id, product, price);

let updatedInventory = [
    ...mergedInventory,
    { id: 3, product: "Headphone", price: 2000 }
];

console.log("Updated Inventory:", updatedInventory);

// =======================================
// Task 15: WhatsApp Group Management
// =======================================

console.log("\nTask 15");

let groupMembers = ["Rahul", "Kavin", "John"];

groupMembers.push("Madhu");
console.log("After Push:", groupMembers);

groupMembers.pop();
console.log("After Pop:", groupMembers);

groupMembers.unshift("Ravi");
console.log("After Unshift:", groupMembers);

groupMembers.shift();
console.log("After Shift:", groupMembers);

groupMembers.splice(1, 0, "Ajay");

console.log("Final Group List:", groupMembers);