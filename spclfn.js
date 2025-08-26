const arr = [2, 3, 6, 7, 9];
//i will be doubling the number and put it into the other array using the mapping function
let double_arr = [];
double_arr = arr.map((x) => x * 2);
console.log(double_arr);
const numbers = [11, 22, 33, 55, 78, 90];
let even_number = [];
let odd_number = [];
let sum = 0;
numbers.forEach((num, index) => {
  if (num % 2 === 0) {
    even_number.push(num);
  } else {
    odd_number.push(num);
  }
  sum += num;
});
console.log("even_number array =", " ", even_number);
console.log("odd_number array =", " ", odd_number);
console.log(`the sum is ${sum}`);
const numb = [11, 22, 33, 44, 55, 66];
let update_numb = [];
update_numb = numb.map((n) => {
  if (n === 55) {
    n = 99;
  }
  return n;
});
console.log(update_numb);
// it can be done by ternary operator
// return n === 55 ? 99 : n
// filtering even and odd number
console.log(numb.filter((n) => n % 2 === 0));
const find_number = numb.find((n, i) => {
  return n > 50;
});
console.log(find_number);
const m = numb.reduce((a, b) => a + b);
console.log(m);
const numb1 = [100, 1000, 500, 600, 700];
const largest_number = numb1.reduce((a, b) => (a > b ? a : b));
console.log(largest_number);
