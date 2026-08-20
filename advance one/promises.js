// const promiseOne = new Promise(function(resolve, reject){
//     //Do an async task
//     // DB calls, cryptography, network
//     setTimeout(function(){
//         console.log('Async task is compelete');
//         resolve()
//     }, 1000)
// })

// promiseOne.then(function(){
//     console.log("Promise consumed");
// })

// //.........................................

// new Promise(function(resolve, reject){
//     setTimeout(function(){
//         console.log("Async task 2");
//         resolve()
//     }, 1000)

// }).then(function(){
//     console.log("Async 2 resolved");
// })

// //..........................................


// const promiseThree = new Promise(function(resolve, reject){
//     setTimeout(function(){
//         resolve({username: "Chai", email: "chai@example.com"})
//     }, 1000)
// })

// promiseThree.then(function(user){
//     console.log(user);
// })
//.......................................................
// new Promise( function( resolve ,reject )
// {
//     setTimeout(function()
// {
//     console.log(" tpatap ");
//    resolve({ username :" bhsodike " , email :" bhosdike@gmail.com"})
// } ,1000 )
    
// }).then(function(luada)
// {
//     console.log( luada) ;
// })


//........................................................



// const promiseFour = new Promise(function(resolve, reject){
//     setTimeout(function(){
//         let error = true
//         if (!error) {
//             resolve({username: "hitesh", password: "123"})
//         } else {
//             reject('ERROR: Something went wrong')
//         }
//     }, 1000)
// })

//  promiseFour
//  .then((user) => {
//     console.log(user);            // you can chaninhg not store and print 
//     return user.username
// }).then((username) => {
//     console.log(username);
// }).catch(function(error){    // .catch lagna pdenga kyuki reject hai means error hai 
//     console.log(error);
// }).finally(() => console.log("The promise is either resolved or rejected"))     //  ye to chalenga  hi chalenga 

//......................................................

// const promiseFive = new Promise(function(resolve, reject){
//     setTimeout(function(){
//         let error = true
//         if (!error) {
//             resolve({username: "javascript", password: "123"})
//         } else {
//             reject('ERROR: JS went wrong')
//         }
//     }, 1000)
// });

//......................................................

// async function consumepromiseFive(){
//     const respone =await promiseFive ;        // if error come it show an error ki try
//                                                //   catch block ka use nhi kiye ho 
//     console.log(response);                    
// }
// consumepromiseFive() ;



// async function consumePromiseFive(){    // you can acces using asyn await which is  wait to completed work if not completed then give you errors 
//     try {
//         const response = await promiseFive   // here we use try cache block too handleing error 
//         console.log(response);
//     } catch (error) {
//         console.log(error);
//     }
// }

// consumePromiseFive()

//.......................................

// async function getAllUsers(){
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')   // fetch phle ek network library thi ab ek object hai 
//                                         // network req hai so hm log await us kreneg 
//         const data = await response.json()     // string me aa rha hai es lliey ham logo ne json me convert kr liya 
//         console.log(data);         // users nhi denga kyuki error aa skti hai try catch me dalte hai 
//     } catch (error) {
//         console.log("E: ", error);
//     }
// }

// getAllUsers()

//........................................

fetch('https://api.github.com/users/hiteshchoudhary')
.then((response) => {
    return response.json()
})
.then((data) => {          // handle krenaga
    console.log(data);
})
.catch((error) => console.log(error))    // error handle krenga 
 
// promise.all
// // yes this is also available, kuch reading aap b kro.