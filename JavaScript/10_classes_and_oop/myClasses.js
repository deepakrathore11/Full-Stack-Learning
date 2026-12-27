// ES6 new syntax

class user {
    constructor(username, email, password){
        this.username = username
        this.email = email
        this.password = password
    }

    encryptPassword(){
        return `${this.password}abc`
    }
    changeUsername(){
        return `${this.username.toUpperCase()}`
    }
}


const coffee = new user("deepak", "deepak@g.com", "123")

console.log(coffee.encryptPassword());
console.log(coffee.changeUsername());


// behind the scene

function User(username, email, password){
        this.username = username
        this.email = email
        this.password = password
}

User.prototype.encryptPassword = function(){
    return `${this.password}abc`
}

User.prototype.changeUsername = function(){
    return `${this.username.toUpperCase()}`
}

const tea = new User("hitesh", "hitesh@g.com", "1234")

console.log(tea.changeUsername());
console.log(tea.encryptPassword());
