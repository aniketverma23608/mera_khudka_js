class User {
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`Username: ${this.username}`);
    }

     static createId(){
        return (Math.random()*10+1)
    }
}

const hitesh = new User("hitesh")
// console.log(hitesh.createId())        // after adding static we can not get access of createdid function

class Teacher extends User {
    constructor(username, email){
        super(username)
        this.email = email
    }
}

const iphone = new Teacher("iphone", "i@phone.com")

console.log(iphone.logMe());

console.log(iphone.createId()); // after adding static we can not get access of createdid function
                                // also it did not access to its child class 