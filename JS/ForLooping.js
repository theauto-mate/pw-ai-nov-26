//looping - block of code will be execute untill certain condition is reached
//for loop
//while loop
//Do while loop

//for loop

//     1            2            4
// for(initialize ; condition  ; Increment/Decrement){
// //      3
//     statement
// }

// for(let i=1  ; i<5  ;i++){
//     console.log("Js Loop");
// }

// i=1      1<5   true    js loop    i=i+1    1+1  i=2
// i=2      2<5   true    js loop             2+1  i=3
// i=3      3<5   true     js loop            3+1   i=4
// i=4     4<5   true     js loop            4+1   i=5
//i=5      5<5   false    x

for(let i=1  ; i<=10  ;){

    console.log(i);
}

// for(let i=10 ;i<0 ;i--){
//     console.log(i);
// }

// for (let i=1  ; i<=50  ; i++){

//     if(i%2==0){
//         console.log(`Even Num - ${i}`);
//     }
//     else{
//         console.log(`Odd Num - ${i}`);
//     }
// }

//i=1   1<=50 true   1%2==0   1==0  x   Odd Num - 1  i++  1+1  i=2
//i=2   2<=50 true   2%2==0   0==0      Even Num - 2      2+1  i=3

// --------------Break , Continue--------------------------------

// for(let i=1  ; i<=10 ;i++){

//     if(i==5){
//         break;   //To stop the loop immediately
//     }

//     console.log(i)
// }

// ---------------------------------------------

// for (let i = 1; i <= 10; i++) {

//   if(i==5){
//      continue;   //To skip the current move
//   }
  
//   if(i==8){
//     break;
//   }
//   console.log(i);

// }
