// this keyword in object
// shouldn't use of arrow function with this
const person = {
  firstName: "ram",
  lastName: "shyam",
  getFullName: function () {
    console.log(`${this.firstName} ${this.lastName}`);
  },
};

person.getFullName();
//function constructor
// eutai property rw function cha multiple object ma tw hamila constructor use garna sakcham
// name must be capital
// we must use new keyword for object creation with constructor
const Persn = function (name, age) {
  (this.PersonName = name), (this.age = age);
};
const person1 = new Persn("hari", 56);
const person2 = new Persn("shyam", 45);
console.log(person1);
console.log(person2);
// function constructor
// it can be done by below method
// function Person(name, age) {
//   this.personName = name;
//   this.age = age;
// }
const date = new Date();
console.log(date.getMonth());
console.log(date.getDate());
// other way to create the object is shown
const per = new Object();
console.log(per);
per.name = "saugat";
per.age = 32;
console.log(per);
// working with error constructor
const error = new Error("something went wrong");
console.log(error.message);
// now learning about the class
//function return task
const str = "kiran";
const first_char = str.at(0);
console.log(first_char);
const mul_arr = (arr_num) => {
  res_mul = 1;
  for (let num of arr_num) {
    res_mul = num * res_mul;
  }
  return res_mul;
};
const multiplication_array = mul_arr([4, 5, 6]);
console.log(multiplication_array);
