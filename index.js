//hello this is single line comment
// const person = "harendra";
// person = "raj";
// const personName = "ram jee";
// const habits = "cricket";
// console.log("hello-universe!");
// console.log("i am new text");
// console.log(personName, habits);
// console.log(12);
// console.log(true);
// const fName = "Hari";
// const lName = "Thapa";
// const username = "ram";
// const age = 90;
// const habits = "dance,sing,read";
// console.log(fName.concat(" ").concat(lName));
// console.log("hello" + " " + fName + " " + lName);
//template string
// const allVarSentence = `asknd sjaksad ${username.toUpperCase()} \n ${age} ${habits}`;

// console.log(allVarSentence);
// const a = 10;
// const b = 40;
// const sumstring = `${a} plus ${b} equals to ${a + b}`;
// console.log(sumstring);
// now learning about the switch
// const grad = "C";
// switch (grad) {
//   case "A":
//     console.log("grade is A");
//     break;
//   case "B":
//     console.log("grade is B");
//     break;
//   case "C":
//     console.log("grade is C");
//     break;
//   case D:
//     console.log("grade is D");
//     break;
//   default:
//     console.log("no grade");
// }
// const colors = ["red", "black", "pink", "green", "violet"];
// const persons = ["ram", "hari", "bishal", "sanjog"];
// const productbrands = ["apple", "rolex", "gucci", "lv"];
// const carmodels = ["tesla", "byd", "thar", "toyota"];
// const numbers = [5, 7, 9, 35, 67, 34];
// console.log(numbers[5]);
//now learning the operation
// numbers.push(99);
// console.log(numbers);
//to remove the element
// numbers.pop();
// console.log(numbers);
//to remove the number from the left side or the front
// numbers.shift();
// console.log(numbers);
// to add the item from the left side
// numbers.unshift(60);
// console.log(numbers);
// console.log(numbers.length);
// const number = [11, 22, 33, 44, 55];
// const newNumbers = [9, 5, 6, 7, 8];

//numbers[1] = 99;
// the above shows we can update the array items even after initialization
//console.log(numbers.at(4));
//console.log(numbers.concat(9, 5, 6, 7));

// console.log(numbers.concat(newNumbers));

// console.log([...number, ...newNumbers]);
// console.log("hello jee");
// only unique data use garna parema we use sets
// const newnumb = [2, 3, 5, 7, 9, 55, 67, 34, 9, 3];
// const m = new Set(newnumb);
// console.log(m);
//but we oftenly use set object so we want that value in array so we can convert that into array
// console.log([...m]);
// console.log(typeof newnumb);
// console.log(typeof newnumb.join("--"));
// it creates the whole item as string
// console.log(newnumb.join("--"));
// primitive types  Array - Object -Function

// forEach , filter , find, reduce, map
// loop /call back function

// const number_slice = [11, 22, 33, 44, 55];

// console.log(number_slice.reverse());
//now to delete the specific item with slice
// console.log(number_slice.splice(1, 2));
// console.log(number_slice);
//still continue with the slicing
// const numb_slice = [5, 7, 3, 6, 2];
// console.log(numb_slice.splice());
const number = [11, 99, 22, 33, 44];
const square_number = [];
for (let n of number) {
  square_number.push(n * n);
}
console.log(square_number);
// there are two ways to create the function
// function greet() {

// yeslai jata tatai bata call garna milcha

// }

// const greet1 = () => {
//yeslai declare garisakapachi tala matra milcha call garna
// }
function greet(name, age) {
  console.log("hello" + name + age);
}
greet("bishal", 35);
function sumsFunc(numbers) {
  let sum_result = 0;
  for (let n of numbers) {
    sum_result += n;
  }
  console.log(`the sum of numbers is ${sum_result}`);
}

sumsFunc([11, 22, 33, 44, 55]);
const m = (a, b) => {};
// call back function
// jun function chai pass garincha rw tow chai call chaii parent function ma huncha teslai call back function bhanincha
const numbers = (func) => {
  func();
};

const some = () => {
  console.log("lkjlkj");
};
// some is the call back function
numbers(some);
const learn = (func, num) => {
  func();
  num();
};
learn(
  () => {
    console.log("hello jee");
  },
  () => {
    console.log("i am hari");
  }
);
