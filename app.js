// 1. Create a full name message using variables. Combine first and last name into fullName and alert it.

var firstName = "Uzair "
var lastName = "Bin Asif"

alert(firstName + lastName)


// 2. What will be the output of:

// let a = "5";
// let b = 2;
// let result = a + b;
// console.log(result);

// Explain why.

// The result would be 52, this usually happens because javascript here uses concatination to join 
// the number 2 with the string "5" (which is a character)


// 3. Guess the output and explain:

// let a = 10;
// let b = 5;
// let c = ++a + b-- + --b;
// console.log(c);

// First, the variables `a` and `b` are declared using `let` keyword & assigned the values 10 and 5,
// respectively. Then new variable `c` is initialized in which several operations are being performed
// that are described as follows:

// - pre increment in the value of `a` that takes effect immediately & the expression becomes
// >> c = 11 + b-- + --b
 
// - then post decrement in the value of `b` which doesn't take effect on the first run thus value remains 5,
// >> c = 11 + 5 + --b
 
// - afterwards, pre decrement in the value of `b` that also take effect immediately 
// >> c = 11 + 5 + 3

//  So, The output would be 19.


// 4. Convert string '20' to a number and multiply it with 3. Show the output.

let a = '20'
let b = Number(a)
console.log(b * 3)

// 5. Write an expression that gives the remainder 1 when divided by 3.

let j = 5 % 2
console.log(j)

//  6. Using the variables below, alert the message:
// let student = "Hassan";
// let score = 88;
// Output: Hassan got 88 marks in JavaScript

let student = "Hassan";
let score = 88;
console.log(`${student} got ${score} marks in JavaScript!`)

//  7. Combine pre/post increment in one expression and explain the output:
// let x = 5;
// let y = x++ + ++x - --x;
// console.log(y);

// Here x is the declared as a Number whose value is 5, in y, 
// value of x is firstly post-increment so that JS uses it's old value `5` and the value then becomes `6`
// then, it's value is pre-incremented & become `7` which is then used
// Lastly, it's value is pre-decremented & becomes `6` again

// the expression becomes `y = 5 + 7 - 6` whose output is 6.


// 8. Write 5 illegal variable names and correct them.

//      -------------------------------------
//      |   ILLEGAL     |       CORRECT     |
//      -------------------------------------     
//      |   1myvar      |        myvar      |
//      |   #myvar      |        $myvar     |
//      |   my var      |        myVar      |
//      |   alert       |      userAlert    |
//      |   my-var      |        my_var     |
//      -------------------------------------


// 9. A perfume costs 2500 PKR. Write a JS expression to calculate the price of 4 perfumes and alert 
//    the bill.

let costPerPiece = 2500
let totalPrice = costPerPiece * 4
alert("Your Bill = " + totalPrice + " PKR.")

// 10. Create your own math expression using 3 operators and one variable, then explain it incomments.

let k = 5 + 8 ** 2 - 16
console.log(k);

// According to PEDMAS -> Parenthesis - Exponentiation - Division - Multiplication - Addition - Subtraction
// the highest precedence is of exponentiation so first JS solves `8` to the power `2` which is `64`
// then addition: `64` + `5` thats `69`
// Lastly subtraction: `69` - 16 which is `53` (the output).

// Bonus: What will be the output of the following code and why?
let msg = "Total: " + (5 + 5) * 2;
alert(msg)

// output would be `Total: 20` because first step is to solve parenthesis then multiplication & then + 
// which is used to concatenate the result