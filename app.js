// CHAPTER NO 06 to 09 //


// Question no 01
// let a = 10;
// document.write(" <h3> Result: </h3>");
// document.write("The value of a is: " + a + " <br> ");
// document.write("-------------------------<br><br>");
// // pre increment ++a
// document.write("The value of ++a is: " + (++a) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");
// // post increment a++
// document.write("The value of a++ is: " + (a++) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");
// // pre decrement --a
// document.write("The value of --a is: " + (--a) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");
// // post decrement a--
// document.write("The value of a-- is: " + (a--) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");

// Question no 02
// let a = 2;
// let b = 1;
// let result = --a - --b + ++b + b--;

//  explanation
// document.write("<b>Explanation:</b><br>");
// document.write("--a = 1 (a becomes 1)<br>");
// document.write("--a - --b = 1 (b becomes 0, so 1 - 0 = 1)<br>");
// document.write("--a - --b + ++b = 2 (b becomes 1, so 1 + 1 = 2)<br>");
// document.write("--a - --b + ++b + b-- = 3 (uses b as 1 so 2 + 1 = 3, then b becomes 0) <br><br>");

//result
// document.write("a is " + a + "<br>");
// document.write("b is " + b + "<br>");
// document.write("result is " + result + "<br><br>");

//  Question no 03
// let name = prompt("Enter your full name");
// alert("Hello " + name + "! Welcome to our website.");

//  Question no 05
// let num = prompt("Enter a number for the multiplication table:", 5) || 5;
// document.write("<h3>Multiplication Table of " + num + "</h3>");
// // table
// document.write(num + " x 1 = " + (num * 1) + "<br>");
// document.write(num + " x 2 = " + (num * 2) + "<br>");
// document.write(num + " x 3 = " + (num * 3) + "<br>");
// document.write(num + " x 4 = " + (num * 4) + "<br>");
// document.write(num + " x 5 = " + (num * 5) + "<br>");
// document.write(num + " x 6 = " + (num * 6) + "<br>");
// document.write(num + " x 7 = " + (num * 7) + "<br>");
// document.write(num + " x 8 = " + (num * 8) + "<br>");
// document.write(num + " x 9 = " + (num * 9) + "<br>");
// document.write(num + " x 10 = " + (num * 10) + "<br>");

// Question no 06
// // a) three subject 
// let sub1 = prompt("Enter 1st subject name:");
// let sub2 = prompt("Enter 2nd subject name:");
// let sub3 = prompt("Enter 3rd subject name:");

// // b) Total marks for each subject is 100
// let totalMarks = 100;

// // c & d) Take obtained marks for all 3 subjects
// let obt1 = +prompt("Enter obtained marks for " + sub1 + ":");
// let obt2 = +prompt("Enter obtained marks for " + sub2 + ":");
// let obt3 = +prompt("Enter obtained marks for " + sub3 + ":");

// // e) Calculate totals and percentages
// let totalAll = totalMarks * 3;
// let obtAll = obt1 + obt2 + obt3;

// let per1 = (obt1 / totalMarks) * 100;
// let per2 = (obt2 / totalMarks) * 100;
// let per3 = (obt3 / totalMarks) * 100;
// let totalPer = (obtAll / totalAll) * 100;

// // result:

// document.write("<table cellspacing='10'>");

// document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
// document.write("<tr><td>" + sub1 + "</td><td>" + totalMarks + "</td><td>" + obt1 + "</td><td>" + per1 + "%</td></tr>");
// document.write("<tr><td>" + sub2 + "</td><td>" + totalMarks + "</td><td>" + obt2 + "</td><td>" + per2 + "%</td></tr>");
// document.write("<tr><td>" + sub3 + "</td><td>" + totalMarks + "</td><td>" + obt3 + "</td><td>" + per3 + "%</td></tr>");
// document.write("<tr><th></th><th>" + totalAll + "</th><th>" + obtAll + "</th><th>" + totalPer + "%</th></tr>");

// document.write("</table>");


// END //

// CHAPTER No 09 to 11

// Question no 01

// let city= prompt("Enter your city name");
// if (city  === "karachi"){
//     alert("Welcome to the city of lights")
// }

// Question no 02

