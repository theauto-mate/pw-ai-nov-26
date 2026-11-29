//while Loop   - entry check loop

//initialize
//while(cond){
//statement
//Increment/Decrement

// }

// let i=0;
// while(i<=5){
//     console.log(i);
//     i++;
// }

// let i=10;
// while(i>0){
//     console.log(i);
//     i--;
// }

// --------------------------------------------------
//do while    - exit check loop

// do{

// }
// while();

// let a=1;
// do{
//     console.log(a);
//     a++;
// }
// while(a<5);

// -----------------------------------------------------------------
// let attempt = 1;  //
let pageLoaded = false;

for (let attempt = 1; pageLoaded === false; attempt++) {
  console.log("Attempt " + attempt + ": Checking if page is loaded...");

  if (attempt === 3) {
    // pretend the page loads on the 3rd try
    pageLoaded = true;
    console.log("Page loaded!");
  }
}

// while (pageLoaded === false) { // true
//   console.log("Attempt " + attempt + ": Checking if page is loaded...");

//   if (attempt === 3) {        // pretend the page loads on the 3rd try
//     pageLoaded = true;
//     console.log("Page loaded!");
//   }

//   attempt++;  //2+1=3
// }
