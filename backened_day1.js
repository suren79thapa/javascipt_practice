let money = 2;
let coffeePrice = 4;
// ternary operator
money > coffeePrice
  ? console.log("buy coffee")
  : console.log("not enough money");
//logical and we will be using that for simple if operations
let traffic_light = "red";
traffic_light === "green" && console.log("you can go");
// we will be using logical or for the default value
const juice = {
  sweet: "lassi",
  bitter: "",
};
let drink_juice = juice.bitter || "water";
console.log(drink_juice);
let user = {
  name: "John",
  email: "john@example.com",
  role: "admin", // role property
  isLoggedIn: true,
};
user.role === "admin"
  ? console.log("welcome Admin")
  : console.log("access denied");
