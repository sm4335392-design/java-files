const readline = require('readline').createInterface({
input: process.stdin,
output: process.stdout
});
readline.question('Apni umar daakhil karein: ', input => {
let age = Number(input); // String ko number mein convert kar rahe hain
if (isNaN(age)) {
console.log("sahi number daakhil karein."); // Invalid input ka message
} else {
// Ternary operator use kar ke check kar rahe hain ke age 18 se bari hai ya
//nahi
let result = (age >= 18) ? "Aap vote de sakte hain." : "Aap vote nahi de"
// sakte.";
console.log(result);
}
readline.close();
});