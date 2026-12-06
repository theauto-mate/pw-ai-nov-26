//  ASSIGNMENT 1: Password Rule Checker
// Minimum 8 characters.
// At least one uppercase letter.
// At least one lowercase letter.
// At least one number.
// No spaces.

// ----------------------------------------------------------
// let password = "Test@123";
// console.log("===== Assignment 1 =====");
// console.log("Password: " + password);

// let hasUpper = false;
// let hasLower = false;
// let hasNumber = false;

// for (let i = 0; i < password.length; i++) {
//   let ch = password.charAt(i);   //
// //    "1">=0      "1"<=9
//   if (ch >= 0 && ch <= 9){    
//     hasNumber = true;
//      } 

//   else if (ch !== ch.toLowerCase()) { //e !== e
//     hasUpper = true;
//   } 
//   else if (ch !== ch.toUpperCase()) { //e !== E
//     hasLower = true;
//   }
// }

// let lengthOk = password.length >= 8;   //true
// let noSpaces = !password.includes(" ");   //false - true

// console.log("Min 8 characters : " + (lengthOk ? "PASS" : "FAIL"));
// console.log("Has uppercase    : " + (hasUpper ? "PASS" : "FAIL"));
// console.log("Has lowercase    : " + (hasLower ? "PASS" : "FAIL"));
// console.log("Has number       : " + (hasNumber ? "PASS" : "FAIL"));
// console.log("No spaces        : " + (noSpaces ? "PASS" : "FAIL"));

// if (lengthOk && hasUpper && hasLower && hasNumber && noSpaces) {
//   console.log("Password ACCEPTED");
// } else {
//   console.log("Password REJECTED");
// }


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

// -------------------------------------------------------------------
// 1. Reverse the string

// let str="playwright";    //iah
// let reverse="";

// for(let i=str.length-1 ; i>=0 ;   i--){

//     reverse= reverse+ str[i]

// }
// console.log(reverse);

//i=2    2>=0  t   reverse=rev+str[2]    reverse=i  i--  i=1
//i=1    1>=0  t   reverse=i+str[1]      reverse=ia      i=0
//i=0    0>=0  t   reverse=ia+str[0]     reverse=iah 

// ----------------------------------------------------
// Planidrome or not

// madam  - madam  / mom  - mom

//  let str="civic";    
// let reverse="";

// for(let i=str.length-1 ; i>=0 ;   i--){

//     reverse= reverse+ str[i]
// }

// if(str===reverse){
//   console.log(`${str} - is a planidrome`);
// }
// else{
//      console.log(`${str} - is  not a planidrome`);
// }

// --------------------------------------------
//Find largest in array
// let arr=[10,25,5,12,200,45,16];     //25 

// let largest=arr[0];      

// for(let i=1 ; i<arr.length ;i++){
   
//         if(arr[i]>largest){
//           largest=arr[i];
//         }
// }
// console.log(largest);

//i=1   1<4  t  arr[i]>lar   25>10  t   lar =arr[i]   lar=25  i++  i=2
//i=2   2<4  t  arr[i]>lar    5>25  F                 lar=25       i=3
//i=3   3<4  t  arr[i]>lar    12>25 F                 lar =25      i=4
//i=4   4<4  F     X 

// -------------------------------------------------
// Second largest in array
// let arr=[2,55,23,45,12];     //  lar=2345  sec=45
// let largest=arr[0];
// let secondLargest=0;

// for(let i=1 ; i<arr.length ;i++){

//   if(arr[i]>largest){
//     secondLargest=largest;
//     largest=arr[i];
//   }
//   else if(arr[i]>secondLargest && arr[i]!==largest){
//     secondLargest=arr[i];
//   }
// }
// console.log("First Laregst value in array :" +largest);
// console.log("Second Laregst value  in array:" +secondLargest);

// i=1   1<3  t  arr[1]>lar   45>23   sec=23   lar=arr[i]   lar =45   i++ i=2
// i=2   2<3  t  arr[2]>lar   12>45   12>23  && 23!==45                   i=3
// i=3   3<3   F   X

// -------------------------------------------------------
// Fibonacci series 
// 0,1,1,2,3,5,8,13

// let n=10;

// let a=0;
// let b=1;

// for(let i=1 ; i<=n;i++){

//   console.log(a);
//   let next=a+b;

//   a=b;
//   b=next;
// }

//i=1   1<=10 t    0  0+1  next=1   a=1 b=1  i++ i=2
// i=2  2<=10 t    1  1+1  next=2   a=1 b=2      i=3
// i=3  3<=10 t    1  1+2  next=3   a=2 b=3      i=4
//i=4   4<=10 t    2  2+3  next=5   a=3 b=5      i=5

// ------------------------------------------------------------------

//local var
//global var


// function add(){
//   //local variable
//   let a=2;
//   let b=3;
//   console.log(a+b);
// }

// add();
// console.log(a);

// ------------------------------------------

//gobal variable
// let a=2;
// let b=3;
// function add(){
//   console.log(a+b);
// }
// add();
// console.log(a);

// -----------------------------------------
// Hoisting

// var a;
// console.log(a);
// var a=10;

// console.log(a);  //TDZ   //Cannot access 'a' before initialization  -referrence error
// let a=20;
// console.log(a);

// console.log(a);     //Cannot access 'a' before initialization  -referrence error
// const a=20;

// a();
// function a()
// {
//   console.log("hai");
// }

// ---------------------------------------------------
//  
let str="Hello";    // H-1 , e-1 ,l-2 ,o-1
for(let i=0  ;i<str.length ;i++){
  let count=1;

  if(str[i]!==" "){

    for(let j=i+1 ;j<str.length;j++){

      if(str[i] === str[j]){
        count++;
        str=str.substring(0,j)+" "+str.substring(j+1);
      }
    }
    console.log(str[i]+ " = "+count);
  }
}

// i=0  0<5 t count=1  H!==" " -> t  

// j=1 , 1<5 -> t  H===e  ->F   j++  j=2
// j=2 , 2<5 -> t  H===l  ->F        j=3
// j=3  , 3<5 ->t  H===l  ->F        j=4
// j=4  , 4<5  ->t H===o  ->F        j=5
// j=5  ,5<5  ->F   X

// H  = 1

// i=1  1<5 -> t  count =1  e!==" "  ->t

// j=2 , 2<5  ->t   e===l  ->F   j++  j=3
// j=3    3<5  ->t  e===l  ->F        j=4
// j=4    4<5   ->t e===0  ->F        j=5

// e = 1

//i=2  2<5 -> t  count =1  l!==" "  ->t

// j=3 3<5  ->t   l===l   ->t 
// j=4 4<5   ->   l===o   ->F

// count=2
//  str=str.substring(0,j)+" "+str.substring(j+1);  3+1 =4
// str=  hel o

// l = 2

