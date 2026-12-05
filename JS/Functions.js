//Functions   - block of code which only execute when its call
//reuse the code - less maintainence

//Named - Basic Function
// function fName(){
//     console.log("Named Function")
// }
// fName();

// //annonymous function

// let ann=function (){
//     console.log("Annonymous function");
// }
// ann();

// // Arrow function
// let arr=()=>{
//     console.log("Arrow function")
// }
// arr();

// ---------------------------------------------------------------
// function fName(){----}  //Named function    fName()
// let ann=function (){------} //annonymous function  ann();
// let arr= ()=>{-----}        //arrow function       arr();
// -----------------------------------------------------------------

// -----------------------Function parameters-----------------------

// function add(a,b){

//     console.log(a+b);
// }
// add(2,3);

// let sub=function (a,b){
//     console.log(a-b);
// }
// sub(5,2);

// let mul=(a,b)=>{
// console.log(a*b);
// }

// mul(2,3);

// function detail(personName,id){
//     console.log(`Name is - ${personName}  Id is - ${id}`);
// }
// detail("Arun",12);
// detail("Jai",13);

// ---------------------------------------------
// let str = "playwright";
// let reverse = "";
function reverseString(str) {
  let reverse = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reverse = reverse + str[i];
  }
  console.log(reverse);
}

reverseString("hai");
reverseString("civic");
reverseString("palywright");