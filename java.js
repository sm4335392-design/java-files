//arithmetic.js
//readline module se interface create kar rahe hain
const readline = require('readline').createInterface({
input: process.stdin, // input lene ke liye terminal se
output: process.stdout // output dikhane ke liye terminal pe
});
// Pehla number pooch rahe hain user se
readline.question('Enter the first number: ', a => {
// Doosra number pooch rahe hain user se
readline.question('Enter the second number: ', b => {
// Strings ko numbers mein convert kar rahe hain
a = Number(a);
b = Number(b);
// Check kar rahe hain ke inputs valid numbers hain ya nahi
if (isNaN(a) || isNaN(b)) {
console.log("Please enter valid numbers."); // Agar valid nahi hain to ye
//message show karo
} else {
// Agar valid hain to arithmetic operations ka result print karo
console.log("a + b =", a + b);
console.log("a - b =", a - b);
console.log("a * b =", a * b);
console.log("a / b =", a / b);
console.log("a % b =", a % b);
console.log("a ** b =", a ** b);
}
// Input interface ko band kar rahe hain
readline.close();
});
// });
// ternary.js
// // User se age pooch rahe hain


// ifelse.js
/*const readline = require('readline').createInterface({
input: process.stdin,
output: process.stdout
});
readline.question('Apni umar daakhil karein: ', input => {
let age = Number(input); // Input ko number mein badal rahe hain
// Simple if-else check
if (age >= 18) {
console.log("Aap vote de sakte hain.");
} else {
console.log("Aap vote nahi de sakte.");
}
readline.close();
});
// ------------------------------
const readline = require('readline').createInterface({
input: process.stdin,
output: process.stdout
});
readline.question('Apni umar daakhil karein: ', input => {
let age = Number(input); // Input ko number mein badal rahe hain
if (isNaN(age)) {
console.log("Meherbani kar ke sahih number daakhil karein."); // Agar input
//number nahi hai
} else {
// Agar age 18 ya us se zyada hai to ye message print karo
if (age >= 18) {
console.log("Aap vote de sakte hain.");
} else {
// Warna ye message print karo
console.log("Aap vote nahi de sakte.");
}
}
readline.close();
});