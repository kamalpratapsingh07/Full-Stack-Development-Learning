// Q1
// const files = [
//   { name: "todo.txt", type: "file" },
//   { name: "photos", type: "folder" },
//   { name: "notes.txt", type: "file" },
// ];

const { checkPrimeSync } = require("node:crypto")

// const name = "notes.txt"

// const fileData = files.find((file) => file.name === name)

// const fileData = files.find((file) => {
//     return file.name === name
// })

// console.log(fileData)


// Q2

// const files = [
//   { name: "todo.txt", type: "file", size: 120 },
//   { name: "photos", type: "folder", size: 0 },
//   { name: "notes.txt", type: "file", size: 450 },
// ];

// const type = "file"

// const fileData = files.find((file) => file.type === type)
// console.log(fileData)

// Q3
// const files = [
//   { name: "readme.md", type: "file", size: 250 },
//   { name: "photos", type: "folder", size: 0 },
//   { name: "small.txt", type: "file", size: 40 },
//   { name: "report.txt", type: "file", size: 180 },
//   { name: "archive.txt", type: "file", size: 900 },
// ];


// const eligibleFile = files.find((file) => {
//     return (
//         file.type === "file" && file.size >= 100 && file.name.endsWith('.txt')
//     )
// })

// console.log(eligibleFile)

// Q4
// const files = [
//   { name: "todo.txt", type: "file", size: 120 },
//   { name: "photos", type: "folder", size: 0 },
//   { name: "notes.txt", type: "file", size: 450 },
// ];

// const photosIndex = files.findIndex((file) => file.name === "photos")
// console.log(photosIndex)

// Q5

// const files = [
//   { name: "todo.txt", type: "file", size: 120 },
//   { name: "photos", type: "folder", size: 0 },
//   { name: "notes.txt", type: "file", size: 450 },
// ];

// const eligibleFileIndex = files.findIndex((file) => file.type === "file" && file.size >= 100 && file.name.endsWith(".txt"))

// console.log(eligibleFileIndex)

// Q6

// const numbers = [3, 8, 12];

// hasNumberoverTen = numbers.find((number) => number >= 10)
// console.log(hasNumberoverTen)

// Q7

// const numbers = [3, 8, 12];

// hasNumberoverTen = numbers.some((number) => number >= 10)
// console.log(hasNumberoverTen)


//promises in javascript

// const filePromise = new Promise((resolve, reject) => {
//   const fileExists = true;

//   if (fileExists) {
//     resolve("File contents loaded");
//   } else {
//     reject(new Error("File not found"));
//   }
// });


//ternary operator in javascript

// const isLoggedIn = false;

// let message;

// if (isLoggedIn) {
//     message = "Welcome";
// } else {
//     message = "Please login";
// }

// let result = isLoggedIn === true ? "Welcome" :   "You are not allowed"

// console.log(result)

// const isLoggedIn = true;

// let message;

// if (isLoggedIn) {
//     message = "Welcome";
// } else {
//     message = "Please login";
// }

// let message = isLoggedIn = true ? "Welcome" : "Plesae login"

// const directory = {
//     id: "dir101",
//     name: "Documents",
//     files: [],
//     directories: []
// };

// const dirResult = directory.files.length > 0 ? "Files available" : "No files available"

// console.log(dirResult)

// const number = 15;

// const result = number > 10 ? "Greater" : "Smaller";

// console.log(result);

// convert in ternary

// const isAdmin = false;

// let message = isAdmin ? "Access granted" : "Access denied"
// console.log(message)
// if (isAdmin) {
//     message = "Access granted";
// } else {
//     message = "Access denied";
// }

// const parentDirId = "";

// const id = parentDirId ? parentDirId : "root101";

// console.log(id);

// const parentDirId = ""

// const parentDir = parentDirId ? "parent found" : "parent not found"

// console.log(parentDir)

// const age = 20;
// const hasID = false;

// const result = age >= 18 ? hasID ? "Entry allowed" : "ID required" : "Underage";

// console.log(result);

// const age = 22;
// const hasID = false;
// const isBanned = true;

// const result = age >= 18 ? hasID ? isBanned ? "Access denied" : "Entry allowed" : "ID required" : "Underage";

// console.log(result);

//Logical operators

// const age = 22;
// const hasID = true;

// const result = age >= 40 && hasID;

// console.log(result); // true


// const isAdmin = false;
// const isOwner = true;

// if(isAdmin || isOwner) {
//     console.log('permission granted')
// }

// const result = isAdmin || isOwner

// console.log(result)

// if(!isAdmin ) {
//     console.log("You're not a admin")
// }else{
//     console.log("Verified account")
// }

