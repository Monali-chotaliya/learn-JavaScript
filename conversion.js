
let score="33"

console.log(typeof score);

let valueInNumber = Number(score)
console.log(typeof valueInNumber);



let score1="33abc"

console.log(typeof score1);

let valueInNumber1 = Number(score)
console.log(valueInNumber1); 


let score2="monali"   
console.log(typeof score2);

let valueInNumber2 = Number(score)
console.log(typeof valueInNumber2);
console.log(valueInNumber2);

//"33" => 33
//"33abc" => NaN
//true => 1; false 0
//null => 0
//undefined => undefined
//"monali" => NaN

/*//conversion in boolean
let isLoggedIn = "monali"

let booleanLoggedIn = Boolean(isLoggedIn);
console.log(booleanLoggedIn);

//1 => true
//"" => false
//"monali" => true

*/
//conversion String
let someNumber = 33

let StringNumber= String(someNumber);
console.log(StringNumber);
console.log(typeof StringNumber);