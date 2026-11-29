//conditional statement

// if
// if else
// if else if
// nested if

//if
// let a=300;
// let b=200;
// if (a>b){    //true
//     console.log("a is greater");    //a is greater
// }

// if else
// let a=300;
// let b=200;
// if (a==b){    //true
//     console.log("a is equal");
// }
// else{      //false
//     console.log("condition gets failed");   //condition gets failed
// }

//if else if   - it only execute the first true condition

// let a=300;
// let b=200;
// if (a==b){    //false
//     console.log("a is equal");
// }
// else if(a>b){   //true
//     console.log(" a is greater");
// }
// else if(a>=b){   //true
//     console.log(" a is greater equal");
// }
// else{
//     console.log("condition gets failed");
// }

// Nested if
// let a=300;
// let b=200;
// if(a!=b){

//     console.log("a is  not equal");
//     if(a>b){

//         console.log(" a is greater");
//     }

// }

// let expectedTitle = "Home Page";
// let actualTitle = "Home Page";

// if (actualTitle == expectedTitle) {
//   console.log("PASS: Title is correct.");
// }
//  else if (actualTitle === "") {
//   console.log("FAIL: Title is empty.");
// }
//  else {
//   console.log("FAIL: Title is wrong.");
// }

// let isLoggedIn = true;
// let userRole = "admin";

// if (isLoggedIn === true) {
//   if (userRole === "admin") {
//     console.log("Login passed. Admin dashboard is shown.");
//   } else {
//     console.log("Login passed. User dashboard is shown.");
//   }
// }
//  else {
//   console.log("Login failed. Stay on login page.");
// }

// let isSignInPageDisplayed=true;
// //even or odd    // num is even  / num is odd

// if(!isSignInPageDisplayed){
//     console.log("Sign In page is displayed");
// }
// else{
//     console.log("Sign In page is  not displayed");
// }

// 4. nested if
// let gender = "male";
// let age = 30;
// if (gender === "male") {
//   if (age == 29) {
//     console.log("The person's details are matching with the requirement");
//   } else {
//     console.log("not matched");
//   }
// } else {
//   console.log("The given person's details are not matching");
// }

// --------------------Truthy/Falsy Values------------------
//Truthy Values - expect the falsy values all are consider as true values
//Falsy values
//0
//""
//null
//undefined
//false


// let a="";
// if(a){
//     console.log("It returns true");
// }
// else{
//     console.log("It returns false");
// }

// ----------------------------Ternary opertaor------------------
// let var = cond  ? " true " : " false  "

// let age=11;
// let vote= age>=18 ? "Eligible to vote"  : "Not Eligible";
// console.log(vote);


// let var = cond  ? " true " : " false  "

// let age=123;
// let vote= age ? "valid"  : "invalid";
// console.log(vote);

// ---------------------Nullish/coalesing-------------------------
// let var = var [null / undefined]?? "default value"      

// let testAccount=123;
// let result =testAccount?? "qaaccount@gmail.com"
// console.log(result);

//template Literal
// let batchName="Nov Batch";
// let batchId=123;
// console.log("Batch Name is "+batchName +"Batch id is " +batchId);
// console.log(`Batch "Name" is "${batchName}" Batch Id is ${batchId}`);


// let a=10;
// console.log(a++);   //10   a=a+1   //10
// console.log(++a);   //11+1   a=12  

// let x="10"
// let y=Number(x);

