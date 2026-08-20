//  shallow copy :give refernce of orginal ;
//  deep copy : not give reference only copy

const myArr=[0,1,2,3,4,5,6,7]
// const myHeros=["shaktiman","doremon","pikachow"]
// const myArr2=new Array(1,2,3,4); // array be ek object hai 
// console.log(myArr[1]);   //1
// console.log(myHeros[2]);  //pikachow
// console.log(myArr2[2]);   //3



// ARRAY methods//
// myArr.push(10);//last me no put kr deta hai//
// myArr.push(9),
// myArr.pop();  //eska kaam last element htana hai//
// myArr.unshift(9) //start me number add krna // time consuming hai 
// myArr.shift()  //first number ko hta deta hai//
// console.log(myArr.includes(9));//existence in true false//
// console.log(myArr.indexOf(3));// existence with number//
// const newArr=myArr.join()// element ko bind krke string me vconvert kr denga 
// console.log(myArr);
// console.log(typeof newArr);
// console.log(newArr)


//slice,splice//
console.log("A ",myArr);
const myn1=myArr.slice(1,4); //give element from 1 to 4-1;
console.log(myn1)
console.log("b ",myArr);
const myn2=myArr.splice(1,4);//ye array me bhi kut krke change kr deta hai// aur jo index doge uske pure elemen denga .
console.log(myn2);
console.log("c",myArr);


// const friend1=["ayush","aniket","parth","shivam"]
// const friend2=["sachin","harsh","umang"]
// const friend3=["satyam","sunny"]
// friend1.push(friend2);// ye array me array dalta hai// merge nhi karta hia 
// console.log(friend1);
// console.log(friend1[4][0]);

//merge array 
// const allFriends=friend1.concat(friend2) ///ye array me array element dlta hai//

// mereg ke liye apread operator ka bhi use kr skte hai
// const allFriends =[...friend1,...friend2,...friend3]
// const allNallheFriends =[...friend1,...friend3]
// console.log(allFriends)
// console.log(allNallheFriends)


// const realAnotherarray=[1,2,3,4,[5,6,7,8],[11,12,13,14],[9,10]];
// const realArray=realAnotherarray.flat(Infinity). help in spread out element in on earray in place of infinity we give the deapth
// console.log(realArray);


// console.log(Array.isArray("aniket")) //  give false because it is not a array
// console.log(Array.from("aniket"))  // convert in array 
// console.log(Array.from({name:"hitesh"}))// interesting because ye samajah nhi pata kis base pr array me convert kru 
// so ye empty array de deta hai ;

// let score1=100
// let score2=300
// let score3=600
// let score4="aniket"
// let score5=true
// console.log(Array.of(score1,score2,score3,score4,score5)); convert in array and return 