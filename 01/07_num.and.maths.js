//******************number************
const score= 400
console.log(score);


const balance=new Number(100);
console.log(balance);

console.log(balance.toString().length);
console.log(balance.toFixed(2));  // value ke baad decimal and zeros lga denga 100.00

const otherNumber=23.8966
console.log(otherNumber.toPrecision(3)) // give precise value on digit  .

const hundreds=100000000
console.log(hundreds.toLocaleString()); // by default us based separate but now are update othwerwise use below formet ;
console.log(hundreds.toLocaleString('en-IN'));


// // +++++++++++++ Maths +++++++++++++++++++++++++++++

// // console.log(Math);   // object contain many methods 
// // console.log(Math.abs(-4));    // 4
// // console.log(Math.round(4.6));  // 4
// // console.log(Math.ceil(4.2));   //5
// // console.log(Math.floor(4.9));   // 4/*only decimal ke phle li value lenga*/
// // console.log(Math.min(4, 3, 6, 8));
// // console.log(Math.max(4, 3, 6, 8));

// console.log(Math.random());  // give value always bw  0 to 1 ;
// console.log((Math.random()*10) + 1);
// console.log(Math.floor(Math.random()*10) + 1);   // /*1 se kam  na ho point me bhi na ho es liye floor value */

// const min = 10
// const max = 20

// console.log(Math.floor(Math.random() * (max - min + 1)) + min)    /*10 se kam na 20 se jyada na ho point me bhi na ho*/
