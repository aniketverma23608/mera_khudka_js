// datatypes are basically two types based on stoage in memory 
//  Primitive
//In a dynamically typed language, you don't need to declare the data type of a variable.
//  The type is determined automatically at runtime, and the same variable can hold different types of values.
// changes are performed in copy 
//  7 types : String, Number, Boolearn, null, undefined, Symbol, BigInt

// const score = 100
// const scoreValue = 100.3

// const isLoggedIn = false
// const outsideTemp = null
// let userEmail;

// const id = Symbol('123')          // symbol ka us ekrte hi value ko unique kr deta hai 
// const anotherId = Symbol('123')  // chahe hi niche ke symbol me value sam ehai but jab comapre kronge to false aayenga.

// console.log(id === anotherId);      // give false

// // const bigNumber = 34565435766543567n   // n lgane ke baad ye number bigint bn gya 

// koi bhi bda no likh kr n lga vo vo bigInt datatype me store ho jayenga



// // Reference (Non primitive)     cahnges in direct memory 

// // Array, Objects, Functions

// const heros = ["shaktiman", "naagraj", "doga"];
// let myObj = {
//     name: "hitesh",
//     age: 22,
// }


// const myFunction = function(){
//     console.log("Hello world")}
//     myFunction()  <<<<< print krane ke liye

// const myFunction = ()=>{
//     console.log("Hello world");
// }

    
// function myFunction(){
//     console.log("hsdjfk")
// }

// console.log(typeof anotherId);

// https://262.ecma-international.org/5.1/#sec-11.4.3


// myFunction()

// .....................memory
// stack(for primitive datatypeS) Heap (for non primitivedattypes)
// stack......

// let myyoutubename ="aniketcoder"
// let anotheryoutubename=myyoutubename
// console.log(anotheryoutubename)
// anotheryoutubename="jatincoder"
// console.log(myyoutubename);      //  "aniketcoder"
// console.log(anotheryoutubename);  // "jatincoder"
// // only change your copy not value



// heap.....
let userone ={

    email:"ap3438037@gmail.com",
    upi:"9559428@ybl"
}
let usertwo=userone;
usertwo.email="aniketverma@23123"
console.log(usertwo.email);   // "aniketverma@23123"
console.log(userone.email);   //"aniketverma@23123"
// using premitive data type give you a reference of memory where original data are stored 
// so changes in copy also cahnges in main data ;