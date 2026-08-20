// function SetUsername(username){
//     //complex DB calls
//     this.username = username
//     console.log("called");
// }
// function createUser(username, email, password){
//      SetUsername(username)                               // setUsername call honga lekin apna kaam krte hi variable ko call stack se delete kr denga 
//     this.email = email
//     this.password = password
// }

// const chai = new createUser("chai", "chai@fb.com", "123")    
// console.log(chai);                                          // uper caal krke segusername ka refrence nhi mil pa rha hai so this print  // {eamils:"chai@fb.com",password "123"}

//...................................................


function SetUsername(username){
    //complex DB calls
    this.username = username
    console.log("called");
}
function createUser(username, email, password){
     SetUsername.call(this,username)   // (.call) call krke reference ko store krta hai aur(this,) current context  call krne wale ko  wale ko tranfer kr deta hai 
    this.email = email
    this.password = password
}

const chai = new createUser("chai", "chai@fb.com", "123")     // 
console.log(chai);





