class User {
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`USERNAME is ${this.username}`);
    }
}

class Teacher extends User{                       // same as prototype
    constructor(username, email, password){
        super(username)                          // super keyword extended class me jakar username ki value ko fetch kr lenga yha pr hme context dene ki bhi jrurt nhi hai
        this.email = email
        this.password = password
    }

    addCourse(){
        console.log(`A new course was added by ${this.username}`);
    }
}

const chai = new Teacher("chai", "chai@teacher.com", "123")
chai.addCourse()     // a new course is added by by chai 
chai.logMe()         // username is chai
const masalaChai = new User("masalaChai")
chai.logMe()         // username is chai
masalaChai.logMe()   // username is masalachai
console.log(chai=== masalaChai)
console.log(chai instanceof User);