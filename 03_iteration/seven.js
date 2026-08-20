//..........High order array loops
const myNumers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
//const newNums = myNumers.map( (num) => { return num + 10})   // work same as . filter return the value ;
// console.log(newNums);

//.....................

const newNums = myNumers
                .map((num) => num * 10 )
                .map( (num) => num + 1)
                //.map( (num) => num >= 40)   // its give true false true false but all 
                .filter( (num) => num >= 40)   // its give values which satisfy the values ;
console.log(newNums);

//.................................