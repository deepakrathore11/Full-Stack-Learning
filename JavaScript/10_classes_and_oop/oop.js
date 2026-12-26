const user = {
    username: "deepak",
    loginCount: 8,
    signedIn: true,


    getUserDetails: function(){
        // console.log("Got user details from database");
        // console.log(`Username: ${this.username}`);
        // console.log(this);
        
        
    }
}

// console.log(user.username)
// console.log(user.getUserDetails())
// console.log(this);


function User(username, loginCount, isLoggedIn){
    this.username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn;

    this.greeting = function(){
        console.log(`Welcome ${this.username}`);
        
    }

    return this
}


const userOne = new User("Deepak", 12, true)
const userTwo = new User("Hitesh", 15, false)

// console.log(userOne);
// console.log(userTwo);

console.log(userOne.constructor);

// instanceof

console.log(userOne instanceof User);   // true
console.log(userTwo instanceof User);   // true
console.log(userOne instanceof Object); // true (kyunki User instance bhi ek Object hai)
console.log(userOne instanceof Array);  // false