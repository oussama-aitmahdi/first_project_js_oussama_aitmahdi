

class bankaccount {
    constructor(owner , password ,balance , age ,email) {
        this.owner = owner
        this.password = password
        this.balance = Number(balance)
        this.age = Number(age)
        this.email = email
        this.transaction = []
    }

    deposit(amount){
        if (amount > 0 && amount <= 1000) {
            this.balance = this.balance + amount
            this.transaction.push("deposited " + amount)
            console.log(this.owner + " deposited " + amount );
            
        }else{
            console.log("impossible request");
        }
    }

    withdraw(amount){
        if (amount > this.balance || amount <= 0 ){
            console.log("impossible request");
            
        }else{
            this.balance = this.balance - amount
            this.transaction.push("withdrawn " + amount)
            console.log(this.owner + "withdrawn" + amount);

        }
    }

    history(){
        console.log("here is your history " + this.transaction);
        
    }

    checkname(name_check){

    // let check_size = name_check.replaceAll(" ", "")
    // while(check_size.length < 5){
    //     name_check = prompt("You Should Enter a name contain 5 caracters or equal")
    // }
    // let check_capitalize = name_check.trim() 

    // check_capitalize = check_capitalize.charAt(0).toUpperCase() + check_capitalize.slice(1).toLowerCase();
    // check_capitalize = check_capitalize.split("");
    // for (i = 1; i < check_capitalize.length; i++) {
    //   if (check_capitalize[i] == " ") {
    //     check_capitalize[i + 1] = check_capitalize[i + 1].toUpperCase()
    //     i++;
    //   } else {
    //     check_capitalize[i] = check_capitalize[i].toLowerCase();
    //   }
    // }
    // name_check = check_capitalize.join("");
    // console.log(name_check)

    while (true) {

            if (name_check !== name_check.trim()) {
                name_check = prompt("no spaces at the beginning or end");
                continue;
            }

            let check_size = name_check.replaceAll(" ", "");

            if (check_size.length < 5) {
                name_check = prompt("name must contain at least 5 characters");
                continue;
            }

            if (!/^[a-zA-Z ]+$/.test(name_check)) {
                name_check = prompt("only letters and spaces are allowed");
                continue;
            }

            name_check = name_check.toLowerCase();

            name_check = name_check.replace(/\b[a-z]/g, function(letter) {
                return letter.toUpperCase();
            });

            return name_check;
        }

    }

    checkemail(email_check, database) {

        while (true) {

            if (email_check !== email_check.trim()) {
                email_check = prompt("no spaces at the beginning or end");
                continue;
            }

            email_check = email_check.toLowerCase();

            if (email_check.includes(" ")) {
                email_check = prompt("email cannot contain spaces");
                continue;
            }

            if (email_check.replaceAll(" ", "").length < 10) {
                email_check = prompt("email must contain at least 10 characters");
                continue;
            }

            let count = 0;

            for (let i = 0; i < email_check.length; i++) {
                if (email_check[i] === "@") {
                    count++;
                }
            }

            if (count !== 1 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email_check)) {
                email_check = prompt("enter a valid email with exactly one @");
                continue;
            }

            let existing = database.find(user => user.email === email_check);

            if (existing) {
                email_check = prompt("this email already exists. Enter another email");
                continue;
            }

            return email_check;
        }
    }

    checkage(age_check) {

        while (true) {

    let valid = age_check.length >= 1 && age_check.length <= 2;

    for (let i = 0; i < age_check.length; i++) {
        if (age_check[i] < "0" || age_check[i] > "9") {
            valid = false;
            break;
        }
    }

    if (!valid) {
        age_check = prompt("age must contain 1 or 2 digits without spaces");
        continue;
    }

    age_check = Number(age_check);
    break;
}
    }

    checkpassword(password_check) {

        while (true) {

    if (password_check !== password_check.trim()) {
        password_check = prompt("no spaces at the beginning or end");
    }

    else if (password_check.includes(" ")) {
        password_check = prompt("password cannot contain spaces");
    }

    else if (password_check.length < 7) {
        password_check = prompt("password must contain at least 7 characters");
    }

    else if (
        !password_check.includes("@") && !password_check.includes("#") && !password_check.includes("-") && !password_check.includes("+") && !password_check.includes("*") && !password_check.includes("/")
    ) {
        password_check = prompt("password must contain a special character");
    }

    else {
        break;
    }
}
    }

    loan(){

    }

    invest(){

    }


}

let database = []


while (true) {
    let option = Number(prompt("choose an option : 1 sign in / 2 log in / 3 deposit / 4 withdraw / 5 loan / 6 invest / 7 history / 8 exit"))
    console.log("==================== welcome to the bank =============================");

    if (option == 8 || option == null) {
        console.log("thalla");
        break
    }else if(option == 1){
       let thename = prompt("enter your full name")
       let password = prompt("enter your password")
       let balance = prompt("enter the balance")
       let age = prompt("enter your age")
       let email = prompt("enter your email")
        account = new bankaccount(thename , password , balance , age , email)
        database.push(account)
    }else if (option == 2){

    }
    
}


