

//Interface in TS

/*

An interface is define the structure of the object

Using interface first we need to define the prop of an the object

without interface in JS::

keyword objectname={

key:value

}


with interface in TS::
[Interface is not IMP]

//we used interface keyword to declared the interface
//stored the all prop of an object

interface emplyoee{

id:number
name:string
city:string

}


*/

interface Car{
 brandname:string
 model:string
 year:number
 colour:string
}

const car:Car={
 brandname:'Tata',
 model:'MDEL1111',
 year:78787,
 colour:'yeloww'

}
console.log(car)
console.log(car.brandname)