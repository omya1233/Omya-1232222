
/*
nested for loop:-Not much important in Playwright

A] one for loop inside the another for loop
B] If first condition is true then 2nd for loop block will gets ecuted

syntax:-

for(initializtion ; condition ; itertsion){
 //block of the for loop
}
for(initializtion ; condition ; itertsion){
 //block of the for loop
}

*/

for (let x=1;x<=5;x++){
    for(let y=1;y<=3;y++){
        console.log(x,y)
    }

}

//Print the * program

for(let i=1;i<=5;i++){
let pattern= ""
for(let j=1;j<=i;j++){
    pattern=pattern + " * "
}
console.log(pattern)
}

//Assignment:- 
//1.Write the logic to print the reverse right angle tringle using *
/*
*****
****
***
**
*


2.Sqare pattern

****
****
****
****

3.for number value

1111
1111
1111
1111

use any ai tool and check the logic of the nested for loop
*/

//1] Print the * program

console.log('::::::::::::::::::For loop reversed direction')
for(let i=5;i>=1;i--){
let pattern1= ""
for(let j=1;j<=i;j++){
    pattern1=pattern1 +  " * "
}
console.log(pattern1)
}

//2] Square Pattern

console.log('::::::::::::::::::For loop reversed direction2')

for(let i=1;i<=4;i++){
console.log(" * ".repeat(4))
}

//3] Number value

console.log('::::::::::::::::::For loop reversed direction3')

for(let i=1;i<=5;i++){
console.log(" 1 ".repeat(4))
}
