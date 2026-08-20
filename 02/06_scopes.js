    // let a = 10    
    // const b = 20  
    // var c = 300

// console.log(a);
// console.log(b);
// console.log(c);


  
// if (true) {
//     let a = 10   
//     const b = 20 
//     var c = 300   
//     //console.log("INNER", a);
// }

// console.log(a);// not define 
// console.log(b);// not define 
// console.log(c); // 300





// function one(){
//     const username = "hitesh"

//     function two(){
//         const website = "youtube"
//         console.log(username);
//     }
//     // console.log(website);  // not define 

//      two()    // hitesh  print if you outside also call the function oone 

// }
// one()


 

// if (true) {
//     const username = "hitesh"
//     if (username === "hitesh") {
//         const website = " youtube"
//         // console.log(username + website);  // hitesh website 
//     }
//     // console.log(website);  // not fefine 
// }

// console.log(username);   // not define 


// ++++++++++++++++++ interesting ++++++++++++++++++




// function addone(num){
//     return num + 1
// }
// console.log(addone(5)) // print 6



// const addTwo = function(num){
//     return num + 2
// }
// console.log(addTwo(5)); // 7

//...................

console.log(addone(5)) // print 6
function addone(num){
    return num + 1
}



console.log(addTwo(5)); // not accesing before initialization due to hoisting 
const addTwo = function(num){
    return num + 2
}
