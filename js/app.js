let birthYear = 2000;
let favoriteNumber = 21;
let currentYear = 2026

let minimumAdultAge = 18;
let minimumTeenagerAge = 13;
let minimumChildAge = 0;


let age = currentYear - birthYear;

if (age >= minimumAdultAge) {
  console.log("You are an adult")
}

else if (age >=minimumTeenagerAge) {
  console.log("You are a teenager")
}

else {
  console.log("You are a child)")
}
console.log("Age is" + age);

//Print which is the greater numner - favorite number or age

if (age > favoriteNumber) {
  console.log("your age is greater")
}
else if(age < favoriteNumber) {
  console.log("Your age is less")
}
else {
  console.log("they are equal")
}

//Print whether the favorite number is odd or even
if (favoriteNumber % 2===0) {
  console.log("Your favorite number is even");
}
else {
  console.log("Your favorite number is odd")
}
