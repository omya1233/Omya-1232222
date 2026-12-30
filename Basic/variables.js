
/*

Variables:-Is the stored container which hold the certain types of data is allow to us
to reuse and update the data

Syntax to declare the variable

keyword Variable name= variable value

*/


let ak="Akash"

console.log(ak)
//If we want to print  some extra text with actual varible value 

console.log("My name is the:",ak);

// Another way 
console.log("My name is the:"+ ak);

//If we want to update the variable value

ak = "Sunita"
console.log(ak)

//Scope of the Variable 
//Two scopes:-Global variable

let x= 10 //It is the Global level variable:-Accesiable for all 

{

    console.log(x)
}


//Local variable:-Outside of the block not able to the accesiable
{
    let y=20;
    console.log(y)
}



