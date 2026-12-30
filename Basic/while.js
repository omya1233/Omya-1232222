
/*
for:-when iteration is fixed
while loop:-when iteration is unknown
do-while:-when atleast one time the loop should be excuted

while-loop::
when fixed numbe of the iteration is unknown

while(expression/condition){
//block of the while
}

check if the condition is the true or false
if condition is true:-excute the block of the code 
if condition is false:-terminate the excution of the code
*/


let i =1;
while(i<=5){
console.log(i)
i++
}


//program with while-loop to write the even number

let j=1;
while(j<=5){
    if (j %2===0){
        console.log(j+ ':even')
        }
        else{
            console.log(j+ ':odd')
        }
        j++
}



/*
Assignment:-

A] Find the sum of the first n natural number using while loop

C]Write the program for Logic of ATM withdraw using while-loop
D] Write the code to check sum of the all even number below 10 using while
*/


//B] Find the odd and even number using while-loop
console.log('::::::::::::::::Assignmnet 2')
let num=1;
while(num<=20){
if( num %2===0)
console.log("Number is even")
else{
    console.log("number is the odd")
    }
num++
}


// C] Sum of the even number below 10

console.log('::::::::::::::::Assignmnet 2')
let num1 = 1;                //Starting point the code 
let sum = 0;               //This is for addition of every even number 

while (num1 <=10) {
  if (num1 % 2 === 0) {
    sum += num1;
    console.log('Number should be increased')
   
  }
    num1++;
}

console.log("Sum of all even numbers below 10 is: " + sum);


//Do-while loop

/*
Atleat block of the code  will excuted one time
Do-while is similar with while-loop but in do-while the condition check will happen
at the end of the loop


do{
//block of the code
}

while (condition/expression)


A] First do-block of the code excuted 
B] Then while block gets true then again do block excuted
C] if condition become false then do block not excuted
D] Secod time Do-block of the code excution depends on while-block
*/



console.log("::::::::::::::::::::Do while")

let a=1
do{a++
        console.log(a)

}while (a<=5)

    //second eg:-
    
console.log("::::::::::::::::::::Do while 2")

let a1=1
do{a1++
        console.log(a1)
        let b=10
        let c=20
        console.log(b+c)

}while (a1<=5)





    //***************** Most commonly used For-Loop in Interview perspective
    //***************** Module 2 is for Mock
    //***************** Nested-For loop,While,Do-while-Not IMP