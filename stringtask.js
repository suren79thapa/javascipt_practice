// Write a program to reverse a string without using .reverse().
// so i will be making function for that
function reverse_string(str) {
  let rev = "";
  for (let i = str.length - 1; i >= 0; i--) {
    rev += str[i];
  }
  return rev;
}
console.log(reverse_string("hello"));
console.log(reverse_string("madam"));
// now i will be using for...of for only the iterable like items
const word = "mydomain";
for (char of word) {
  console.log(char);
}
// so what i find is that i get the value for...of loop and it is good for the iterable items such as string and array but not directly for the object
// we use for...in it gives the index or key so it is usefule in object so i will be looking for that
let user = {
  name: "Alice",
  age: 25,
  city: "Paris",
};
// now basic object iteration
for (i in user) {
  console.log(i, ":", user[i]);
}
// Real-world Backend Use Case

// Imagine you get a request body in Node.js:
let reqBody = {
  username: "new_user",
  password: "12345",
  email: "",
};
for (let field in reqBody) {
  if (!reqBody[field]) {
    console.log(`the ${field} is not filled`);
  } else {
    console.log(`the ${field} is filled`);
  }
}
// Check if a given string is a palindrome.
// Example: "madam" → true, "hello" → false.
function check_palindrome(str) {
  let rev_str = "";
  for (let i of str) {
    rev_str = i + rev_str;
  }
  if (str === rev_str) {
    return true;
  } else {
    return false;
  }
}
console.log(`is hari a palindrome ?:${check_palindrome("madam")}`);
// Convert "hello world" into "Hello World" (capitalize first letter of each word).
let small_word = "hello world";
let words = small_word.split(" ");
console.log(words);
let capitalized_words = [];
for (let i of words) {
  capitalized_words.push(i[0].toUpperCase() + i.slice(1));
}
capital_word = capitalized_words.join(" ");
console.log(capital_word);
// i will be doing the same problem with the function also using regex
let sentence = "hello world nepal china";
let result = sentence.replace(/\b\w/g, (char) => char.toUpperCase());
console.log(result); // "Hello World"
