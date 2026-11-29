//Type conversion

// let a="20";
// let b=30;
// console.log(a+b);      //2030
// console.log(a-b);      // -10      //implicit conversion
// console.log(a>b);      // false


// ----------------------------------------
//explicit conversion

// let a=Number("10");
// let b=20;
// console.log(a+b);    //30

// ------------------------------------------

// let a="10";
// let b=Number(a);
// // console.log(typeof(b));   //number
// console.log(a+5);    //105
// console.log(b+5);   //15

// ----------------------------------------
// let a="123abc678";
// // let b=parseInt(a);
// let c=Number(a);
// console.log(c);        //NaN    - not  a number


// "123"     -  123
// "123.45"  -  123
// "12345"   - 12345
// "123qqq"  - 123
// "aaa123qqq" -NaN


// let a=10;
// let b=String(a);
// let c=b;
// // console.log(a+b);         //1010
// console.log(typeof(b));   //string


//Implicit conversion    - javascript itself convert
//explicit conversion    - we have to convert 

// let a=12;
// let b=Boolean(a);
// console.log(b);