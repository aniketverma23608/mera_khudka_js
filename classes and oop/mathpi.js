// const descripter = Object.getOwnPropertyDescriptor(Math, "PI")  // value =pi_value;
                                                                // writable=false;
                                                                // enumerable=false ;
                                                                // configuration =false;

// console.log(descripter);

// console.log(Math.PI);   //3.14
// Math.PI = 5             // overwrite
// console.log(Math.PI);   // 3.14 ese chnage nhi ho skti 



///..................................................................

// const mynewobject=Object.create(null);


//..............................
const chai = {
   
    name: 'ginger chai'
    ,
    price: 250,
    isAvailable: true,

    orderChai: function(){
        console.log("chai nhi bni");
    }
}

console.log(Object.getOwnPropertyDescriptor(chai, "name"));


for (let [key, value] of Object.entries(chai)) {
    if (typeof value !== 'function') {
        
        console.log(`${key} : ${value}`);                 // name: 'ginger chai',
                                                          //      price: 250,                                            
    }                                                     //      isAvailable: true,
}






 //now we can change the property 

Object.defineProperty(chai, 'name', {
    writable: false
    // enumerable: false   
    
})



chai.name = "masala chai";   //  after propery updataion to writable becomes false , name value cann,t be overwritten 

console.log(chai.name);



console.log(Object.getOwnPropertyDescriptor(chai, "name"));


chai.name = "masala chai";  //  after propery updataion to writable becomes false , name value cann,t be overwritten 
console.log(chai.name);

for (let [key, value] of Object.entries(chai)) {        // if we makes enumerbale false than itration on that value stopeed 
    if (typeof value !== 'function') {
        
        console.log(`${key} : ${value}`);
    }
}