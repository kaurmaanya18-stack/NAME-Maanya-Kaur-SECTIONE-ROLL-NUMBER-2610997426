let students = [
    { id: 1, name: "Maanya", marks: 85, attendance: 92 },
    { id: 2, name: "Aarav", marks: 55, attendance: 78 },
    { id: 3, name: "Riya", marks: 72, attendance: 88 },
    { id: 4, name: "Kabir", marks: 45, attendance: 65 },
    { id: 5, name: "Ananya", marks: 90, attendance: 95 }
];

let student = students.find(s => s.id === 3);

console.log("Student with ID 3:");
console.log(student);

let names = students.map(s => s.name);

console.log("All Student Names:");
console.log(names);

let passedStudents = students.filter(s => s.marks >= 60);

console.log("Students Scoring 60 or More:");
console.log(passedStudents);

console.log("Name and Marks of Each Student:");

students.forEach(s => {
    console.log(s.name, s.marks);
});

let totalMarks = students.reduce((total, s) => total + s.marks, 0);

console.log("Total Marks:", totalMarks);

let averageMarks = students.reduce((total, s) => total + s.marks, 0) / students.length;

console.log("Average Marks:", averageMarks);
