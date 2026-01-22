// motivate.js
import { totalCourseHours, hoursPerSession } from "./config.js";

const sessions = Number(process.argv[2]);
const percent = (sessions * hoursPerSession / totalCourseHours) * 100;

let msg = "";

if (percent < 25) {
    msg = "Keep going! Every session counts.";
} else if (percent < 50) {
    msg = "Great progress! You're building momentum.";
} else if (percent < 75) {
    msg = "Halfway there! Stay consistent.";
} else {
    msg = "Amazing work! You're almost done!";
}

console.log(" Motivation");
console.log(msg);