// //string data type

// const stringDataType: string = 'hello typescript';

// console.log(stringDataType);

// //number data type

// const numberDataType:number=30;

// console.log(numberDataType);

// //undefined data type

// const undefinedDataType:undefined=undefined;

// console.log(undefinedDataType);

// //null data type

// const nullDAtaType:null=null;

// console.log(nullDAtaType);

// //array data type;


// const arrayDataType:string[]=['apple', 'banana', 'orange'];
// const arrayNumnerDataType:number[]=[10,20,30,50];

// console.log(arrayDataType);
// console.log(arrayNumnerDataType);

// arrayDataType.push('grape');
// arrayNumnerDataType.push(100);

// //tuple data type

// const tupleDataType:[string,number, boolean]=['typescript', 2025, true];

// console.log(tupleDataType);

// //any data type

// const anyDataType:any='hello typescript';

// console.log(anyDataType);

// //object data type

// const user : {
//     readonly company:'typescript';
//     fristName:string;
//     middleName?:string;   //optinal type
//     lastName:string;
//     age:number;
//     isMarried:boolean;  
// }={

//      company:'typescript', //litarel type
//     fristName:'animes',
//     lastName:'barman',
//     age:20,
//     isMarried:false,


// }

// console.log(user);



//functions data type

// function displayData(a:number,b:number):number{

//    return a+b;
// }


// console.log(displayData(20,30))


// const displayArrowData=(a:string, b:string):string=>{

//     return `Myname is ${a} ${b}`
// }

// console.log(displayArrowData('animes', 'barman'))

// const array:number[]=[20,2,0,5,4,0,2,5,4,0,4,5,0];

// const only2: number[]=array.filter((item:number)=> {

//     return item !== 2
// });

// console.log(only2);


//spread operator

// const dost:string[]=['animes', 'akash', 'dulal', 'kartik'];
// const dost2:string[]=['animes2', 'akash2', 'dulal2']

// const totalFriends:string[]=[...dost, ...dost2]

// console.log(totalFriends);

// const user1:{
//     name:string;
//     age:number;
//     group:string,
// }={
//     name:'kamal', 
//     age:20,
//     group:'humanitis'
// }
// const user2={
//     ...user1,
//     name:'jamal',
//     age:25,
// }

// console.log(user2)


//restoperaton

// const greetFriends=(friend1:string, friend2:string, ...otherFriend:string[]):void=>{
//     console.log(`hello ${friend1}`);
//     console.log(`hello ${friend2}`);
//     console.log(`hello ${otherFriend.join(', ')}`);
// }
// console.log(greetFriends('animes', 'akash', 'dulal', 'kartik', 'salim', 'halim'));



//distructuring


// const user={
//     id:345,
//     name:'animesh barman',
//     age:20,
//     isMarried:false,
//     constactNumber:{
//         home:'01723892162',
//         office:'01304653124'
//     }
// }



// const {id,name,age, isMarried, constactNumber}=user;


// console.log(constactNumber.home);
// console.log(constactNumber.office);



//array destructring

// const myFriends:string[]=['animes', 'akash', 'dulal', 'kartik', 'salim'];

// const [friend1, friend2,...otherFriend]=myFriends;

// console.log(friend1);
// console.log(friend2);
// console.log(otherFriend);


// //type alias
 
// type student={
//     name:string;
//     age:number;
//     greade:string;
//     address:string;
// }

// const student1:student={
//     name:'animes barman',
//     age:22,
//     greade:'A+',
//     address:'Dhaka Bangladesh'

// }

// const student2:student={
//     name:'monika barman',
//     age:22,
//     greade:'B+',
//     address:'Dhaka Bangladesh'

// }        




// console.log(student1);
// console.log(student2);

// type isAdmin=boolean;

// const isAdimn:isAdmin=true;

// console.log(isAdimn);


// type add=(x:number, y:number,z:number)=>number

// const add:add = (x,y,z)=>{

//     return  x+y+z;
// }
// //union type

// type FrontEnd='Junior Developer' | 'Senior Developer';


// const newDeveloper:FrontEnd='Junior Developer';

// type UserRole='Admin' | 'User';
// type MoreRole='Manager' | 'Casiar';

// type FinalRole=UserRole| MoreRole;

// const userRole:FinalRole='Manager' 

// console.log(userRole)


// const user:UserRole='Admin';

// console.log(newDeveloper)


// type FrontDeveloper = {
//   skill: string[];
//   designation: 'FrontEnd Developer';
// };

// type BackendDeveloper = {
//   skill: string[];
//   designation: 'Backend Developer';
// };

// type FullStackDeveloper = {
//   skill: string[];
//   designation: 'FrontEnd Developer' | 'Backend Developer' | 'Full Stack Developer';
// };

// const developer: FullStackDeveloper = {
//   skill: ['html', 'css', 'javascript', 'express', 'mongodb'],
//   designation: 'Full Stack Developer',
// };



//? 

// const age:number=30;

// if(age>18){
//     console.log('not adult')
// }else{
//     console.log('ádeld')
    

// }

// //nalish type 
// const isAuthenticated=null;


// const result=isAuthenticated ?? 'guest'  


// type User={

//     name:string;
//     addresh:{
//         city:string;
//         road:string;
//         village?:string;
//     }



// }


// const animes:User={
//     name:'animes',
//     addresh:{
//         city:'dhaka',
//         road:'5101',
        
//     }
// }

// const addresh=animes?.addresh?.village ?? 'not addresh';

// console.log(addresh);



//nullable types

// const searchName=(value:string | null)=>{

//     if(value){
//         console.log('searchind')
//     }else{
//         console.log(' nathing search')
//     }

// }


// searchName('search');

//unKonow type

const getSpeedPerSecend=(value:unknown)=>{

    if(typeof value == 'number'){
        console.log('number')
    }else if(typeof value == 'string'){
        console.log('string value')
    }else if(typeof value == 'boolean'){
        console.log('boolean')
    }

}


getSpeedPerSecend(true)

//never type


const throwError=(msg:string):never=>{

   throw new Error('error')
}

throwError('galti sa mistak ')

