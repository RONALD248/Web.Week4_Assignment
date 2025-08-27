const birthyear = 2005;
console.log("I was born in" + birthyear);
const currentyear = 2024;
console.log("The current year we are in, is " + currentyear);

// Arithmetic Operators. +, -, *, /, %
console.log(5+3);
console.log(5-3);
console.log(5*3);
console.log(5/3);
console.log(5%3); // Modulus operator gives the remainders

// Comparison Operators. >, <, >=, <=, ==, !=
console.log(5>3);
console.log(5<3);
console.log(5>=3);  
console.log(5<=3);
console.log(5==3);  // equality operator
console.log(5!=3);  // not equal operator
console.log(5=="5"); // true because it only compares values
console.log(5==="5"); // false because it compares both values and data types
console.log(5!="5"); // false because it only compares values
console.log(5!=="5"); // true because it compares both valsues and data types

// Functions in JavaScript
// Declaring a function and calling it
function greet() {
    console.log("Hello John welcome to our meeting!");
}
greet();

// 2. Using a function expression : Storing a function inside a variable .
const Hello =function() {
    console.log ("Hello this is a function by expression");
}
Hello();

// 3. Using arrow functions
const goodbye = () => {
    console.log("Goodbye Ronald, see you late in the evening");
}
goodbye();

// 4. Function with parameters
function values (a,b,c) {
    return a + b + c;
}
console.log(values(5,10,15));
console.log(values(43,64,36));

function multiply(x,y) {
    return x * y;
}
console.log(multiply(5,6));
console.log(multiply(7,8));

//DOM Manipulation : Document Object Model
function changeText() {
    let title = document.getElementById("title");
    title.textContent = "JavaScript is fun! 🎉";
    title.style.color = "red";
    // Adding a new element
    let div = document.createElement("myDiv");
    newDiv.textContent = "This is a new div created by JavaScript";
    document.body.appendChild(newDiv);}