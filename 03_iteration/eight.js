//..............array reduce()
//.............. filter map and reduce

// const myNums = [1, 2, 3]
// const myTotal = myNums.reduce(function (acc, currval) {
//     console.log(`acc: ${acc} and currval: ${currval}`);
//     return acc + currval
// }, 0)
// console.log(myTotal);    // acc 0 ,cur 1;
                         // acc 1 ,curr 2;
                         //acc 3  ,curr 3;     
 
//........................

// const myNums = [1, 2, 3]
// const myTotal = myNums.reduce( (acc, curr) => acc+curr, 0)
// console.log(myTotal); //  6 


//.................

const shoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName: "py course",
        price: 999
    },
    {
        itemName: "mobile dev course",
        price: 5999
    },
    {
        itemName: "data science course",
        price: 12999
    },
]

const priceToPay = shoppingCart.reduce((acc, item) => acc + item.price, 0)

console.log(priceToPay); //... 22996

//  .reduce and niche likhe sum me addition samme work hai bs .reduce me accumulator me 0 value de det ahi vo current me add krta jata hia 

let sum=0;
for(let i=0;i<shoppingCart.length ;i++)
{
    sum=sum+shoppingCart[i].price;

}
console.log(sum);  ////... 22996