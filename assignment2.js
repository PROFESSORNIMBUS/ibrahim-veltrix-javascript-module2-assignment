// Section 1 if/else/else if
// beginner
// 1.  Write a program that checks if a number is positive, negative, or zero.
console.log("\n")
console.log("Checking number: ")
let n = 0;

if(n>0){
    console.log("Positive")
}
else if(n<0){
    console.log("Negative")
}
else{
    console.log("Zero")
}

// 2.  Write a program that checks whether a user’s age is 18 or older and prints “Access Granted” or “Access Denied”.
console.log("\n")
console.log("Printing access constraint: ")
let user_age = 18;

if (user_age >= 18){
    console.log("Access Granted")
}
else{
    console.log("Access Denied")
}

// Intermediate(Test)
// 1.  A student score is stored in a variable: let score = 74;
// 2.  Use if...else if...else to print:
// A (>= 80)
// B (>= 70)
// C (>= 60)
// D (>= 50)
// F (below 50)
console.log("\n")
console.log("Printing score value: ")
let score = 49;

if (score >= 80){
    console.log("A")
}

else if (score >=70 && score <=79){
    console.log("B")
}

else if (score >=60 && score <=69){
    console.log("C")
}

else if (score >=50 && score <=59){
    console.log("D")
}

else {
    console.log("F")
}

// 3.  Ask the user for a number. If it’s:
// Even → print “Even number”
// Odd → print “Odd number”
// Not a number → print “Invalid input”

console.log("\n")
console.log("Printing between even and odd: ")
let number_Check = 3;

if (number_Check % 2 === 0){
    console.log("Even number")
}

else if(number_Check % 2 ===1){
    console.log("Odd Number")
}

else if (typeof number_Check != Number){
    console.log("Invalid Input")
}

//Advanced (Challenge accepted)
// 1.  Given three numbers, write logic to determine and print the largest.
console.log("\n")
console.log("Printing the largest number: ")
let num_1 = 7;
let num_2 = 6;
let num_3 = 5;

if (num_1 > num_2){
    console.log("Num_1 is the gratest")
}

else if (num_2 > num_3){
    console.log("Num_2 is the gratest")
}

else {
    console.log("Num_3 is the greatest")
}

// 2.  Write a program that checks if a password is strong:
// Must be at least 8 characters
// Must include a number
// Must include an uppercase letter
// Print “Strong Password” or “Weak Password”.
console.log("\n")
console.log("Printing password strength")
let password = "A22abcde";

if (/[A-Z]/.test(password) && password.length>=8 && /[0-9]/.test(password)){
    console.log("Strong Password")
}

else{
    console.log("Weak Password")
}


// SECTION 2 — SWITCH STATEMENT
// Beginner
// 1.  Write a switch statement that prints the name of the day when given a number from 1–7 (Sunday - Saturday).
console.log("\n")
console.log("Switching days of the week")
switch_val = 1;
switch(switch_val){
    case 1:
        console.log("Monday")
        break;
    case 2:
        console.log("Tuesday")
        break;
    case 3:
        console.log("Wednesday")
        break;
    case 4:
        console.log("Thursday")
        break;
    case 5:
        console.log("Friday")
        break;
    case 6:
        console.log("Saturday")
        break;
    case 7:
        console.log("Sunday")
        break;
    default:
        console.log("Not available")
}
// 1.  Create a variable trafficLight and assign a value “yellow.
// 2.  Use switch to print what the trafficLight should print:
// "Stop"
// "Get Ready"
// "Go"
console.log("\n")
console.log("Printing traffic message: ")
let trafficLight = "yellow";

switch(trafficLight){
    case "red":
        console.log("Stop")
        break;
    case "yellow":
        console.log("Get Ready")
        break;
    case "green":
        console.log("Go")
        break;
}

// Advanced (Challenge accepted)
// 1.  Write a switch program that takes a fruit name and prints its price:
// Apple → 200
// Banana → 150
// Orange → 100
// Default → “Fruit not available”
console.log("\n")
console.log("Switching prices")
let fruit_name = "Apple"

