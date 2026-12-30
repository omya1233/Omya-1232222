
/*
Array:-
It is an non-primitive data types
Array is an special variable/Datatype that can store the more than one value
with multiple datatypes together

********But in Selenium we stored values as per datatypes 


Keyword arrayname  =[Va1,va2]
let number = [10,20,30 'Testing' ,true]

**Value of an array will be stored in the form of the value
*/

let array=[10,17,189,1910]
console.log(array.length)
console.log(array[1])           //Array index starts from 0,1,2,3 

//Splice:-remove the value based on index and how many value after that index
//splice(2,4)-From second index remove which includes 3rd value as well

array.splice(0,2)
console.log(array)


//Assignment using For loop


console.log(':::::::::::::Arrry')
let array1=[200,5000,8999,98899]
// console.log(array1.length)

for(let i=3;i<=array1.length;i++){
    console.log(array1[i])
}


//To update the value of an array
array1[0]=890000;
console.log(array1)

//To add the new value into the existing of an array

array1.push('Akashdada')
console.log(array1)

//To remove the value from the end 

array1.pop()
console.log(array1)


//To remove values whatever we want 
array1.pop(5000)
console.log(array1)


//To remove the valu from start 
array1.unshift()
console.log(array1)


//To make the copy the array and return the same values

let akssh=[1111,'akssks',67879,'sakjskajs','jfzhkjsehfkshfkjds']
console.log('::::::::::::::::::::::::::Slice')
console.log(akssh.slice(2,4))

//To Add,Remove and replace the values from the array

akssh.splice(1,3 ,'SHJIOK','dakhdkad')
console.log(akssh)

//Inclues:-Show the result not changing the any value from Array
//check the exsiting value present or not 
//Which return with true or false
console.log('::::::::::::::::::::::')
console.log(akssh.includes('SHJIOK'))

//indexof:- Show the value not changing any values
//Return the first value of the index 
//Show the data with Index format
console.log(akssh.indexOf('SHJIOK'))


//Join:- Convert the arrays into the string value

const akssh1 = [111, 'SHJIOK', 'dakhdkad', 555];

console.log(akssh1.join());      // "111,SHJIOK,dakhdkad,555"   (default separator is a comma)

console.log(akssh1.join(', '));  // "111, SHJIOK, dakhdkad, 555"

console.log(akssh.join(' '));   // "111 SHJIOK dakhdkad 555"

console.log(akssh.join(''));    // "111SHJIOKdakhdkad555"       (no separator)

akssh.join(' | '); // "111 | SHJIOK | dakhdkad | 555"
