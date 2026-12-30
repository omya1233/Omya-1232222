
/*
Exception handling:- unexcpted error present in the code ,to handle this exception handling mechanism is apllied

There are few exception keywords present in the js:-
1.try---any error prone code must be present inside the try block
2.catch--it will capture/catch the error found in try block
3.throw--used to generate the custom error msg
4.finally--it will get excuted if there is error present or not 


::with try block there must be atleast catch or finally
::If there is no error in try block then catch block wont excuted but finally block is always excuted

syntax:-
try{
//error of prone code
}
catch(error){
//handling error
}

*/

try{
console.log(x)
}
catch(error){
    console.log('found the actual error')
}

console.log(':::::::::::::::::::::;;');

/*
syntax for Finally block:-

try{
//error of prone code
}
catch(error){
//handling error
}
finally{
//finally block of the code
}
*/

let y=10;
try{
console.log(y)
}
catch(error){
    console.log('found the actual error')
}

finally{

    console.log('Error')
}


//Throw:- it is used custom error msg

console.log('::::::::::::::::')

let z=90;

try{

    if(z<=70){

        throw "You are young"
    }
    console.log('lskdls')
}catch(error){

    console.log(error)
}
finally{
    console.log("Good")
}