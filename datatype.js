/*
=> Primitive datatype :
1.String 
2.number 
3.boolean
4.null
5.undefined
6.symbol(create unique values) 
7.BigInt

*/

//1.string
let name='moniii';
console.log(typeof name);

//2.number
let age=22;
console.log(typeof number);
console.log('My age is' +age);

//3.boolean
let isAnimal=false;
console.log(typeof isAnimal);

//4.null
let x=null;
console.log(typeof x);
console.log(null == 0);

//5.undefined
let myCity;
console.log(typeof myCity);

//6.symbol
const id=Symbol('123')
const anotherId = Symbol('123');
console.log(id === anotherId) 

//7.bigint
let BigNumber= 3456743567732n
console.log(typeof BigNumber)

/*
=> Non-primitive datatypes
1.Array => return object
2.Objects => return  object
3.Function => return function
*/

//1.Array
const hero=["shahrukh","devgan","shahid"]
let myObj={
    name: 'moniii',
    age: 21,
    
}
console.log(hero);
console.log(myObj);

//2.Function
const myFunction = function(){
    console.log("Hello world");
}
console.log(myFunction);

