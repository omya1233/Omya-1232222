

// for of loop and for in loop in pl

/*
For of loop:- is used to the perform the itration on array,string ,map and set

syntax:-

for(variables of itrables){
 
     //block
}

//Iterables are used to perform on string and array like:-

let array1=[200,5000,8999,98899]:- For this normal for loop not usable
*/

let array1=[200,5000,8999,98899,'Sunita']
for (let n of array1){                      //-----n= variable [Here all values from array picked],array=iterables  
     console.log(n)
}

const text=['Test','akki','savkar']
for(let k of text){
    console.log(k)
}

//Find the even numbers from an array using for of loop

let num =[10,56,78,90,77,93]
for(let j of num){
    if ( j %2 ===0)
    {
console.log(j)
    }
    
}

//Find the sum of an array using for of loop

let value =[10,56,78,90,77,93]
let sum= 0;
for(let i  of value){

    sum= sum + i

}
console.log(sum)



//For of loop on sstring

let name1='JAVASCRIPt'
for (let m of name1){

console.log(m)
}


/*

Assignment on For of loop

Find the sum of the number 
Print the square of  an array
Find even and odd number 
Apply for of loop on string
count the total char or length of an string using for of loop
*/


/*
For in loop:: it is applied only on  object

syntax:-
for (let key[Any of the variable] in object [Iterables]){
//block of for
}
*/

console.log(':::::::::::::For in loop')

let studentname={
name:'Test',
age:34,
grade:'b'


}

for(let gh in studentname){
    console.log(gh)                           //Print only key values
    console.log(gh,studentname[gh])           //Print both values
}


//Assignment:- Fimnd the sum of an array

let array3=[120,345,567,7888,88888]

sum=0;
for(let j of array3){
   sum = sum + j
    
}
console.log(sum)


// Find even and odd number

let array4=[120,345,567,7888,889]

for (let An of array4){

    if(An %2 ===0){
        console.log(`${An} even number`) //[To print the actual number use string declaration with template/backttic=``]
 }else(
    console.log(`${An} Odd number`)

 )
}


// Print the square of an array using for of loop
let numbers = [2, 4, 6, 8, 10];

for (const num of numbers) {

//One way:-
console.log(num*num)
    
//Another way:-
  console.log(`Square of ${num} is ${num * num}`);
}
