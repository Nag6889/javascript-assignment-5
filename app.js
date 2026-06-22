// ======================================
// Task 1: Student Management System
// ======================================

let students = [
    { id: 1, name: "Rahul", department: "CSE", mark: 95 },
    { id: 2, name: "Kavin", department: "ECE", mark: 82 },
    { id: 3, name: "John", department: "IT", mark: 76 },
    { id: 4, name: "Madhu", department: "MECH", mark: 45 },
    { id: 5, name: "Ravi", department: "CSE", mark: 65 }
];

// Display all student names
console.log("Student Names:");
for (let student of students) {
    console.log(student.name);
}

// Calculate total marks
let totalMarks = 0;
for (let student of students) {
    totalMarks += student.mark;
}
console.log("Total Marks:", totalMarks);

// Students above 80
console.log("Students Scored Above 80:");
for (let student of students) {
    if (student.mark > 80) {
        console.log(student.name);
    }
}

// Display Grade
console.log("Grades:");
for (let student of students) {
    let grade;

    if (student.mark >= 90) {
        grade = "A";
    } else if (student.mark >= 75) {
        grade = "B";
    } else if (student.mark >= 50) {
        grade = "C";
    } else {
        grade = "Fail";
    }

    console.log(student.name + " : " + grade);
}

// Function to print details
function printStudentDetails(student) {
    console.log(
        "ID:", student.id,
        "Name:", student.name,
        "Department:", student.department,
        "Mark:", student.mark
    );
}

console.log("Student Details:");
for (let student of students) {
    printStudentDetails(student);
}