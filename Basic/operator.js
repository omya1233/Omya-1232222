/*
opeartors:-

it is the unique symbol used to perform action variables values

Types
1.Artmatic:-Performed maths opeartion
2.Assignment:- Assign the value to the variable
3.Comparison:-To comparing purpose
4.Logical:-To perform the logical opeartions
5.Miscellenous:-Opeartor that does not have prop as per other opeartor

*/

//1.Artmatic:-Performed maths opeartion
//*,-,+,%,++++ ,----:-Opeartion performed

let a=10
let b=90
let c=(a+b)

console.log(c)  //One way 
console.log(a+b)   //second way

//Subtraction
let sub= (a-b)
console.log(sub)

//Multiplication
let mul= (a*b)
console.log(mul)

//Module
let mode =(a % b)//10 % 90
console.log(mode)

//Increment and decrement:- ++  --
//Increase and decrease the value

let value= 6000
value ++ //It means increased the value with 1
console.log(value)
value ++
console.log(value)

value --
console.log(value)

//Pre and Post Increment

console.log(value++)
/*Post-Increment:- First print the value [console.log(value]
                   Then increse the value console.log(value++)= use another console=console.log(value)
                   */
console.log(value)


//Pre-Increment:- First increse the value then print the value into the console

console.log('cdsfffdsfgh')
 console.log(++value);

 //Post-Decrement


  console.log('::::::::::::::::::')
 console.log(value--)
 console.log(value)

  //Pre-Decrement

 console.log(':::::::::::::::::::')

console.log(--value)


//2.Assignment Opertaor:-Use to the assigh the value to the variable
//= ,+=.-=,/=,%=

console.log(':::::::::Assignment Operator')

let age =20
age= 67;
console.log(age);

//+=:- Here we can increase the value with assignment operator

age+=3;
console.log(age)

//-=:- Here we can Decrease the value with assignment operator

age-=5;
console.log(age)

//same for *= And /= 

age*=5;
console.log(age)

age/=5;
console.log(age)

//Comparison Operator:-Used to the comapre the two values
//Comparison happened with only two values not happened with single values
//==(Equal to),===(Triple equal to), >,<,>=,<=,!=


let num1=1000

let num2='1000'

console.log(num1==num2)

/*Equal to :- It check the only value of the variale
             Not check the which datatype have for that variable
             */
            

   console.log(num1===num2)


   /*Triple equal to :- Comapre the both Values and its datatypes same or not 
             */
// >,< 

console.log(':::::::::::::')
let x= 10
let y=20

console.log(x<y)
console.log(x>y)

//!=
console.log('::::::::::::::')
let person='Akash'

console.log(person != 'akash')

//>=,<=


console.log('::::::::::')
let marks=890
console.log(marks >=90)
console.log(marks <=90)


/* Logical Operator:-To perform the logocal action
  logical && ,logical || [This is the logical OR]

*/

//Logical &&:- Both condition should be true
//Logical ||:- One of the condition should be true


console.log(':::::::::::::::;;')

let akash =25;
let akashname= 'kolhapur'

let akki=akash >=22 && akashname=='kolhapur'

console.log(akki)

let akki1=akash >=22 || akashname=='kolhr'

console.log(akki1)


/*
Miscellaneous operator:-Opeartor that does not have prop as per other opeartor
Types:- 
[, :- Seperating the two values]
[Ternary operator:: -Short form of the if-else statment]
[?:]
[condition ? value[true]: value[false]]

*/

console.log(':::::::::::::::::::;')
let p=56
let q=89

//condition
let r=[(p>q) ? 'pass': 'fail']
console.log(r)

//Type of operator:-It will represents the datatype of the variable
console.log(':::::::::::::::::::;')

let s=122
let rk ='akash'

console.log(typeof(s))
console.log(typeof(rk))