let name= "monali"
let repoCount = 50
 //console.log(name + repoCount + 20);
 console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

 //other types of String declaration
 const otherName= new String('monali-ch'); 
 console.log(otherName[1]); //key-value pair access 0: 'm', 1: 'o' etc...
 console.log(otherName.length); //8
 console.log(otherName.toUpperCase());
 console.log(otherName.toLowerCase());
 console.log(otherName.charAt('4')); //index position
 console.log(otherName.indexOf('c')); //character position

//return substring aspecific position
const newString = otherName.substring(1,5)
console.log(newString);

//section of a string
const anotherString = otherName.slice(-8,4); 
console.log(anotherString);

//remove space
const newString1 = "    monali    ";
console.log(newString1);
console.log(newString1.trim());

const fullName ="monaliChotaliya";
console.log(fullName.replace('t','v')); //replace value
console.log(fullName.includes('moniii')); //monii is not in string so false

console.log(fullName.split('-'));   