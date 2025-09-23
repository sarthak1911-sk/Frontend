console.log("conditional statement");
// === for content and datatype.
// if ("a" == "b") {
//   console.log("condition is true");
// } else {
//   console.log("condition is not true");
// }

// let a = 4;
// switch (a) {
//   case 1:
//     console.log("one");
//     break;
//   case 2:
//     console.log("two");
//     break;
//   case 3:
//     console.log("three");
//     break;
//   case 4:
//     console.log("four");
//     break;
//   default:
//     console.log("wrong input");
// }

// let age2 = 16;
// let result = age2 >= 18 ? "Adult" : "Minor";
// console.log(result); // Minor

console.log("Looping in js");

// for loop
// for (let i = 1; i <= 5; i++) {
//   console.log("Number:", i);
// }

// while loop
// let i = 1;
// while (i <= 5) {
//   console.log("Count:", i);
//   i++;
// }

// // do while loop
// let i = 1;
// do {
//   console.log("Value:", i);
//   i++;
// } while (i <= 5);

// // for...in loop
// let person = { name: "Sarthak", age: 22, city: "Pune" };
// for (let key in person) {
//   console.log(key + ":", person[key]);
// }

// // for...of loop
// let arr = [10, 20, 30];
// for (let value of arr) {
//   console.log(value);
// }
// let str = "JS";
// for (let char of str) {
//   console.log(char);
// }

// // forEach method (array loop) morden way of looping in a array
// let numbers = [1, 2, 3, 4, 5];
// numbers.forEach((num) => {
//   console.log("Square:", num * num);
// });

// let students = [
//   { name: "sk", age: 21 },
//   { name: "ok", age: 32 },
// ];
// console.log(students);

// function add(n1, n2) {
//   console.log(n1 + n2);
//   return "h1";
// }
// let b = add(20, 30);
// console.log(b);

let id = 20;
let url = `localhost:8080/user/${id}`; // template literals
console.log(url);
let url1 = "localhost:8080/user/" + id; // concatenation
console.log(url1);
