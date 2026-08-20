const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hitesh"
}
// fetch from object ;
const {courseInstructor:ab} = course   
console.log(ab);
console.log(ab);
console.log(ab);
//OR//
// console.log(course.courseInstructor)
//OR//
// const {courseInstructor:Instructor} = course  //// sort method when we accces same thing multiple time 
// console.log(Instructor);
// console.log(Instructor);



 // bacakend se value aati hai jisme key value dono string hoti hai 
 // sometime api come in object form 
// // {
// //     "name": "hitesh",
// //     "coursename": "js in hindi",
// //     "price": "free"
// // }
//JASON API//   api call  matlab apna kaam dusre pr daal dena 
// jason array form me bhi aa skti hai
// [
//     {},
//     {},
//     {}
// ]