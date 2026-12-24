 const number = "-7"

if (number > 0) {
  console.log("Positive");
} else if (number < 0) {
  console.log("Negative");
} else {
  console.log("Zero");
}

 let num= 8;
if (num % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}

const age = 17;

if (age >= 18) {
  console.log("Eligible to vote");
} else {
  console.log("Not Eligible to vote");
}

const a = 12;
const b =45;
const c = 30;

if (a > b && a > c) {
  console.log(a);
} else if (b > a && b > c) {
  console.log(b);
} else {
  console.log(c);
}

const marks = 72;

if (marks >= 90 && marks <= 100) {
  console.log("A");
} else if (marks >= 75) {
  console.log("B");
} else if (marks >= 50) {
  console.log("C");
} else if (marks >= 0) {
  console.log("Fail");
} else {
  console.log("Invalid marks");
}

let d = 30;

if (d % 3 === 0 && d % 5 === 0) {
  console.log("Divisible by both 3 and 5");
} else {
  console.log("Not divisible by both 3 and 5");
}

const letter ="e" ;

if ("aeiou".includes(letter)) {
  console.log("Vowel");
} else {
  console.log("Consonant");
}

const year = 2024;

if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
  console.log("Leap year");
} else {
  console.log("Not a leap year");
}

const character = "@";

if (/^[a-zA-Z]$/.test(character)) {
  console.log("Alphabet");
} else if (/^[0-9]$/.test(character)) {
  console.log("Digit");
} else if (character.length === 1) {
  console.log("Special character");
} else {
  console.log("Please enter exactly one character");
}

const angle1 = 50;
const angle2 = 60;
const angle3 = 70;

if (angle1 > 0 && angle2 > 0 && angle3 > 0 &&
    angle1 + angle2 + angle3 === 180) {
  console.log(" valid triangle");
} else {
  console.log("Not a valid triangle");
}