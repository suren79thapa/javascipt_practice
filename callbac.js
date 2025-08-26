// const sayhello = (callback) => {
//   console.log("Hello");
//   callback();
// };
// sayhello(() => {
//   console.log("this is callbackfunction");
// });
// const addnumber = (a, b, callback) => {
//   const result = a + b;
//   callback(result);
// };
// addnumber(3, 10, (res) => console.log(`the result is ${res}`));
// const runsteps = (step1, step2) => {
//   step1();
//   step2();
// };
// runsteps(
//   () => console.log("this is step1"),
//   () => console.log("this is step2")
// );
// const delay = (callback) => {
//   console.log("hey i am the messenger");
//   setTimeout(() => {
//     console.log("hello i am the delayed message");
//     const nam = "ram";
//     callback(nam);
//   }, 3000);
// };
// delay((ne) => {
//   console.log(`i am ${ne}`);
// });
const checkEvenOdd = (num, callbackEven, callbackOdd) => {
  if (num % 2 === 0) {
    callbackEven(num);
  } else {
    callbackOdd(num);
  }
};
checkEvenOdd(
  10,
  (n) => {
    console.log(`the number ${n} is even`);
  },
  (n) => {
    console.log(`the number ${n} is odd`);
  }
);
// for question number 8
const repeat = (n, callback) => {
  for (let i = 1; i <= n; i++) {
    callback(i);
  }
};
repeat(5, (n) => console.log(`hello ${n}`));
