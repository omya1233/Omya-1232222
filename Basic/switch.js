

//Switch case:-
/*
wheen we have similar sets of the data and we need to pick one from the list
then we will go for switch case
//Write the switch cases in only one block

syntax:-

switch(expression){
case value 1:
    //code of the first case
    break;
case value 2:
        //code of the 2nd case
        break;
case value 3:
    //code of the 3rd case
    break
 default:
    //code of the default   
}


Break:- it is used to terminate the further excution of the block
*/


//Traffic light:: Red,green,yellow
let color ='Red'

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
