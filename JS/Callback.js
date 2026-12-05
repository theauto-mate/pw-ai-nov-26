
// number,string,boolean,array,object,function
// let a=

// function print(){
//     console.log("Name is ram");
// }

// function personDetail(printName){

//     printName();
    
// }
// personDetail(print);

// ----------------------------------------
// function print(personName){
//     console.log(`person name is - ${personName}`);
// }

// //                     jai    print(personName)
// function personDetail(name,printName){
//     printName(name);
// }

// personDetail("jai",print);

// ---------------------------------------

// function output(result){
//     console.log(` Result is  :${result}`);
// }

// function calculator(a,b,callback){
//     const value=a+b;    //a=2   b=3
//     callback(value);    //output(5)

// }
// calculator(2,3,output);

// ---------------------------------------------------
// function output(name , callback){
//     console.log(`name  is  :${name}`);
//     callback();
// }

// output("Rishi",function(){
//     console.log("This is a annonymous callback function");
// })


// --------------------------------------------------------

function output(name , callback){
   
    console.log(`name  is  :${name}  `);
    callback();
    
}

output("Rishi",()=>{
    console.log("This is a arrow callback function");
})

output("Jai",()=>{
    console.log("This --------- arrow callback function");
})

// ------------------------------------------------

function print(){
    console.log("Hello everyone");
}

function output(callback){
    callback();
}

output(print);
