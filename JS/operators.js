// 1.Arithmetic Operator
// 2.Assignment Operator
// 3.Relational Operator
// 4.Logical
// 5.Increment/Decrement

// 1.Arithmetic Operator     =>  + ,-, * , /, % 

// let a=3;
// let b=2;
// let c=a%b;
// console.log(c);

// 2.Assignment Operator   =>  += ,-=, *= , /=, %=
// let a=3;
// let b=2;
// // a+=b;          //a=a+b
// // b+=a;          //b=b+a
// // a+=5;          //a=a+5       //8
// console.log(a);

//3.Relational Operator   =>  > ,< , >= , <= ,==,!=

// let a=200;
// let b=100;
// console.log(a>b);     //true
// console.log(a>=b);    //true
// console.log(a<b);     //false
// console.log(a<=b);    //false
// console.log(a==b);    //false
// console.log(a!=b);    //true

//strictly comparision operator   [===,!==]

// let a="30";
// let b=30;

// console.log(a==b);   //true
// console.log(a!=b);   //false

// console.log("------------------");

// console.log(a===b);   //false
// console.log(a!==b);   //true


// 4.Logical opertaors
//And   &&
//Or    ||
//not    !

//And  -  &&   [all condition must be true]

// let a=23;
// let b=45;
// console.log(a<b   &&  a!=b);
// //           T          T       - > true
// console.log(a>b   &&  a!=b);
// //            F         T       ->   false

//Or    -  ||   [one of the condition is true]

// let a=30;
// let b=10;
// console.log(a<=b    ||  a!=b);
// //            F          T       -> true
// console.log(a<b    ||  a==b);
// //           F           F        ->false

// not  -  !  -  reverse
// let a=20;
// let b=30;
// console.log(!(a>b));             //False   ->!   ->True
// console.log(!(a>b  ||  a==b));
//           F         F        ->false   ->!  ->True

// 5. Increment/Decrement
// Increment -> ++


// let a=10;
//a++       --    a=a+1
// console.log(a++);        //post increment     frst return the value
// console.log(++a);           //pre increment       increment frst


//Decrement  --
// let a=10;
// //a--      a=a-1
// // console.log(a--);    //post decrement    frst return the value
// console.log(--a);       //pre decrement



// let x=3;
// x+=3;     //x=x+3
// console.log(x);


// let a = 5;
// let result = a++;      

// console.log(result);       //5 
// console.log(a);           //6

// let a = 5;
// let result = ++a;

// console.log(result);     //6
// console.log(a);          //6