switch(fruit_name){
    case "Apple":
        console.log(200)
        break;
    case "Banana":
        console.log(150)
        break;
    case "orange":
        console.log(100)
        break;
    default:
        console.log("Fruit not available")
        break;
}

// SECTION 3 — STRINGS & STRING METHODS
// Beginner
// 1.  Declare a string variable containing your full name. Print:
// The length
// The first character
// The last character
console.log("\n")
const fullname = "Ibrahim Turay"

console.log(`Length of the fullname: ${fullname.length}`)
console.log(`The first character: ${fullname.charAt(0)}`)
console.log(`The last character: ${fullname.charAt(fullname.length -1)}`)

// 2.  Write a program to convert a string to uppercase and lowercase.
console.log("\n")
console.log("\n")
console.log("Upper case and Lowercase printing")
console.log(fullname.toUpperCase())
console.log(fullname.toLowerCase())

// Intermediate (Test)
// 1.  Given the string: let text = "JavaScript is awesome!";
// 2.  Do the following:
// Extract “JavaScript” using slice()
// Replace “awesome” with “powerful”
// Check if the string includes “Script”
console.log("\n")
let text = "JavaScript is awesome"

console.log(text.slice(0,10))
console.log(text.replace("awesome","powerful"))
console.log(text.includes("Script"))

// 3.  Split this string into an array of words: "Learn JavaScript step by step"

let words = "Learn Javascript step by step"
console.log(words.split(" "))

// Advanced (Challenge accepted)
// 1.  Remove all spaces from a string and convert it to lowercase.

console.log("\n")
console.log("Removing spaces and converting to lowercase")
let String_word="This is the word";
console.log(String_word.replaceAll(" ","").toLowerCase())

// 2.  Count how many times the letter “a” appears in a string (using a for-loop).

let letter_check = "amateur";
let letter_count = 0;
for(let i = 0; i<letter_check.length;i++){
    if(letter_check[i] === 'a'){
        letter_count++;
    }
}
console.log(`The value 'a' appears ${letter_count} times`)
console.log("\n")
//SECTION 4 — ARRAYS & ARRAY METHODS
//Beginner
// 1.  Create an array of 5 colors. Log:
// The first color
// The last color
// The array length

let colors = ["blue","green","yellow","red","white"]

console.log("The first value: ",colors[0])
let len = colors.length -1
console.log("Last value: ",colors[len])
console.log("length of the array: ",colors.length)

// 2.  Add a new color to the end using push()

colors.push("grey")
console.log("These are the new colors after pushing",colors)
let len1 = colors.length -1;
console.log("last color: ",colors[len1])

// 3.  Remove the first color using shift().

colors.shift()
console.log("These are the colors after shifting: ",colors)

// Intermediate (Test)
// 1.  Given: let nums = [4, 8, 2, 15, 23, 7];
// 2.  Write logic to:
// Sort the array
// Filter numbers greater than 10
// Multiply each number by 2 using for-loop

console.log("\n")
console.log("Sorting ascending order")
let nums = [4,8,2,15,23,7]
console.log(nums.sort((a,b) => a - b))

//Filter numbers greater than 10
console.log("\n")
console.log("Filter by numbers greater than 10")
let itr = 0;
while(itr < nums.length){
    if (nums[itr]>10){
        console.log(nums[itr]);
    }
    itr++;
}

// Multiply each number by 2 using for-loop
console.log("\n")
console.log("Multiplying each value by 2")
for(i = 0; i<nums.length;i++){
    console.log(nums[i] * 2)
}

// 3.  Combine these arrays into one:
// 4.  let a = ["A", "B"];
// 5.  let b = ["C", "D"];

let a = ["A","B"]
let b = ["C","D"]

console.log("\n")
console.log("Concatinating array a and b")
console.log(a.concat(b))

// Advanced (Challenge accepted)
// 1.  Write a program that counts how many times a value appears in an array
console.log("\n")
let val=["A","B","C","A"]
let count1 = 0;
for (let i=0;i<val.length;i++){
    if(val[i] === 'A'){
        count1++;
    }
}
console.log(`The value appears ${count1} times`)

