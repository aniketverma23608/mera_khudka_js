// let myName = "hitesh     "
// let mychannel = "chai     "
//   console.log(myName.length) // 11
// console.log(myName.trim().length);
// console.log(myName.trueLength);    // truelenght method bnana hai   ye sabse niche krenge phle samjhte hai 

//............................................................


// let myHeros = ["thor", "spiderman"]

// let heroPower = {
//     thor: "hammer",
//     spiderman: "sling",

//     getSpiderPower: function(){
//         console.log(`Spidy power is ${this.spiderman}`);
//     }
// }

// Object.prototype.hitesh = function(){                  // here we know object is top level herierchy so we add thsoi function in object and can access in everywhere object string array 
//                                                        // but if you add in array or string then you can excess in object 
//     console.log(`hitesh is present in all objects`);
// }

// Array.prototype.heyHitesh = function(){
//     console.log(`Hitesh says hello`);
// }

// heroPower.hitesh()    // hitesh is present in all objects
// myHeros.hitesh()      //hitesh is present in all objects
// myHeros.heyHitesh()   //Hitesh says hello
// heroPower.heyHitesh() // heyhitesh is not a function.

//..................................................................

// // inheritance

const User = {
    name: "chai",
    email: "chai@google.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport            // reference to teachingsupport  means TASupport can access the properties of TeachingSupport
}
// const st=TASupport.isAvailable;           // after giving refernce we can access and  that,s called the prototype inheritence 
// console.log(st);

// const stt=TeachingSupport.fullTime;       // undefined beacuse this cannot acces the properties of TASupport
// console.log(stt);

                             // .........................// 

// Teacher.__proto__ = User           // teacher ko reference of user given  YANI TEACHER ACCESS THE ALL PROPERTIES OF USER

// const st=Teacher.name;           
// console.log(st);

// const stt=User.makeVideo;       // undefined beacuse this cannot acces the properties of Teacher
// console.log(stt);
  
 
                           //............modern syntax...................//


Object.setPrototypeOf(TeachingSupport, Teacher)    // teching support ko teacher ki property ka sara acces de denag 
                                                // kaam vhi soch nyi (  __proto__:  name  )


const stt=TeachingSupport.makeVideo;    // true 
console.log(stt);

//..............................................................................


let anotherUsername = "ChaiAurCode     "

String.prototype.trueLength = function(){
    console.log(`${this}`);    // phle access le lo jiska bhi true length dena hai 
    console.log(`True length is: ${this.trim().length}`);    
}

anotherUsername.trueLength()
"hitesh".trueLength()
"iceTea".trueLength()