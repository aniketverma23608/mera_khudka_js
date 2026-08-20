// object singleton// 
// const tinderUser=new object()//this is singlton onject//
//const tinderUser={} //non singlton//
//....................
const tinderUser ={}
tinderUser.id="247243"
tinderUser.name="aniket"
tinderUser.isLoggedIN=true
// console.log(tinderUser)
// console.log(tinderUser)
// console.log(Object.keys(tinderUser));  // array me sari key combine krke de  denga 
// console.log(Object.values(tinderUser));   // array me sari value combine krke de  denga 
// console.log(Object.entries(tinderUser));  // array me separte krke sari entrii de denga 
console.log(tinderUser.hasOwnProperty('isLOGGED)IN'))  //false
console.log(tinderUser.hasOwnProperty('isLoggedIN'))    //true 




// const newUser={ 
//     fullname:{
//         email:"ap3428@gamil.com",
//         userfullname:{
//                    firstname:"aniket",
//                  lastname:"verma",
//                 }
//                 }
//             }
        

//    console.log(newUser.fullname) ; 
// console.log(newUser.fullname.userfullname.firstname);

//............


const obj1={1:"a",2:"b"}
const obj2={3:"c",4:"d"}
// const obj4={5:"n",6:"i"}
// const obj5={obj1,obj2}//  not merge object ke andr object ;
// console.log(obj5); 

// const obj3 = Object.assign(obj1,obj2) // merge correctly 
// console.log(obj3);

// const obj3={...obj1,...obj2} //most important
// console.log(obj3);

//  const obj3 = Object.assign({},obj1,obj2,obj4) // {} insure the garanty all are  merge in one
// console.log(obj3);


const arrayofobject=[
    {
id:"34567",
memberno:"345678"
    },
     {
    id:"345678..",
    memberno:"345678"
    }, 
    {
        id:"34567",
        memberno:"345678"
     }
                     ]


console.log(arrayofobject)
console.log(arrayofobject[1].id);
