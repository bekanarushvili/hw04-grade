// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

// if / else if / else chain from highest grade down (braces on every branch)
if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

// Ternary operator to assign "passed" or "not passed" (passing score: 51)
const status = score >= 51 ? "passed" : "not passed";

console.log(`Score: ${score}`);
console.log(`Grade: ${grade}`);
console.log(`Status: ${status}`);

// switch statement for a short grade message (break in every case, plus default)
switch (grade) {
  case "A":
    console.log("Excellent work!");
    break;
  case "B":
    console.log("Very good job!");
    break;
  case "C":
    console.log("Good, keep it up!");
    break;
  case "D":
    console.log("Satisfactory result.");
    break;
  case "E":
    console.log("You barely passed.");
    break;
  case "F":
    console.log("Failed. You need to study more.");
    break;
  default:
    console.log("Invalid grade.");
    break;
}