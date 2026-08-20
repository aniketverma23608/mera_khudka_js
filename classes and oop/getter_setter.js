class User {
    constructor(email, password){
        this.email = email;
        this.password = password
    }
 // getter and setter use when we did not want to access of something 
 // andalways need to define getter and setter if you need getter  chaheh setter ko empty bhej do 
    get email(){
        return this._email.toUpperCase()
    }
    set email(value){
        this._email = value
    }
  //  maximum cal stack problem so we resolve using add(_) or new property  in the getter and setter 
    get password(){
        return `${this._password}hitesh`
    }

    set password(value){
        this._password = value
    }
}

const hitesh = new User("h@hitesh.ai", "abc")
console.log(hitesh.email);