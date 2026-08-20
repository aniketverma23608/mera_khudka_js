// const user = {
//     username: "hitesh",
//     loginCount: 8,
//     signedIn: true

// }
// console.log(user.username) // hitesh 

//.......................................................

// const user1 = {
//     username: "hitesh",
//     loginCount: 8,
//     signedIn: true,

//     getUserDetails: function(){
//         console.log("Got user details from database");
//         console.log(`Username: ${this.username}`);   // bahar se saman lena hai esliye this.username krna pdenaga
//         console.log(this);
//     }

// }

// console.log(user1.username) // hitesh 
// console.log(user1.getUserDetails());
// console.log(this);  //{} global variable wmpty hai abhi if you run in chrome thna give a lot of content 


// supoose if we need same user2 so we need to write again but here we use a constructor function .

//.................................

// function User(username, loginCount, isLoggedIn){
//     this.username = username;             // this ek object hai usme khuch bhi value daal skte hai 
//     this.loginCount = loginCount;
//     this.isLoggedIn = isLoggedIn

//     return this
// }

// const userOne =  User("hitesh", 12, true)  
// console.log(userOne);                        //"hitesh", 12, true
// const userTwo =  User("aniket", 13, false)  
// console.log(userOne);                         //aniket", 13, false  because here we did not use new keyword so this usertwo function overwrite the userone value 
// console.log(userTwo);                        //aniket", 13, false


//...................................................


// function User(username, loginCount, isLoggedIn){
//     this.username = username;             // this ek object hai usme khuch bhi value daal skte hai 
//     this.loginCount = loginCount;
//     this.isLoggedIn = isLoggedIn


//     return this //  return this is implicitly define so we did not need to write return this here
// }

// const userOne = new User("hitesh", 12, true)          // new keyword is construction function which give a new context (copy ) without effect any other ;
// const userTwo = new User("ChaiAurCode", 11, false)
// console.log(userOne);             // hitesh", 12, true
// console.log(userTwo);             //  "ChaiAurCode", 11, false

//.......................................................................
//  using new keyword 
//  1:a new object is created ;
//  2: a constructor function call by new keywords and all arguments passed inside it and give ;
//  3: (this keyword) arguments jo hm logo ne likhe hai vo enject ho jate hai ;
//  4: we get it 

// //...............................................................................


function User(username, loginCount, isLoggedIn){
    this.username = username;             // this ek object hai usme khuch bhi value daal skte hai 
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn

    this.greeting = function(){
        console.log(`Welcome ${this.username}`);

    }

    return this
}

const userOne = new User("hitesh", 12, true)          // new keyword is construction function which give a new context without effect any other
const userTwo = new User("ChaiAurCode", 11, false)
// console.log(userOne);        // username, loginCount, isLoggedIn , grettings
// console.log(userTwo);       // username, loginCount, isLoggedIn  , greetings

console.log(userOne.constructor);  // khud ka refrence denga 


console.log( userOne instanceof User) ;    //  its chcek that userone is the part of user or not

console.log( userTwo instanceof User) ;
