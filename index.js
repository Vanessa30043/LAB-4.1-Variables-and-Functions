//String Manipulation Functions
//declare variables//
//define a function//
//invoke the function (calling the function)//
//TASK 1//

let firstName;
let lastName;

function formatFullName(firstName, lastName) {
    if (!firstName || !lastName) {
        return 'Invalid name input: Both first name and last name are required.';
    }else {
     firstName = capitalizeNames(firstName);
     lastName = capitalizeNames(lastName);
        return `${lastName},${firstName}`;
    }
}
// "`" which is a tick above the tab key on your keyboard.
//Backticks: Instead of single or double quotes, string interpolation uses backticks (`` ` ``) to define the string.
//Placeholders: To embed a variable or an expression, use the syntax ${expression} within the backticks. The expression inside the curly braces will be evaluated, and its result will be inserted into the string. //

function capitalizeNames(name) {
    return name
        .split(' ') //spliting name into array of letters
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) //capitalize first letter of each word
        .join(' '); //joining the letters back into name string
}

//invoking the function//
console.log(capitalizeNames('CARL'));
console.log(formatFullName('jessica','SMITH'));

console.log(capitalizeNames('vanessa'));
console.log(formatFullName('Vanessa','Sierra'));

/***///TASK 2//Mathematical Operations with Multiple Parameters///*** */

//Declare Vairiables, Define Functions, Invoke Functions//

let price;
let quantity;
let taxRate;

function calculateTotalCost(price,quantity,taxRate){
    if( price < 0 || !price || quantity <0 || !quantity || taxRate <0 || !taxRate){
        return 'Invalid input';
    }else{
    return totalCost = (price * quantity) * (1 + taxRate)
    }
}
//"return" statement is needed to invoke the function


console.log(calculateTotalCost(5,2,0.5)); //examples with random numbers// (console output: "15")
console.log(calculateTotalCost(0,0,1)); //line 55 is invalid because the inputs failed the conditional statement 
//on line 46 (console output: "invalid input")

console.log(calculateTotalCost(6,4,4)); //(console output:"120")//

//TASK 3// Task 3: Functions with Conditional Logic

//Write a function called checkEligibility that takes two parameters: age and isEmployed. The function should check if a person is eligible for a program based on the following rules:
//If the person is over 18 and employed, they are eligible.
//If the person is over 18 but unemployed, they are conditionally eligible.
//If the person is 18 or younger, they are not eligible.
//Return an appropriate string message for each scenario.

let age;
let isEmployed;

function checkEligibility(age,isEmployed){
    if ( age>18 && isEmployed){
        return 'eligible';
    } else if  (age>=18 && !isEmployed){
        return 'conditionally eligible';
    } else {
        return 'not eligible'
    //user is <18 
    }
}
  console.log(checkEligibility(22,true));
  console.log(checkEligibility(32,false));
  console.log(checkEligibility(16,true));
  console.log(checkEligibility(14,false));


//notes: if (condition1) {
// Code to execute if condition1 is true
//} else if (condition2) {
// Code to execute if condition1 is false AND condition2 is true
//} else if (condition3) {
// Code to execute if condition1 is false AND condition2 is false AND condition3 is true
//} else {
// Code to execute if none of the above conditions are true
//}
// Function functionName(parameters){Functionality}
 
//******//TASK 4// : Refactoring for Reusability//*******//

//Refactor the calculateTotalCost function from Task 2 to include an optional discount parameter. 
// If the discount is provided, the function should subtract the discount from the total cost before applying tax.
//If no discount is provided, calculate the total cost as before.

//Declare Vairiables, Define Functions, Invoke Functions//


let discount;

function calculateTotalCostWithDiscount(price,quantity,taxRate,discount){
    if( discount<=0|| !discount){
        return calculateTotalCost(price,quantity,taxRate)
    }else{
               totalCost = price * quantity // taking price and quantity of item 
               totalCostWithDiscount = totalCost -  discount // applying discount 
               taxamount = totalCostWithDiscount * (taxRate) // applying tax after discount
               totalCostWithDiscountAfterTax = totalCostWithDiscount + taxamount // dicounted price after tax 
              return totalCostWithDiscountAfterTax

    }
}
 console.log(calculateTotalCostWithDiscount(20,2,0.10,5.00));
 console.log(calculateTotalCostWithDiscount(20,2,0.10,0));//this is w.o discount 




