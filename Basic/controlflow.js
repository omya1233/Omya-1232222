// ============================================================================
// Understanding Control Flow and Conditional Statements in JavaScript
// ============================================================================

/*
  A] Control Flow Tools:
     - Conditional Statements: if, if-else, else-if ladder, switch
     - Loops: for, while, do-while

  B] Boolean Evaluation:
     - Conditional statements evaluate expressions and return a boolean (true or false).

  C] Conditional Statement Types:
     - if
     - if-else
     - else-if ladder
     - switch
     - (Note: Nested if / nested if-else are generally avoided in clean Playwright automation)
*/

// ----------------------------------------------------------------------------
// 1. IF Condition
// ----------------------------------------------------------------------------
/*
  Syntax:
  if (condition/expression) {
    // Block of code executes ONLY when the condition is TRUE.
  }
  
  Key Components:
  - if         : Condition keyword
  - (...)      : Parentheses containing the expression
  - {...}      : Body / Block of code to execute
*/

let age = 25;

if (age >= 18) {
  console.log('Person is an adult');
}


// ----------------------------------------------------------------------------
// 2. IF-ELSE Condition
// ----------------------------------------------------------------------------
/*
  Syntax:
  if (condition/expression) {
    // Executes when condition is TRUE
  } else {
    // Executes when condition is FALSE
  }
*/

// Example A: Age Verification
let age1 = 25;

if (age1 >= 18) {
  console.log('Person is an adult');
} else {
  console.log('Person is a minor');
}

// Example B: Voting Eligibility
let age2 = 18;

if (age2 >= 18) {
  console.log('Person is eligible to vote');
} else {
  console.log('Person is not eligible to vote');
}

// Example C: Even or Odd Check
let number = 113;

if (number % 2 === 0) {
  console.log('Even number');
} else {
  console.log('Odd number');
}


// ----------------------------------------------------------------------------
// 3. NESTED IF Condition
// ----------------------------------------------------------------------------
/*
  Definition: An 'if' statement inside another 'if' statement.

//If first condtion false then block not excuted
//If first true and second false then only true gets excuted
//If both true then all block excuted
  
  Syntax:
  if (condition1) {
    if (condition2) {
      // Executes only if BOTH condition1 and condition2 are TRUE
    }
  }
*/

console.log(':::::::::::::: Nested if Example');

let userAge = 26;
let country = 'India';

if (userAge >= 18) {
  if (country === 'India') {
    console.log('Person is an adult citizen of India');
  }
  console.log('Person meets the age requirement');
}

/*
nested if else/if else ladder

Condition:-
A] If first condition passed  then print the value of 1st condition remaining doesnot 
excuted
*/

console.log('::::::::::::::::Nested if else')
let marks=90

if(marks>=85){
console.log('Grade A')
}else 
    if(marks>=70){
    console.log('B')
}else 
    if(marks>=50){
        console.log('c')
    }else
        if(marks>=45){
            console.log('D')
        }else{
            console.log('Fail')
        }
        

//Assignment:-Use above code 
//90+,70-90,50-70,30-50,fail
//Find the positive,Negative and zero number

//Find the largest of the three number


console.log('::::::::::::::::Nested if else eg')
let marks1=90

if(marks>=95){
console.log('Grade A')
}else 
    if(marks1>=70 && marks1>=90){
    console.log('B')
}else 
    if(marks1>=50 && marks1>=70){
        console.log('c')
    }else
        if(marks1>=30 && marks1>=50){
            console.log('D')
        }else{
            console.log('Fail')
        }


       // Find the positive,Negative and zero number

       let Age5=30;

      let Age6=-90;

    

  if (Age5<= Age6){
    console.log('A is greater than B')}

    
  else{console.log('B is not than A')

    }
  
