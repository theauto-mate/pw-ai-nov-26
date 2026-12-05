//Array  - To store multiple values in sigle variable

//           0     1       2       - index value
// let names=["raj", "arun", "jai"];
// console.log(names);
// console.log(names[1]);
// console.log(names[2]);

// let arr=[23,45.67,"js",true];
// console.log(arr);
// console.log(arr[2]);

//push()  - add the value last 
// let num=[23,45,67];
// num.push(12);
// console.log(num);    //[ 23, 45, 67, 12 ]

//unShift() - to add the value  first
// let num=[23,45,67];
// num.unshift(100);
// console.log(num);    //[ 100, 23, 45, 67 ]

//pop  - to remove the value  from last
// let num=[23,45,67];
// num.pop();
// console.log(num); 

//shift()  - To remove the value from first
// let num=[23,45,67];
// num.shift();
// console.log(num); 

//length
// let num=[23,55,46,78];
// console.log(num.length);   

//includes()
// let batch=["dec25","feb26","july26"];
// let batch1=batch.includes("dec25");
// console.log(batch1)

//indexOf
// let batch=["dec25","feb26","july26"];
// let batch1=batch.indexOf("feb26");
// console.log(batch1)

// lastIndexOf()
// let batch=["dec25","feb26","july26","feb26"];
// let batch1=batch.lastIndexOf("feb26");
// console.log(batch1);    //3   - last occurence

//slice
//       0   1  2  3  4
// let num=[34,55,64,23,78];
// let slc=num.slice(1,4);    //[ 55, 64, 23 ]
// console.log(slc);

//join()
// let a=["Javascript" ,"playwright" ,"Framework"];
// let a1=a.join(" ");
// console.log(a1);    //Javascript playwright Framework 

//splice
// let num=[12,23,33,45,67,88];
// num.splice(2,3);
// console.log(num);  //  [ 12, 23, 88 ]

// let num=[12,23,33,45,67,88];
// num.splice(1,2);
// console.log(num);   //[12,45,67,88]  

// let num=[12,23,33,45,67,88];
// num.splice(1,2,"js");
// console.log(num);      //[12,"js",45,67,88]

// let num=[12,23,33,45,67,88];
// num.splice(1,1,"js");
// console.log(num);        //[12,"js",33,45,67,88]

// let num=[12,23,33,45,67,88];
// num.splice(3,0,"js");
// console.log(num);        //[12,23,33,"js",45,67,88]

// let num=[12,23,33,45,67,88];
// num.splice(0,0,true);
// console.log(num);  


//spread operator   ...
// let a=[1,2,3];
// let b=[4,5,6];
// // let c=[...a,45,33,22,...b];
// let c=[20,30,40,...b];
// console.log(c);

//sort()
// let arr=["zz","bb","aa","jj"];
// let arr1=arr.sort();
// console.log(arr1);

// let arr=[10,,12,15,1,21,2];
// let arr1=arr.sort();    //[1,2,10,21]
// console.log(arr1);      //[1,10,12,15,2,21]

// let arr=[10,1,21,2];
// arr.sort((a,b)=>(a-b)).reverse();    //[1,2,10,21]
// console.log(arr);  

// [10,1,21,2]
// a  b

//                  10-1      = 9  positive  swap   [1,10,21,2]

// [1,10,21,2]
//    a  b

    //          10-21       =-11   negative keep   [1,10,21,2]    
    
//[1,10,21,2]
//      a  b

//            21-2  = 19    positive swap    [1,10,2,21]

//[1,10,2,21]
// a  b

// -------------------------------------
//loop array

//for loop
// let a=[23,45,"js",true,56.78];

// for(let i=0 ; i<a.length ;i++){

//     console.log(a[i]);
// }

// ------------------------------------------
//for  loop using of  - value based

// let a=[23,45,"js",true,56.78];

// for(let x of a){

//     console.log(x);
// }

// ----------------------------------------------
//for loop using in    - index return
// let a=[23,45,"js",true,56.78];

// for(let x in a){

//     console.log(`x value is : ${x} - actual value : ${a[x]}`);
// }

// a[x]

// -------------------------------------------
// object  - {key:value}

// let detail={
//     name:"arun",
//     age:25,
//     coures:"playwright"
// }
// delete detail.coures;
// // detail.name="Jai";
// // detail.contact=9876543;
// console.log(detail);
// console.log(detail.age);
// console.log(detail["age"]);

// for(let x in detail){
//     // console.log(x);
//     // console.log(detail[x]);
//     console.log(`${x}   - values  ${detail[x]}`);
// }


