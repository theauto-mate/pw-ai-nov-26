//Switch case - multiple choice selection statement
// let a=10
// switch(a){

//     case:
//         //statement
//         //break;
//     case:
//         //statement
//         //break;
//     default:
//         //statement

// }


// let name1="abc";
// switch(name1){

//     case "ram":
//         console.log("From tcs");
//         break;
//     case "sri":
//     case "jai":
//         console.log("From zoho");
//         break;
//     case "arun":
//         console.log("From Infosys");
//         break;
//     default:
//         console.log("invalid user");

// }


// let batch=123;

// switch(batch){
//     case 145:
//         console.log("Batch num is 145");
//         break;
//     case 123:
//         console.log("Batch num is 123");
//         break;
//     default:
//         console.log("Batch num not found");
// }


// ----------------------------------------------

// let name1="   ram";

// switch(name1.trim()){
//     case "ram":
//         console.log("From tcs");
//         break;
//     case "arun":
//         console.log("From Infosys");
//         break;
//     default:
//         console.log("invalid user");

// }

// -------------------------------------------

// let browser = "  CHROME";
// // console.log(browser.toUpperCase());
// // browser=browser.toUpperCase();
// // console.log(browser);

// switch (browser.toLowerCase().trim()) {
//   case "chrome":
//     console.log(browser);
//     console.log("Launching Chrome browser");
//     break;
//   case "firefox":
//     console.log("Launching Firefox browser");
//     break;
//   case "edge":
//     console.log("Launching Edge browser");
//     break;
//   default:
//     console.log("Browser not supported: " + browser);
// }

let productPrice="$105";
let productOriginalPrice=productPrice.replace("$","");
console.log(productOriginalPrice);
console.log(typeof(productOriginalPrice));

if(productOriginalPrice>100){
    console.log("Price is high");
}


// environments  qa/dev/prod/


// let env = "qa";
// let url;

// switch (env) {
//   case "dev":
//     url = "https://dev.myapp.com";
//     break;

//   case "prod":
//     url = "https://www.myapp.com";
//     break;

//   case "qa":
//   default:
//     url = "https://qa.myapp.com";
// }

// console.log("Running tests on: " + url);

// 1,2,3,4,5,6,7,8,9,10 - 55 

// let sum=0;
// for(let i=1 ; i<=10 ;i++){

//     sum=sum+i;
// }
// console.log(`Sum of 1 to 10 is : ${sum}`);

// i=1   1<=10   true   sum=sum+i   0+1  sum=1  i++  i=2
//i=2    2<=10   true               1+2  sum=3       i=3
