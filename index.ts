import { Temporal } from "@js-temporal/polyfill"; 
import { type CourseStatus, describeCourse } from "./models/course.model.js"; 
 
const webDev: CourseStatus = { 
  status: "ACTIVE", 
  enrolledCount: 28, 
  startDate: Temporal.PlainDate.from("2026-09-01"), 
}; 

console.log(describeCourse(webDev)); 
// Should print: Active with 28 students since 2026-09-01