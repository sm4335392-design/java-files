const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question("Enter your marks: ", marks => {
  marks = Number(marks);

  if (isNaN(marks) || marks < 0 || marks > 100) {
    console.log("Please enter valid marks (0–100).");
  }
  else if (marks >= 80 && marks <= 100) {
    console.log("Grade: A1");
  }
  else if (marks >= 70 && marks <= 79) {
    console.log("Grade: A");
  }
  else if (marks >= 60 && marks <= 69) {
    console.log("Grade: B");
  }
  else if (marks >= 50 && marks <= 59) {
    console.log("Grade: C");
  }
  else if(marks >= 40 && marks <= 49){
    console.log("Pass");
  }
  else {
    console.log("Fail");
  }
  readline.close();
});
