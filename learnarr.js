// Convert these to arrow functions
// function greet(name) {
//   return "Hello, " + name;
// }

// function add(a, b) {
//   return a + b;
// }

// function isEven(n) {
//   return n % 2 === 0;
// }
// const greet = (nam) => "Hello" + nam;
// console.log(greet("hari"));
// const add = (a, b) => a + b;
// console.log(add(2, 4));
// const is_even = (n) => n % 2 === 0;
// console.log(is_even(8));
// function ask(question, yes, no) {
//   if (confirm(question)) yes();
//   else no();
// }

// ask(
//   "Do you agree?",
//   function () {
//     alert("You agreed.");
//   },
//   function () {
//     alert("You canceled the execution.");
//   }
// );
// const ask = (question, yes, no) => {
//   if (confirm(question)) {
//     yes();
//   } else {
//     no();
//   }
// };
// ask(
//   "Do you agree?",
//   () => alert("you agreed"),
//   () => alert("you canceled the execution")
// );
multiply = (a, b) => a * b;
console.log(multiply(5, 4));
const maketea = (callback, order) => {
  console.log("Tea is ready");
  const tea = "masala chai";
  const order_name = "black tea";
  callback(tea);
  order(order_name);
};
maketea(
  (chai) => {
    console.log("yes i am ready to take it the" + chai);
  },
  (oname) => {
    console.log("the order is" + oname);
  }
);

// const displayname = (dis,timeback) => {
//   console.log("i am calling back");
//   //   names = "surend";
//   dis();
// };
// displayname(() => {
//   setTimeout(() => {
//     const names = "harihar";
//     console.log("hello");
//     console.log(`hello ${names}`);
//   }, 3000);
// },5000);
const displyaname = (dis, timeback) => {
  console.log("diplaying the result");
  setTimeout(() => {
    const name = "ram";
    console.log("done waiting");
    dis(name); //calling the call backfunctio
  }, timeback);
};
displyaname((nam) => {
  console.log(`hello ${nam}`);
}, 4000);
