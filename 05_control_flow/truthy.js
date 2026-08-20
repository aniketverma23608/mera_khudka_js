const userEmail = []  //  empty array contains true value

if (userEmail) {
    console.log("Got user email");  //  Got user email   
} else {
    console.log("Don't have user email");
}

// for checking an array use

// if (userEmail.length === 0) {
//     console.log("Array is empty");
// }

//..............................

// falsy values

// false, 0, -0, BigInt 0n, "", null, undefined, NaN

//truthy values
// "0", 'false', " ", [], {}, function(){}


// for checking an object is empty or not 

const emptyObj = {}
if (Object.keys(emptyObj).length === 0) {     //Object.keys(emptyObj) this give object keys in array form 
    console.log("Object is empty");
}

// Nullish Coalescing Operator (??): null undefined

let val1;
// val1 = 5 ?? 10          //5
// val1 = null ?? 10       //10
// val1 = undefined ?? 15   //15
val1 = null ?? 10 ?? 20      //10

console.log(val1);

//........................

// Terniary Operator

// condition ? true : false

const iceTeaPrice = 100
iceTeaPrice <= 80 ? console.log("less than 80") : console.log("more than 80")