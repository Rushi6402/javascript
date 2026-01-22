import { totalCourseHours, hoursPerSession } from "./config.js";

const sessions = Number(process.argv[2]);

const studiedHours = sessions * hoursPerSession;
const percent = (studiedHours / totalCourseHours) * 100;


const filled = Math.round(percent / 10);
const bar = "█".repeat(filled) + "".repeat(10 - filled);

console.log("Progress");
console.log("Sessions :", sessions);
console.log("Hours    :", studiedHours.toFixed(2));
console.log("Percent  :", percent.toFixed(2) + "%");
console.log("Bar      :", bar);