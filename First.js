
// let-- can not be re-declared but can be updated. a block scope variable
//const--cannot re-declare or updated .a block scope variable

let myName="Tony";
let age=24;
let totalPrice=1000;
// let myName="Tony";
// let age=24;
// let totalPrice=1000;

console.log(myName);
// console.log(myName);



//unary operator


// let a=6;
// let b=5;
// a=a+1 ;//is same as a++ this is called post increment
// console.log("a=",a);
// --b;//this is called pre decrement
// console.log("--b=",b);

//logical operator 
// let a=6;
// let b=5;

// let cond1=a>b;//true
// let cond2=a===5;//true
// console.log("cond1&&cond2=",cond1&&cond2);  //and operator
// console.log("cond1||cond2=",cond1||cond2)  //or operator
// console.log("!cond1=",!cond1)  //not operator (true ko false ,false ko true print krega)


//Conditional Statement

let mode="light";
let color;

if(mode==="Dark"){
    color="black";
 } else{
    color="white";
}
console.log("Color:",color)

let num=13;
if(num%2==0){
    type=("Even"); 
}else{
    type="odd"
}
console.log("Number is",type)

let age=17;
if(age>18){
    ability="vote";
}else if(age==18){
    ability="vote and drive";
}else{
    ability="nothing";
}
console.log("you can do :",ability)

// ternary operators
// condition ? True output:False Output

let saal=25;
let result=saal>=18?"Adult":"not adult";
console.log(result)