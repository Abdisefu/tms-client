import { Temporal } from "@js-temporal/polyfill"; 
import { type ApiResponse, renderResponse } from "./models/api-response.model.js"; 
import { type Student } from "./models/student.model.js"; 
import { type Course } from "./models/course.model.js"; 
 
// 1. Test with a Student object
const studentRes: ApiResponse<Student> = { 
  status: "success", 
  data: { 
    id: "STU-001", 
    name: "Dawit Bekele", 
    enrollmentDate: Temporal.Now.instant(), 
    gpa: 3.4, 
  }, 
  fetchedAt: Temporal.Now.instant(), 
}; 
 
console.log( 
  renderResponse(studentRes, (s) => `${s.name}  GPA: ${s.gpa ?? "N/A"}`), 
); 
 
// 2. Test with a list of Courses
const courseListRes: ApiResponse<Course[]> = { 
  status: "success", 
  data: [ 
    { 
      id: "CRS-101", 
      title: "Web Development Fundamentals", 
      capacity: 30, 
      startDate: Temporal.PlainDate.from("2026-09-01"), 
    }, 
  ], 
  fetchedAt: Temporal.Now.instant(), 
}; 

console.log( 
  renderResponse(courseListRes, (courses) => 
    courses.map((c) => c.title).join(", "), 
  ), 
);