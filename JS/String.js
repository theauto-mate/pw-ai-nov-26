// string  - anything that enclosed within a  =:   " " /' ' /` `
//immmutable

//toUpperCase
// let name1="automation";
// let name2=name1.toUpperCase();
// console.log(name2);

//toLowerCase()
// let name1="AUTOMATION";
// let name2=name1.toLowerCase();
// console.log(name2);

//trim()
// let comp="    Automation   Testing    ";
// let comp1=comp.trim();
// console.log(comp1);

// //trimStart()
// let comp="    Automation   Testing    ";
// let comp1=comp.trimStart();
// console.log(comp1);


//trimEnd()
// let comp="    Automation   Testing    ";
// let comp1=comp.trimEnd();
// console.log(comp1);

//replace
// let language="javascript is a programming javascript lang";
// // let lang=language.replace("javascript","js");  //it only replace the first occurence
// let lang=language.replace(/Javascript/i,"js");  //to ignore case
// console.log(lang);

//replaceAll
// let language="javascript is a programming javascript lang";
// // // let lang=language.replaceAll("javascript","js");  //it  replace the all occurence
// let lang=language.replaceAll(/Javascript/gi,"js");  //to ignore case
// console.log(lang);

// let lang="Javascript";
// let lang1=lang.replace("a", "#");
// console.log(lang1);

// let lang="Javascript";
// let lang1=lang.replaceAll("a", "#");
// console.log(lang1);

//includes()
// let comp="Automation is a training mate testing";
// let comp1=comp.includes("Auto");
// console.log(comp1);

//length
//     12345
// let a="hello ";
// console.log(a.length);

//charAt()
//     01234
// let a="hello world";
// console.log(a);   //hello
// console.log(a.charAt());  //h
// console.log(a.charAt(3));   //l
// console.log(a.charAt(a.length-1));


// let a='Hello world';
// console.log(a.indexOf("o"));
// console.log(a.lastIndexOf("o"));


// includes("value") -  " it check the value that inside or not  "   - true /false
//indexof("a")  - it returns the index position


// let a="it check the value that inside or not - true /false";
// console.log(a.charAt(a.length-1));


// let a="hello";
// console.log(a.charAt(5));    //  " "
// console.log(a[5]);           //undefined

//subString()
// let a="automation";
// // let a1=a.substring(0,4);     //auto
// // let a1=a.substring(4,0);     //auto  [swap automatically]
// // let a1=a.substring(-3);       //0     -  [automation]
//  let a1=a.substring(2);          //tomation
// console.log(a1);

//slice()
//     01234          -  +ve indexing
// let a="automation";
//        -4-3-2-1    -   -ve indexing


// console.log(a.slice(0,4));   //auto
// console.log(a.slice(4,0));      // cant able to swap
// console.log(a.slice(-5));          //ation   [it supports the negative indexig]
// console.log(a.slice(-5,-2));      //ati
// -5  -4  -3  -2  -1


//split 
// let ins= "Javascript playwright framework";
// let ins1=ins.split(" ");
// console.log(ins1);


// let ins= "Javascript-playwright-framework";
// let ins1=ins.split("-");
// console.log(ins1);


// let sentence ="automationtesting";                //testing
// let a=sentence.charAt(0).toUpperCase()+sentence.slice(1);
// //              t     -     T     +    esting  
// console.log(a);



// let sentence ="automationtesting";                //testing
// let a=sentence.charAt(11).toUpperCase()+sentence.slice(1);
// //              t     -     T     +    esting  
// console.log(a);



// let message = "Your order #45821 has been placed successfully"; 
// //  let message ="your order id #45821"

// let msg=message.split("#")[1].split(" ")[0];
// console.log(msg);                           //45821
// // // let msg=message.split("#");      //[ 'Your order ', '45821 has been placed successfully' ]
// let msg=message.split("#")[1];      //45821 has been placed successfully
// let msg1=msg.split(" ")[0];            //[ '45821', 'has', 'been', 'placed', 'successfully' ]  
// console.log(msg1);              


// let pagination = "Page 5 of 25"; //“Page 10 of 25"
// let page=pagination.split(" ")[1];
// console.log(page);