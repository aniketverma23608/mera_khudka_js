// for in loop 

// const myObject = {
//     js: 'javascript',
//     cpp: 'C++',
//     rb: "ruby",
//     swift: "swift by apple"
// }

// for (const key in myObject) {
//     //console.log(`${key} shortcut is for ${myObject[key]}`);
// }

//...............................


// const programming = ["js", "rb", "py", "java", "cpp"]

// for (const key in programming) {    // in case of for in loop when we iterate in array key give a index
//     //console.log(programming[key]);
// }



//.........................


const map = new Map()
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")
map.set('IN', "India")

for (const [key,value] in map) {     // in case for in loop map are not iteratble
    console.log(key ,value);
}
