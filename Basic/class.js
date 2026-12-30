

/*
/ What is class,constructor,methods in JS:-

class-class is an template/design/plan used to create  the object of the class

class-template
object-properties
method-action

Class--object prop--> constructor(object prop)--> Method(action)

Syntax of the class:-

class classname{

}

Constructor in JS:-
---Special method or function created inside the class
---js call the constructor whenever the object created for the class
---when the constructor is present then js call automatically default constructor
---constructor can be created param and non-param constructor
---constructor will not return ant value


//In js constructor does not have any name[In selenium ]
//It declared with keyword as a constructor
//class name and file name need not be same
//Only one constructor will be declared in the js per class 

syntax of the constructor:-

class classname{
constructor(){
    //construtor code--to access the prop of an object
    //Object prop access will be accessed using this keyword
}
}

//This Keyword:-

is a ref value represents the object prop which need to be accessed inside constructor or Method
Is used to access the obj inside the constructor and Methods
It refers the current object class (Prop)

//Methods:-

action performed on the page


:: Overall class constructor method syntax:-

class clasname{
constructor(Parameter){

this.prop=parameter
this.prop=parameter

}
methodname(){

//method of the code
}
}

let objname=new classname(argument)
objname.methodname()
*/



class Akash{

    constructor(username,password){
        this.username=username
        this.password=password    //Accessing the prop of an object
    }
    checkusername(){
console.log(this.username)
    }

    checkpass(){
console.log(this.password)

    }
}

let uservalue= new Akash('Test','Test@4545')

uservalue.checkpass();
uservalue.checkusername();

//Create the class ,cons,method for below data
//person=class,It should have parameter,methods=displayinfo


class person{

    constructor(name,city,mobilenumber){
        this.name=name
        this.city=city
        this.mobilenumber=mobilenumber
    }

    checkname(){

        console.log(this.name)


    }

    checkcity(){

   console.log(this.city)
    }

    checknumber(){

           console.log(this.mobilenumber)

    }
}

let akash= new person('suni' ,'pune', '9075764837')
akash.checkname();
akash.checkcity();
akash.checknumber();



//Find the area of the rectangle using class,constructor and Method

class rec{

    constructor(length,width){
this.length=length
this.width=width

    }
  areaofrectangle(){
console.log(this.length * this.width)

  }

}

let param=new rec(90,87)
param.areaofrectangle()