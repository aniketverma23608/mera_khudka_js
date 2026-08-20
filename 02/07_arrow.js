// this use for current context means object ke scopes ke variable ko acces krne ke liye
const user = {
    username: "hitesh",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username} , welcome to website`);
        console.log(this); // give every information about object  
    }

}

// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

// console.log(this); // give empty because we code on node i
// if same we run in console this give information about window objecet 

//..............................

// function chai(){
//     let username = "hitesh"
//     console.log(this.username); // its give lots of global value time fetch etc .....
//     console.log(this.username); // not use in the functions  give undefined 
// }

// chai()

//.......................


// const chai = function () {
//     let username = "hitesh"
//     //     console.log(this); // its give lots of global value time fetch etc .....
//     console.log(this.username); // not use in the functions  give undefined 
// }
// chai()


//...............................
// arrow functions
const chai =  () => {
    let username = "hitesh"
    console.log(this);  //{}
     console.log(this.username); // not use in the functions  give undefined 
// }
}
// chai()

//............................

// const addTwo = (num1, num2) => {
//     return num1 + num2
// }
// console.log(addTwo(3, 4))   // 7


// const addTwo = (num1, num2) =>  num1 + num2  // arrow function anaother reprentation of implicit return no need to write return
    //or
// const addTwo = (num1, num2) => ( num1 + num2 )
// console.log(addTwo(3, 4))




const addTwo = (num1, num2) => ({username: "hitesh"})


console.log(addTwo(3, 4)) // {username :"hitesh "}

