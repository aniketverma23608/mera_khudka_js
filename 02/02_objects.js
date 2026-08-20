//singleton//  if you make object from constructor than this is a singleton .
// object literals se bnaye  to singlton nhi bnta 

// in object we can define our own keys and value 

//object literals
const mySym=Symbol("key1")
const jsuser={
    name:"aniket",
    "full name": "aniket verma",
    location:"sultanpur",
    mySym:"my key1",              // eska type string honga
    [mySym]:"my key1",            // ese symbol ki use ke liye square brecket ka use compulsory hai
    email:"ap3438037@gmail.com",
    age:19,
    isLoggedIn:false,
    lastloginday:["monday","tuesday"]
}
console.log(jsuser)
// console.log((jsuser.email)) // its not good habit 
// console.log(jsuser["email"])  //kyuki email ek string hai to esme paranthesis lgana pdenga
// console.log(jsuser.email)
// console.log(jsuser.mySym)
// console.log(jsuser[mySym])
// // console.log(jsuser.full name);   // in this case we can,t access using . so avoid it 
// console.log(jsuser["full name"]); //  alwaysa use this ;

// object ki values per overwrite krna ho to . dot se acces krke overwrite kro.

// Object.freeze="ap3438037@gmail.com"  // using freeze no changes propogate on email
// Object.freeze(jsuser);
// jsuser.email="aniketverma241303@gmail.com"
// console.log(jsuser);


jsuser.greeting1=function(){console.log("hello.js.user");}
jsuser.greeting2=function(){console.log(`hello moto,${this.name}`);} // jis object ke andar bna rhe ho function thi suski property ko btata hai aur access krta hai 

console.log(jsuser.greeting1());
console.log(jsuser.greeting2());
