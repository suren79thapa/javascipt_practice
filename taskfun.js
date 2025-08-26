// filter task
// const number = [2, 6, 9, 11, 45, 89, , 60, 10, 50];
// filter_even_number = number.filter((n) => n % 2 === 0);
// console.log(filter_even_number);
//keep the numbers greater than 50
// greater_50 = number.filter((num) => num > 50);
// console.log(greater_50);
// divisible_2and5 = number.filter((num) => num % 2 === 0 || num % 5 === 0);
// console.log(divisible_2and5);
// find task
const number = [1, 5, 7, 9, 10, 150, 102];
const num1 = [1, 3, 4, 5];
// const find_greater_100 = number.find((num, i) => num > 100);
// console.log(find_greater_100);
// reduce task
// const sum_number = number.reduce((a, b) => a + b);
// console.log(sum_number);
// const product_number = num1.reduce((a, b) => a * b);
// console.log(product_number);
// const count_greater10 = number.reduce((a, b) => (b > 10 ? a + 1 : a), 0);
// console.log(count_greater10);
// // map
// const map_string = number.map((n) => `item:${n}`);
// console.log(map_string);
// learning about the object creation and more than that
// let person = {
//   name: "hari",
//   last_name: "thapa",
//   age: 30,
// };
// console.log(person.name);
// console.log(person.last_name);
// let person1 = {
//   "first name": "shyam",
//   last_name: "thapa",
//   age: 30,
// };
// let key = "first name";
// console.log(person1[key]);
// delete person1[key];
// console.log(person1);
// let user = {
//   name: "John",
//   age: 30,
// };

// let key = "name";
// console.log(user.key);
//
// objects are copied by reference not by value
// now i will be learning about the object creation
// object add,update and delete operation
const person = {
  nam: "hari",
  age: 32,
};
// to checkt the value
console.log(person.age);
console.log(person.nam);
// add the new property
person.address = "kathmandu";
console.log(person);
// update the property
person.addrss = "biratnagar";
console.log(person);
// delter the property
delete person.addrss;
console.log(person);
// update the property
person.address = "chitwan";
console.log(person);
person.address = {
  permanent_address: "pokhara",
  temporary_address: "kathmandu",
};
console.log(person);
console.log(person.address);
console.log(person.address.permanent_address);
//add the new property with array as value
person.expense = [400, 500, 600];
console.log(person);
console.log(person.expense[2]);
//checking property existence
console.log("expense" in person);
// console.log(person.hasOwnProperty("age"));
// for (let key in person) {
//   console.log(key, person[key]);
// }
//what if i needed the values in terms of array
console.log(Object.keys(person));
console.log(Object.values(person));
console.log(Object.entries(person));
//now destructuring the object
// it means i am unpacking the object assigning the value to the variable
const giftBox = {
  socks: "puma",
  chocolate: "cadburry",
};
console.log(giftBox.socks);
console.log(giftBox.chocolate);
const { socks, chocolate } = giftBox;
console.log(socks);
console.log(chocolate);
console.log(giftBox);
// lets say an object is well within the object and i want to destructure its value within a single step how can i do that?
// first i will be adding the object here in giftBox
giftBox.location = { city: "kathmandu", country: "Nepal" };
console.log(giftBox);
// now i will be destructuring it with new variable name as well
const {
  socks: moja,
  chocolate: mithai,
  location: { city: sahar, country: desh },
} = giftBox;
console.log(moja);
console.log(sahar);
console.log(desh);
// now about the shorthand object literal
// it means no need to write the name:name , age : age
// if i have the variable with same name as object property label matches and the object creation is done
const id = 45;
const gender = "male";
const person1 = { id, gender }; //shorthand object literal
console.log(person1);
// suppose i want to create the new object with previous or some object and add or modify to create new object we use ...operator
const pern = {
  gender: "male",
  age: 32,
};
const newperson = { ...pern, address: "birauta" };
console.log(newperson);
