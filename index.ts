import { type Student, parseStudent } from "./models/student.model.js";
 
console.log(parseStudent({ id: "STU-001", name: "Hana" }));

// Prints a valid Student object 
parseStudent({ id: 42, name: "Test" }); 
// Throws: TypeError: Expected id to be a string, received number 