const email = "jhondoe@gmail";
const normalized = email.toUpperCase();
console.log(normalized);

// in logging form someone might send  '   kapil  ' which is space before and after we need to use trim
const username = "   kapil  ";
console.log(username);
console.log(username.length);
const trimmed_username = username.trim();
console.log(trimmed_username);
console.log(trimmed_username.length);

// to validate if userdata(string contains specific pattern)
let email_user = "user@gmail.com";
email_user.includes("gmal") ? console.log("valid") : console.log("invalid");

// Checks if a string starts or ends with something.
// Why backend?
// Validating file uploads.
// Checking API key formats.
let file = "report.pdf";
file.endsWith(".pdf")
  ? console.log("genuine file")
  : console.log("not genuine");
// splits a string into an array.
// Why backend?
// Breaking query parameters from a URL.
// Parsing CSV data.
let url = "products?q=123";
const url_parts = url.split("=");
console.log(url_parts);
console.log(typeof url_parts);
// Replace part of a string with something else.
// Why backend?
// Censor bad words.
// Fix wrong formatting in logs.
let message = "This password is badword";
console.log(message.replace("badword", "******"));
// SLICE/SUBSTRING
// Extract part of a string.
// Why backend?
// Getting user ID from a token.
// Cutting unwanted parts of a string.
let token = "Bearer abc123xyz";
let actualToken = token.slice(7, 9);
let atoken = token.substring(10, 13);
console.log(actualToken);
console.log(atoken);
// convert string to json and json to string
// we will be using the json stringify and json.parse
let user = { name: "John", role: "admin" };
let str = JSON.stringify(user);
console.log(str);
// now convert that string tinto the object
let obje = JSON.parse(str);
console.log(obje);
//  .padstarts and .padends This ensures consistent formatting across database, logs, invoices.
const ticket_number = "42";
console.log(ticket_number.padStart(8, "0"));
// indexof lastindexof is Useful when parsing emails, URLs, or file paths.
console.log("user@gmail.com".indexOf("@"));
console.log("user@gmail.co@m".lastIndexOf("@")); //it folows the zero based index
// regex pattern
let strtocheck = "bat cat rat mat";
let regex = /[bcr]at/g;

console.log(strtocheck.match(regex)); // ["bat", "cat", "rat"]
let email1 = "john.doe@example.com";
let regex1 = /^([a-zA-Z0-9._]+)@([a-zA-Z0-9-]+)\.([a-z]{2,})$/;
let match = email1.match(regex1);
console.log(match[3]);
let str2 = "Hello World";
console.log(str2.match(/\s/));
let str3 = "Hello World";
console.log(str3.match(/\S/g));
const usernamecheck = "hari99";
const regex_user = /^[a-zA-Z0-9_]{3,7}$/;
const checkusername = usernamecheck.match(regex_user);
checkusername ? console.log("username matched") : console.log("not matched");
const phone_number = "123-456-7890";
const regex_phone = /^\d{3}-\d{3}-\d{4}$/;
const checkphonenumber = phone_number.match(regex_phone);
checkphonenumber
  ? console.log("phone number matched")
  : console.log("phone number not matched");
