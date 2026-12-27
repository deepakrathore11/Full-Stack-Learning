// let myName = "Deepak    "
// console.log(myName.trim());



let myHeros = ["thor", "spiderman"]

let heroPower = {
    thor: "hammer",
    spiderman: "sling",

    getSpiderPower: function(){
        console.log(`Spidy power is ${this.spiderman}`);
        
    }
}
Object.prototype.deepak = function(){
    console.log(`deepak is present in all objects`);
    
}
Array.prototype.heyDeepak = function(){
    console.log(`Deepak says hey`);
    
}

// heroPower.deepak()
// myHeros.deepak()
// myHeros.heyDeepak()
// heroPower.heyDeepak()


// inheritance


const user = {
    name: "Deepk",
    email: "deepak@gmail.com"
}

const youtuber = {
    makeVideo: true
}

const youtubeAccount = {
    isAvailable: false
}

const ytSupport = {
    support: 'reply',
    fullTime: true,
    __proto__: youtubeAccount // old approch
}

youtuber.__proto__ = user // old approch

// modern syntax
Object.setPrototypeOf(youtubeAccount, youtuber)



let anotherUsername = "CoffeeAurCode     "

String.prototype.trueLength = function(){
    console.log(`${this}`);
    console.log(`True length is: ${this.trim().length}`);
    
}

anotherUsername.trueLength()


"  Deepak   ".trueLength()
"  Rathore  ".trueLength()