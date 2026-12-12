// let personName:string="jai";
// personName=123;

//  for compile     - tsc  <filename>   -  it create the js file and then run it
// npx tsx <filename>

// function add(a:number,b:number){
//     console.log(a-b);
// }
// add(2,3);


// function add(a:number,b:number):number{
//     console.log(a-b);
//     return 123;
// }
// add(2,3);

//  no return statement   - void
// return "abc"           - string
// return  123            - number
//return   var            - var type  

// ------------------------------------------------------
// Ts Datatypes

/**
 * Number
 * string
 * Boolean
 * null
 * undefined
 * 
 * Array
 * object
 * 
 * Any
 * UnKnown
 * Never
 * Union type
 * literal type
 * Tuple
 * Enum
 * Type alias
 * Type Assertion
 * 
 * Functions:
 * Optional parameter
 * Default value of a parameter
 * 
 * 
 */

// let batchName:string="Nov Batch";
// batchName=121

// let batchNum:number=121;
// batchNum="121"

//Array
// let names1:string[]=["ram","jai","arun"]  // string 
// let names2:number[]=[12,23,45,123]        // number
// let names3:any[]=[23,45.6,"js",true]      //any allow all type of data

//object


// let detail:{name:string,age:number,city:string}={
//     name:"jai",
//     age:23,
//     city:"chennai"
// }

// --------------------------------------------------------------
//any
// let result:any="Javscript";
// result=200;
// console.log(result.toUpperCase());   //you face an issue like this while providing any

// ---------------------------------------------------------------
//unknown  - must check type  - much safer when compare to any

// let result:unknown=12

// if(typeof(result)==="string"){     // number === "string"
// console.log(result.toUpperCase());
// }

// ----------------------------------------------------------------
// union type   -  |  either this or that

// let status1:string|boolean;
// status1="success";
// status1=true;
// status1=100;   //  x  error

// -----------------------------------------------------------------
//literal type
// let companies:"Auto-mate"|"Testing-company"|1233;
// companies="Auto-mate";
// companies='Testing-company';
// companies="zoho";  //x  error


// function report (status:"success"|"Failure"|"skip"){
//  console.log(status);

// }
// report("success");
// report("Fail");   // x  error

// ---------------------------------------------------------
//tuple  - order of element
// fixed num of elements as well as the dataype
// let person1:[string,number,string]=["jai",23,"playwright"]

// let person1:string|number[]=[23,"js",true]      // array
// --------------------------------------------------------------
// enum  - same as literal type  but recommended go with literal

// enum exectionResult{
//     pass="PASSED",
//     fail="FAILED",
//     skip="SKIPPED"
// }
// console.log(exectionResult.skip);

// ---------------------------------------------------------------
// type alias

// type productDetail={
//     type:string,
//     price:number,
//     stockAvailability:"In-Stock"|"Out-ofstock",
//     gst:number
// }

// let mobile:productDetail;
// mobile={
//     type:"Electronics",
//     price:50000,
//     stockAvailability:"In-Stock",
//     gst:5
// }

// let laptop:productDetail;
// laptop={
//     type:"Electronics",
//     price:150000,
//     stockAvailability:"Out-ofstock",
//     gst:8
// }
// ---------------------------------------------
//Type Assertion  - not change the value but consider as the type

// let result:any=123;
// console.log((result as string).split(""));  //or
// console.log(<string>result.toUpperCase());

// ---------------------------------------------------------------
//never    //  Throws an error  / keeps on working

// function crash():never{
//      throw new Error("something went wrong");
// }
// crash();

// function forEver():never{
//     while(true){
//         console.log("Still working-----------------")
//     }
// }
// forEver();

// --------------------------------------------------------
// Optional parameter    -->  ?

// function detail(name:string,id?:number){
//     console.log(`${name}  - ${id}`);
// }

// detail("jj",123);
// detail("aa");

// ------------------------------------------------------------
//  Default value of a parameter

// function detail(name:string, id:number, school:string="KHSS"){
//     console.log(`${name}  -  ${id}  -  ${school}`);
// }

// detail("aa",121);
// detail("ss",122);
// detail("jj",123,"AHSS");
