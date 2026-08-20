// Immediately Invoked Function Expressions (IIFE)
// global scope ke pollution se problem hoti hai kai baar global scope le variables ke pollution ko htan eke liye iife ka use kiya 

(function chai(){
    // named IIFE
    console.log(`DB CONNECTED`);
})();   // in iife case ; it is compulsory beacause it does not know where we should stop 


//.............

 (() => {
    console.log(`DB CONNECTED 1`);
} )() ;

//............


( (name) => {
    console.log(`DB CONNECTED TWO ${name}`);
} )('hitesh')

// (first fo rfunction definition )( second for function execution)