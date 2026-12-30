
/*
String 
Includes of the string:- 
to check the value present inside one of the statements in true or false format 

3 types:-

Single quote```''
Double quote----""
backtick---------``

*/


let ak='AKSSH'
console.log(ak)

//Here length start with --1,2,3,4
//Here index start with ----0,1,2,3,4

//Total length of the string
console.log(ak.length)

//find the specific char from the string with refernce of the index 
console.log(ak[0])
console.log(ak[2])


//Sring concatation:-Addition of the two string
let Phi='Akash'
let phi1= 'the good boy'



//to make the uppercase to Lowercase the string
console.log(Phi.toUpperCase())
console.log(phi1.toUpperCase())
console.log(Phi+ " " +phi1)


//To remove the unwanted space before and after

let omi= ' Akki is the best '
console.log(omi)
console.log(omi.trim())

//INcludes in the string----------Show the result in True or False-Boolean format

console.log(omi.includes('best'))

//Index of the value

let Omi1='Sunita'

console.log(':::::::::::::::::')
console.log(Omi1.indexOf('u'))

//If value of the index not present into the string then represents -1
console.log(Omi1.lastIndexOf('z'))

//replace and replace all the string 

let omi2="Akash is the and badshah and king"

console.log(omi2.replaceAll('and','but'))
console.log(omi2.replace('is','he'))

//Split the string  method

console.log(omi2.split(""))



//Assignment:- To reversed the string without using loops

let omi4 = "Akki is the best";

console.log(omi4.split("").reverse().join(""));


//Count the number of the character present in the string

let omi5="Cow is the Animal"

//First the remove replace the places and make it one line statement
const omi6=omi5.replaceAll(" ","")
console.log(omi6.length)


//Dupliacte value from the string
let omi9="Akash AKash is the"
console.log(omi9.)

//Duplicate value from an array