// let gender = prompt ("Enter your gender (male/female) :");
// if (gender === "male"){
//     alert("Good Morning Sir");
// } else if (gender === "female"){
//     alert("Good Morning Ma’am");
// }

// Question no 03

// let color = prompt("Enter traffic signal color (Red, Yellow, Green):")
// if(color === "red"){
//     alert("Must Stop");
// } else if(color === "yellow"){
//     alert("Ready to Move");
// } else if (color === "green"){
//     alert("Move now");
// }

// Question no 04

// let fuel = +prompt("Enter remaining fuel in car (in litres):");

// if (fuel < 0.25) {
//     alert("Please refill the fuel in your car");
// }


// Question no 05

// // Part a
// let a = 4;
// if (++a === 5) {
//     alert("given condition for variable a is true"); 
// }

// Part b
// let b = 82;
// if (b++ === 83) {
//     alert("given condition for variable b is true"); 
// }

// // Part c
// let c = 12;
// if (c++ === 13) {
//     alert("condition 1 is true"); 
// }
// if (c === 13) {
//     alert("condition 2 is true"); 
// }
// if (++c < 14) {
//     alert("condition 3 is true"); 
// }
// if (c === 14) {
//     alert("condition 4 is true"); 
// }

// // Part d
// let materialCost = 20000;
// let laborCost = 2000;
// let totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost) {
//     alert("The cost equals"); 
// }

// // Part e
// if (true) {
//     alert("True"); 
// }
// if (false) {
//     alert("False");
// }

// // Part f
// if ("car" < "cat") {
//     alert("car is smaller than cat");
// }

// Question no 06
// let sub1 = +prompt("Enter marks obtained in Subject 1:");
// let sub2 = +prompt("Enter marks obtained in Subject 2:");
// let sub3 = +prompt("Enter marks obtained in Subject 3:");
// let totalMarks = +prompt("Enter total marks:");

// let marksObtained = sub1 + sub2 + sub3;
// let percentage = (marksObtained / totalMarks) * 100;

// let grade, remarks;

// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// } else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// } else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// } else {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// document.write("<h1>Marks Sheet</h1>");
// document.write("Total marks : " + totalMarks + "<br>");
// document.write("Marks obtained : " + marksObtained + "<br>");
// document.write("Percentage : " + percentage.toFixed(2) + "%<br>");
// document.write("Grade : " + grade + "<br>");
// document.write("Remarks : " + remarks);

// Quesstion no 07

// let secretNumber = 7; 
// let userGuess = +prompt("Guess the secret number (between 1 and 10):");

// if (userGuess === secretNumber) {
//     alert("Bingo! Correct answer");
// } else if (userGuess + 1 === secretNumber) {
//     alert("Close enough to the correct answer");
// }

// Question no 08

// let num = +prompt("Enter a number to check if it is divisible by 3:");
// if (num % 3 === 0) {
//     alert(num + " is divisible by 3");
// }

// Question no 09

// let num = +prompt("Enter a number to check if it is even or odd:");
// if (num % 2 === 0) {
//     alert(num + " is an even number");
// } else {
//     alert(num + " is an odd number");
// }

// Queston no 10

// let T = +prompt("Enter current temperature:");
// if (T > 40) {
//     alert("It is too hot outside.");
// } else if (T > 30) {
//     alert("The Weather today is Normal.");
// } else if (T > 20) {
//     alert("Today’s Weather is cool.");
// } else if (T > 10) {
//     alert("OMG! Today’s weather is so Cool.");
// }


// Question no 11

// let num1 = +prompt("Enter first number:");
// let num2 = +prompt("Enter second number:");
// let operation = prompt("Enter operation (+, -, *, /, %):");

// let result;

// if (operation === "+") {
//     result = num1 + num2;
//     alert("Result: " + result);
// } else if (operation === "-") {
//     result = num1 - num2;
//     alert("Result: " + result);
// } else if (operation === "*") {
//     result = num1 * num2;
//     alert("Result: " + result);
// } else if (operation === "/") {
//     result = num1 / num2;
//     alert("Result: " + result);
// } else if (operation === "%") {
//     result = num1 % num2;
//     alert("Result: " + result);
// } else {
//     alert("Invalid operation!");
// }
