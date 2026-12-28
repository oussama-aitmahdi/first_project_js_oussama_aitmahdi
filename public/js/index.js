// let bankaccounts = []
// let choice = ""
// while (true) {
//     choice = prompt("welcome choose between sign up / log in / change password")

//     if (choice = "sign up") {
//         console.log("welcome");
//         break
//     }else if (choice = "log in"){

//     }else if (choice = "change password"){

//     }
// }

class bankaccount {
    constructor(name) {
        this.name = name
        this.balance = 0
        this.transaction = []
    }

    deposit(amount){
        if (amount > 0) {
            this.balance = this.balance + amount
            this.transaction.push("deposited " + amount)
            console.log(this.name + " deposited " + amount );
            
        }else{
            console.log("impossible request");
        }
    }

    withdraw(amount){
        if (amount > this.balance){
            console.log("impossible request");
            
        }else{
            this.balance = this.balance - amount
            this.transaction.push("withdrawn " + amount)
            console.log(this.name + "withdrawn" + amount);

        }
    }

    history(){
        console.log("here is your history " + this.transaction);
        
    }

    loan(){

    }

    invest(){

    }


}

