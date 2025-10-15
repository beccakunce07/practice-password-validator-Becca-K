const readline = require('readline-sync');

let password;
let lengthRequirement = 8;
let isPasswordValid = false;
let hasEightChar = false;
let hasUpperCase = false;
let hasNumber = false;

do {
   password = readline.question("Please enter your password:");

   if (password.length < 8){
    console.log(`Whoopsie poopsie. Your password must have at least ${lengthRequirement} characters.`)
    password = readline.question("Please enter your password:");
   }
   else{
    hasEightChar = true;
   }
   if (!password.includes(/A-Z/) ){ //CONTAINS UPPERCASE. I AM NOT SURE HOW TO DO THIS AND THE NUMBER
    //I dont know the code for how to do this...google had something that didn't look familiar and i couldn't find it in the lessons
    hasUpperCase = false; //I would use DOES NOT INCLUDE HERE.
    console.log("Whoopsie poopsie. Your password must have at least one upper case letter.")
    password = readline.question("Please enter your password:");
    }
    else {
        hasUpperCase = true;
    }

    if (!password.includes(/0-9/)){  //CONTAINS A NUMBER. I AM ALSO NOT SURE HOW TO DO THIS.
    //this is what i found in google
    hasNumber = false;
    }
    else {
        hasNumber = true;
    }
    if (hasEightChar === true && hasUpperCase === true && hasNumber === true){
        isPasswordValid === true;
    }
    else {
        isPasswordValid === false;
    }
}  while (isPasswordValid === true);

console.log(`Congrats. You have successfully set your password as ${password}.`);

//how do i do .includes for upper case and a number? 