// 1. String Manipulation

// reverse a string
// let str = "sarthak karale";
// let rev = str.split("").reverse().join("");
// console.log(rev);

// check the string is palindrome or not
// let str = "madam";
// let rev = str.split("").reverse().join("");
// if (str === rev) {
//   console.log("palindrome");
// } else {
//   console.log("not a palindrome");
// }

// count the number of vowels in a stringlet count-0;
// let str = "sarthak karale";
// let count = 0;
// for (let i = 0; i < str.length; i++) {
//   if (
//     str[i] == "a" ||
//     str[i] == "e" ||
//     str[i] == "i" ||
//     str[i] == "o" ||
//     str[i] == "u"
//   ) {
//     count += 1;
//   }
// }
// console.log(count);

// capitalize the first letter of each word in a string
// let str = "sarthak karale";
// for (let i = 0; i < str.length; i++) {
//   for (let i = 0; i < str.length; i++) {
//     if (i == 0 || str[i - 1] == " ") {
//       str = str.substring(0, i) + str[i].toUpperCase() + str.substring(i + 1);
//     }
//   }
//   return str;
// }
// console.log(str);

// 2. Number & Math

//check the number is prime or not
// let num = 4;
// function prime(num) {
//   let a = true;
//   if (num <= 1) {
//     console.log("not a prime number");
//   }
//   for (let i = 2; i < num; i++) {
//     if (num % i === 0) {
//       a = false;
//     }
//   }
//   if (a) {
//     console.log("prime");
//   } else {
//     console.log("not a prime number");
//   }
// }
// prime(num);

//factorial of a number
// let num = 10;
// let fact = 1;
// for (let i = 1; i <= num; i++) {
//   fact *= i;
// }
// console.log(fact);

// fibonacci series
// let a = 0;
// let b = 1;
// let n = 8;
// console.log(a);
// console.log(b);
// let i = 0;
// while (i <= n) {
//   let c = a + b;
//   a = b;
//   b = c;
//   console.log(" " + c);
//   i++;
// }

//FizzBuzz from 1 to N.
// let n = 15;
// for (let i = 1; i <= n; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("fizzbuzz");
//   } else if (i % 3 === 0) {
//     console.log("fizz");
//   } else if (i % 5 === 0) {
//     console.log("buzz");
//   } else {
//     console.log(i);
//   }
// }

// 3. Arrays & Objects

// Find the largest number in an array.
// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 76, 34];
// let max = arr[0];
// for (let i = 0; i < arr.length; i++) {
//   if (max < arr[i]) {
//     max = arr[i];
//   }
// }
// console.log("Max element is " + max);

// Remove duplicates from an array.
// let arr = [1, 2, 3, 3, 2, 2, 2, 4];
// for (let i = 0; i < arr.length; i++) {
//   for (let j = i + 1; j < arr.length; j++) {
//     if (arr[i] === arr[j]) {
//       arr.splice(j, 1);
//       j--;
//     }
//   }
// }
// console.log(arr);

// Sort an array of numbers in ascending order.
// let arr = [5, 2, 9, 1, 5, 6];
// arr.sort(function (a, b) {
//   return a - b;
// });
// console.log(arr);

// Merge two arrays without using concat().
// let a = [1, 2, 3, 4, 5];
// let b = [6, 7, 8, 9, 10];
// let c = [...a, ...b];
// console.log(c);

// Find the second largest number in an array.
// let arr = [5, 2, 9, 1, 5, 6];
// arr.sort((a, b) => b - a);
// let secondLargest = arr[1];
// console.log(secondLargest);

// Count the occurrence of each element in an array
// let arr = [1, 2, 2, 3, 3, 3, 4];
// let count = {};
// for (let i = 0; i < arr.length; i++) {
//   let num = arr[i];
//   if (count[num]) {
//     count[num] = count[num] + 1;
//   } else {
//     count[num] = 1;
//   }
// }
// console.log(count);

// Swap two variables using destructuring
// let a = 5,
//   b = 10;
// [a, b] = [b, a];
// console.log(a, b);

// Write a function with default parameters
// function greet(name = "Guest") {
//   console.log("Hello, " + name + "!");
// }
// greet("Sarthak");
// greet();

// Convert a callback-based function into a promise
// Callback version
// function oldFunction(callback) {
//   setTimeout(() => {
//     callback("Data received");
//   }, 1000);
// }

// Promise version
// function newFunction() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Data received");
//     }, 1000);
//   });
// }
// Using promise
// newFunction().then(data => console.log(data));

// Use async/await to simulate fetching data from an API
// function fakeAPI() {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve("Data from API"), 1000);
//   });
// }
// async function fetchData() {
//   let data = await fakeAPI();
//   console.log(data);
// }
// fetchData();

// Add a new item to a list dynamically using a button click
{
  /* <ul id="myList"></ul>
<button id="addBtn">Add Item</button>

<script>
let btn = document.getElementById("addBtn");
let ul = document.getElementById("myList");

btn.onclick = function() {
  let li = document.createElement("li");
  li.textContent = "New Item";
  ul.appendChild(li);
}
</script> */
}

// Remove an item from a list when a button is clicked
// <ul id="myList">
//   <li>Item 1 <button class="removeBtn">Remove</button></li>
//   <li>Item 2 <button class="removeBtn">Remove</button></li>
// </ul>

// <script>
// document.querySelectorAll(".removeBtn").forEach(btn => {
//   btn.onclick = function() {
//     this.parentElement.remove(); // remove the li
//   }
// });
// </script>

let arr = [1, 2, 3, 4, 5];
let red = arr.reduce((ac, val) => ac + val);
console.log(red);
