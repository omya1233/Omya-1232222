
/*
condtional statement/control flow


if (condtion){

}else{
    
    }

*/

//write the program to check number is greater than 60
export{}
let value:number=60   // Variale declartion is diff as compared to the JS

if(value>=80){

    console.log('value is greater than 60')

}
else{

    console.log('value is smaller than 60')
}


//nested if:-
//If first condtion false then block not excuted
//If first true and second false then only true gets excuted
//If both true then all block excuted

let userAge = 26;
let country = 'India';

if (userAge>18) {
  if (country === 'Ina') {
    console.log('Person is an adult citizen of India');
  }
  console.log('Person meets the age requirement');
}

//switch:-

//If first condtion is passed then remaining will not excuted
let color:string='Yellow'

switch(color){

    case 'Red':
    console.log('stop the vehicle')
    break

    case 'Greeen':
    console.log('move the vehicle')
    break

     case 'yellow':
    console.log('move to ready')
    break

    default:
        console.log('none of the color')
}


//Looping concept

//Write the code to print the value from 1-5 using ts

for (let i:number=1;i<=5;i++){
  console.log(i)
}

//Approach 2

let x:number=1

for (x=1;x<=5;x++){
  console.log(x)
}


//while:-


console.log('::::::::::::::::::::::')
let y:number=2 //First we do initiazations

while(y<=10){
  console.log(y)
  y+=2
}


//do while

console.log(':::::::::::::::Do-while')
let j:number=60

do{
  console.log(j)
  j++
}
while(j>=1)





















