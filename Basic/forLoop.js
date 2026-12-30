
//Loops in javascript
/*
Types:-For-Loop,while-loop,Do-While loop

When we have to perform same task repetedly fixed number of time,then we will use for loop

Syntaxn of the for loop

for(initializtion ; condition ; itertsion){
 //block of the for loop
}

let x=1

initiazation -- starting point of an for loop
condition-if evaluate the condition and it will return the result in boolean format
itration-increment or decrement 
Console.log if print inside of the for loop block then that print values as per the rules
Console.log if print outside of the for loop block then that print values only once

*/

//Print the number from 1-5

//Flow of the for loop
//1-Initialzation,2-condition,3-Block gets excuted ,4-Iteartion
for (let i=1;i<=5;i++){
    console.log(i)
}
console.log(':::::::::::::::Akash');


//Print the value from 5-1

for (let i=5;i>=0;i--){
    console.log(i)
}

//Print the value 

for (let i=5;i>=0;i--){
    console.log(i)
}

//Write the program to print the even number from 2-20

//Approach 1
for (let i=2;i<=20;i++){

    if(i % 2===0){
        console.log(i)
    }
}

//Approach 2
console.log('::::::::::::::::::::::Akash')
for (let i=2;i<=20;i+=2){
    //Here we used Assign operator
console.log(i)
    }


    //Find the sum of the first 5 numbers
console.log('::::::::::::::::::::::Akash1')
let sum=0
    for (let i=1;i<=5;i++){
        sum=sum + i
    }
    //Console.log if print outside of the for loop block then that print values only once

            console.log(sum)



//***************************
            //For loop without initialization::
            //In this condition initialization will be done outside the for loop
            //condition and iteration will always be either inside for parentesis or inside for block
   console.log(':::::::::::::::::::::')
            let j=1;
            for(;j<=5;j++){
                console.log(j)
            }



            console.log(':::::::::::::::::olkk')
        //for loop withoiut condtion
        for(let k =2; ; k+=2){
            if(k == 30)
            console.log(k)
        }

        //For loop without initialoztion-Not IMP

        //*******************Continue keyword*/
        //Used inside the loop to skip the current the itartion

        console.log(':::::::::::::::::::::::Continue keyword')
    
        for(let p= 1; ; p++){
            if(p>=22){
                break
            }
            if (p % 5===0){
             continue
            }
            console.log(p);
        }