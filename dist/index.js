"use strict";
// //string data type
Object.defineProperty(exports, "__esModule", { value: true });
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
function displayData(a, b) {
    return a + b;
}
console.log(displayData(20, 30));
const displayArrowData = (a, b) => {
    return `Myname is ${a} ${b}`;
};
console.log(displayArrowData('animes', 'barman'));
