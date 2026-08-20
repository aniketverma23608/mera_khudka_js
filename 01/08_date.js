//date
// let myDate =new Date() // date ka ek object ya instance.date ek object hi hai js me okk
// console.log(myDate);
// console.log(myDate.toString()); //in organize way date
// console.log(myDate.toDateString());  //  day month date year 
// console.log(myDate.toLocaleString());//   23/01/2026 , with time;
// console.log(myDate.toLocaleDateString());  23/01/2026

// apni date ko initialize krna ......
// let myCreatedDate=new Date(2023,0,24)
// console.log(myCreatedDate.toDateString());


// apni date and time ko initialize krna ......
// let myCreatedDate=new Date(2023,0,24,15,3)
// console.log(myCreatedDate.toLocaleString());


//  let myCreatedDate=new Date("2025-01-11") // when we use this type then month start from 1
//  let myCreatedDate=new Date("01,20,2025")
//  console.log(myCreatedDate.toDateString());

//  let myTimestamp=Date.now()
//  console.log(myTimestamp); // give ms value from 1jan 1970 .

 //for comparing timestamp with date 
//  console.log(myCreatedDate.getTime());  //  timestamp me vaue aa jayengi


// let myTimestamp =Date.now();
//  console.log(Math.floor(Date.now()/1000)); // for converting in seconds.


// let newDate=new Date()
// console.log(newDate);
// console.log(newDate.getMonth()+1); //getmonth+1 becaunsa month start from zero
// console.log(newDate.getDay()); // from monday 


// Interview Point: toLocaleString(), toLocaleDateString(), aur toLocaleTimeString() Date object ko modify nahi karte.
//  Ye sirf formatted string return karte hain, isliye unka return value console.log() ya kisi variable me store karna hota hai.
// const newDate = new Date();
// console.log(
//     newDate.toLocaleString('default', {
//        weekday: "long",
//         year: "numeric",
//         month: "long",
//         day: "numeric",
//         timeZone: "Asia/Kolkata"
//     })
// );

// const date = new Date();

// console.log(date.toLocaleString("en-US", {
//     timeZone: "Asia/Kolkata"
// }));

// console.log(date.toLocaleString("en-US", {
//     timeZone: "America/New_York"
// }));


