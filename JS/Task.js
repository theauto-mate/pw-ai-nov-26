//  ASSIGNMENT 1: Password Rule Checker
// Minimum 8 characters.
// At least one uppercase letter.
// At least one lowercase letter.
// At least one number.
// No spaces.

// ----------------------------------------------------------
let password = "Test@123";
console.log("===== Assignment 1 =====");
console.log("Password: " + password);

let hasUpper = false;
let hasLower = false;
let hasNumber = false;

for (let i = 0; i < password.length; i++) {
  let ch = password.charAt(i);   //
//    "1">=0      "1"<=9
  if (ch >= 0 && ch <= 9){    
    hasNumber = true;
     } 

  else if (ch !== ch.toLowerCase()) { //e !== e
    hasUpper = true;
  } 
  else if (ch !== ch.toUpperCase()) { //e !== E
    hasLower = true;
  }
}

let lengthOk = password.length >= 8;   //true
let noSpaces = !password.includes(" ");   //false - true

console.log("Min 8 characters : " + (lengthOk ? "PASS" : "FAIL"));
console.log("Has uppercase    : " + (hasUpper ? "PASS" : "FAIL"));
console.log("Has lowercase    : " + (hasLower ? "PASS" : "FAIL"));
console.log("Has number       : " + (hasNumber ? "PASS" : "FAIL"));
console.log("No spaces        : " + (noSpaces ? "PASS" : "FAIL"));

if (lengthOk && hasUpper && hasLower && hasNumber && noSpaces) {
  console.log("Password ACCEPTED");
} else {
  console.log("Password REJECTED");
}


// length     1234
// let password="Testing";
//  // 
// for (let i = 0; i < password.length; i++) {
//   let ch = password.charAt(i);   //Te
//   console.log(ch);
// }

// console.log(password.charAt(0));
// console.log(password.charAt(1));
// console.log(password.charAt(2));
// console.log(password.charAt(3));
// console.log(password.charAt(4));