
//Function is the reusable block of the code used to perform the same specific task
//Instead of the writing the code again and again ,we can declare the function once used it as number of times
// ** Function can be paramatarized and Non-paramatarized

//Syntax of the function::
/*
function functionname(a,b){
//block of the function
//return of the function
}

functionname(6,7)



function-----Keyword
functionname----name of the function
( )--block of the function
 function()---calling the function
 a,b---parameter of the function
 6,7---aruments of the function


 Function is the same with methods[Java]
 Anything write after the retrun then that will not excuted
*/

function hello(a,b){   //This is the declaring the function
  let ak=(a * b)
    console.log(ak)  //block of the function
}

hello(6,7)   // calling the function

//Write the program to add two number usnig function.using pramatarized

function add(a,b){
    let result=(a-b)
    console.log(result)
}
add(5,6)

/*

Types of the function::
A] Named function:-Function that has name-As per above

B] Annoymous function:-Function without name
*function declared without name and reference of the function will be provided

C] Arrow function:-short and modern for of function




*/

console.log('::::::::::Asyn function')

const person=function(){           //Function without name

    console.log('wjkfjdj')
}
person()
//***************************** 
let multiple= function (i, j){

    return i= j //If we want to return value then we add variable outside of the function block to print the value
}

let aka=multiple(10,11)
console.log(aka)

//Most commonly used function is the Arrow function in Pl
//Arrow (= >) Function:-short form of the normal function,represented with arrow symbol =>


    console.log('::::::::::::::Arrow Function')

let multiples= (i, j)=>{         //Here we used Arrow symbol instead of the Function

    return i= j //If we want to return value then we add variable outside of the function block to print the value
}

let aka1=multiples(20,21)
console.log(aka1)


//Need to be completed the Function Assignment


let AKash=(a,b) =>{

    // console.log('AKash')
    // console.log(a*b)
    return a*b
}

const ak=AKash(6,7);
console.log(ak)