// SECTION 5 — TERNARY OPERATOR
// Beginner
// 1.  Write a ternary statement to check if a number is even or odd.
console.log("\n");
let num3 = 7;

let checker = (num3 %2 === 0) ? "Even":"Odd";
console.log("This number is ",checker)

// Intermediate (Test)
// 1.  Use a ternary to check if a user age is 18+ and print:
// “Adult”
// “Minor”
console.log("\n");
let user_age1 = 18;
let checker2 = (user_age1 >=18) ? "Adult":"Minor";
console.log("You are a/an ",checker2)

// Advanced (Challenge accepted)
// 1.  Convert this if...else into a ternary:
// if (score >= 70) {
// grade = "Pass";
// } else {
// grade = "Fail";
// }
console.log("\n")

let Score = 70;
let checker3 = (Score>=70) ? "Pass":"Fail";
console.log("You ",checker3)

// SECTION 6 — LOOPS (FOR LOOP)

// Beginner
// 1.  Print the numbers from 1 to 10 using a for loop.
console.log("\n")
console.log("Printing all numbers from 1 to 10")
let number =10;
for (let i=1;i<=10;i++){
    console.log(i)
}

// 2.  Print all even numbers from 1 to 20.
console.log("\n")
console.log("Printing all even numbers from 1 to 20")
let number2 = 20;
for(let i=2;i<=number2;i+=2){
   console.log(i)
}

// Intermediate (Test)
// 1.  Given the array: let fruits = ["Apple", "Banana", "Mango"];
// 2.  Use a loop to print each fruit.
console.log("\n")

let fruits = ["Apple","Banana","Mango"];

for (let i=0;i<fruits.length;i++){
    console.log(`Fruit ${i} ${fruits[i]}`)
}



// 3.  Loop through an array of numbers from 1 - 100 and print only numbers greater than 50.
console.log("\n")
console.log("Creating and Looping through an array of numbers greater than 50 ")
const numbers1 = [];
for (let i = 1; i <= 100; i++) {
  numbers1.push(i); 
}

for (let i=0;i<numbers1.length;i++){
    if (numbers1[i]>50){
        console.log(numbers1[i])
    }
}

// Advanced (Challenge accepted)
// 1.  Write a loop to find the sum of all numbers in an array

let numbers = [1,2,3,4,5,6,7];
let count2 = 0;

for (let i=0;i<numbers.length;i++){
    count2 = count2+ numbers1[i];
}

console.log("Sum of numbers in array: ",count2)

// 2.  Reverse an array manually (without using reverse()).

console.log("Reversing an array manually")
let number3= [1,2,3,4,5,6,7]
for (let i=0;i<number3.length;i++){
}
console.log(number3.sort((a,b) => b-a))
console.log("\n")

// SECTION 7 — LOOPS (WHILE LOOP)

// Beginner
// 1.  Print numbers from 1 to 5 using a while loop.

let ct=0;
console.log("From 1 to 5")

while(ct<5){
    ct++;
    console.log(ct)
}

// Intermediate (Test)
// 1.  Count down from 10 to 1 using a while loop.
let c = 11;
console.log("From 10 to 1")
while(c>1){
    c--;
    console.log(c)
}

// 2.  Using a while loop, keep adding numbers until you reach 100.
let c2 = 0;
console.log("Adding numbers to 100")

while(c2<100){
    c2+=10;
    console.log(c2)
}

// Advanced (Challenge accepted)
// 1.  Given: let text = "banana";
// 2.  Using a while loop, count how many times the letter “a” appears.

let text1 = "banana";
let c3=0;
let count4=0;

do{
    if(text1[c3] === 'a'){
        count4++;
    }
    c3++;
}
while(c3<text1.length)

let result = count4 - 1;
console.log("The value a appears: ",result," times")

// BONUS ADVANCED LOGICAL QUESTIONS
// Write a program that removes all falsy values from this array: [0, 1, false, 2, "", 3, null, "Hello"]

let bonus= [0, 1, false, 2, "", 3, null, "Hello"];
let fil = bonus.filter(Boolean)
console.log("Filtered array: ",fil)

