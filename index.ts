import { type Student, isStudent } from "./models/student.model.js"; 
 
function processStudent(raw: unknown) { 
  if (isStudent(raw)) { 
    const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded"; 
    console.log(`Student ${raw.name}  GPA: ${gpaDisplay}`); 
  } else { 
    console.error("Invalid student data received"); 
  } 
} 
processStudent({ id: "STU-001", name: "Hana", gpa: 3.7 }); 
// Prints: Student Hana  GPA: 3.70 
processStudent(42); 
// Prints: Invalid student data received 