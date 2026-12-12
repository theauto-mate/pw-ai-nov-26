// synchronous    -  sequential process
// Asynchronous   -  non sequential process

//synchronous
// console.log("start");
// console.log("Middle");
// console.log("End");

// console.log("start");

// setTimeout(()=>{
// console.log("Middle");
// },2000);   //2 sec

// console.log("End");

// promise use to handle the asynchronous function

// promise  --> cond
//          -->success     - resolve     - then(variable)
//          -->failure     - reject      - catch(variable)


function fetchData(){
    return new Promise((resolve,reject)=>{
        let success=false;

        if(success){
            resolve("Data fetched successfully");
        }
        else{
            reject("Error while fetching data");
        }
    })
}
fetchData().then((data)=>{
    console.log(data);
}).catch((error)=>{
    console.log(error);
})

// ---------------------------------------------

// function fetchData(){
//     return new Promise((resolve)=>{
//        setTimeout(()=>{
//              resolve("Data received");
//        },3000);    //3 sec
       
//     })
// }

// fetchData().then((data)=>{
//     console.log(data);
// })

// -------------------------------------------
function fetchData(){
    return new Promise((resolve)=>{
       setTimeout(()=>{
             resolve("Data received");
       },3000);    //3 sec
       
    })
}

// with await and async
async function getData(){
    let data=await fetchData();    
    console.log(data);
}

//without await and async
function getData(){
    let data=fetchData();     
    console.log(data);
}      //Promise { <pending> }    - exit

getData();