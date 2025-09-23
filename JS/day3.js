// @@@@@@@@@@@@@@@@@@@@@@@    MAP     @@@@@@@@@@@@@@@@@@@@@@@@@@

// ## 🔹 1. Basic Number Transformations
let nums = [1, 2, 3, 4, 5];
// Square each number
let squares = nums.map((n) => n * n);
console.log(squares); // [1, 4, 9, 16, 25]

// Add 10 to each number
let addTen = nums.map((n) => n + 10);
console.log(addTen); // [11, 12, 13, 14, 15]

// ## 🔹 2. With `index`
let letters = ["a", "b", "c"];
// Append index to each element
let withIndex = letters.map((val, i) => val + i);
console.log(withIndex); // ["a0", "b1", "c2"]

// ## 🔹 3. String Transformations

let words = ["hello", "world", "map"];
// Convert to uppercase
let upper = words.map((w) => w.toUpperCase());
console.log(upper); // ["HELLO", "WORLD", "MAP"]
// Get string lengths
let lengths = words.map((w) => w.length);
console.log(lengths); // [5, 5, 3]

// ## 🔹 4. Working with Objects

let students = [
  { name: "Amit", marks: 85 },
  { name: "Neha", marks: 92 },
  { name: "Sarthak", marks: 78 },
];
// Extract names
let names = students.map((s) => s.name);
console.log(names); // ["Amit", "Neha", "Sarthak"]
// Create new objects with grade
let graded = students.map((s) => ({
  name: s.name,
  grade: s.marks >= 90 ? "A" : "B",
}));
console.log(graded);

// ## 🔹 5. Mapping Booleans
let ages = [15, 22, 18, 30];

// Check if each person is adult
let isAdult = ages.map((age) => age >= 18);
console.log(isAdult); // [false, true, true, true]

// ## 🔹 6. Mapping Nested Arrays
let numbers = [
  [1, 2],
  [3, 4],
  [5, 6],
];
// Double each number in nested arrays
let doubled = numbers.map((arr) => arr.map((n) => n * 2));
console.log(doubled); // [[2, 4], [6, 8], [10, 12]]

// ## 🔹 7. Convert Data Format
let users = [
  { first: "Sarthak", last: "Karale" },
  { first: "Neha", last: "Sharma" },
];

// Full names
let fullNames = users.map((u) => `${u.first} ${u.last}`);
console.log(fullNames); // ["Sarthak Karale", "Neha Sharma"]

// ## 🔹 8. Map + Math Functions
let values = [4, 9, 16, 25];
// Square roots
let roots = values.map(Math.sqrt);
console.log(roots); // [2, 3, 4, 5]

// ## 🔹 9. Chaining with `filter` + `map`
let nums1 = [1, 2, 3, 4, 5, 6];

// Double only even numbers
let doubledEvens = nums1.filter((n) => n % 2 === 0).map((n) => n * 2);
console.log(doubledEvens); // [4, 8, 12]

// ## 🔹 10. Using `map()` for DOM Manipulation (real-world)
let items = ["Home", "About", "Contact"];

// Create <li> list items
let listItems = items.map((text) => `<li>${text}</li>`).join("");

console.log(listItems);

// ## 🔹 11. Mapping to Objects (Key-Value Pairs)

let fruits = ["apple", "banana", "mango"];
// Convert to objects
let fruitObjects = fruits.map((f, i) => ({ id: i + 1, name: f }));
console.log(fruitObjects);

// ................................................................................

let p = [
  { id: 1, nm: "pen", price: 10 },
  { id: 2, nm: "pen", price: 10 },
  { id: 3, nm: "pen", price: 10 },
];
console.log(p);

let capprodname = p.map((pro) => pro.nm.toUpperCase());
console.log(capprodname);

let updatepro = p.map((p) => ({
  ...p,
  nm: p.nm.toUpperCase(),
  price: p.price * 10,
  mulprice: p.price * 10,
}));
console.log(updatepro);

// ////////////////////////////////////////////////////////////////////

// @@@@@@@@@   FILTER    @@@@@@@@@@

// 1. Basic Example
let numbers1 = [1, 2, 3, 4, 5, 6];
// Keep only even numbers
let evens = numbers1.filter((n) => n % 2 === 0);
console.log(evens);

// 2. Filter with index
let arr = ["a", "b", "c", "d"];
// Keep only even index elements
let evenIndex = arr.filter((val, i) => i % 2 === 0);
console.log(evenIndex);

// 3. Filter Strings
let word = ["apple", "banana", "mango", "kiwi", "grapes"];
// Keep words longer than 5 characters
let longWords = word.filter((w) => w.length > 5);
console.log(longWords);

// 4. Filter Objects
let student = [
  { name: "Amit", marks: 85 },
  { name: "Neha", marks: 40 },
  { name: "Sarthak", marks: 92 },
];
// Keep only students with passing marks (>= 50)
let passed = student.filter((s) => s.marks >= 50);
console.log(passed);

// ✅ 5. Filter Booleans
let value = [0, 1, "", "hello", false, true, null, "js"];
// Keep only truthy values
let truthy = value.filter(Boolean);
console.log(truthy);

// ✅ 6. Remove Duplicates
let nums12 = [1, 2, 2, 3, 4, 4, 5];
// Keep only first occurrence
let unique = nums12.filter((val, i, arr) => arr.indexOf(val) === i);
console.log(unique);

// ✅ 7. Filter Nested Arrays
let nested = [[1, 2], [3, 4, 5], [6]];
// Keep only arrays with length > 2
let longer = nested.filter((arr) => arr.length > 2);
console.log(longer);

// ✅ 8. Real-World Example: Search Filter
let products = ["laptop", "phone", "tablet", "camera"];
// Search for "ph"
let search = products.filter((p) => p.includes("ph"));
console.log(search);

// ✅ 9. Filter Numbers with Condition
let ages1 = [12, 18, 22, 15, 30];
// Keep only adults
let adults = ages1.filter((age) => age >= 18);
console.log(adults); // [18, 22, 30]

// ✅ 10. Chaining with map() + filter()
let nums3 = [1, 2, 3, 4, 5, 6];
// Square only even numbers
let squaredEvens = nums3.filter((n) => n % 2 === 0).map((n) => n * n);
console.log(squaredEvens);

// @@@@@@@@@@@@@@@@    REDUCE   @@@@@@@@@@@@@@@@@@

// array.reduce((accumulator, currentValue, index, array) => {
//    // return updated accumulator
// }, initialValue);
// * **accumulator** → stores the result across iterations
// * **currentValue** → current element being processed
// * **initialValue** → optional (if not given, first array element is used)

// ## 🔹 1. Sum of Numbers
let s = [1, 2, 3, 4, 5];
let sum = s.reduce((acc, val) => acc + val);
console.log(sum);

// ## 🔹 2. Multiply All Numbers
let n = [1, 2, 3, 4];
let product = n.reduce((acc, val) => acc * val);
console.log(product);

// ## 🔹 3. Find Maximum and Minimum
let nus = [10, 5, 8, 20, 3];
// Max
let max = nus.reduce((acc, val) => (val > acc ? val : acc), nus[0]);
console.log(max);
// Min
let min = nus.reduce((acc, val) => (val < acc ? val : acc), nus[0]);
console.log(min);

// ## 🔹 4. Count Occurrences of Elements
let fruit = ["apple", "banana", "apple", "orange", "banana", "apple"];
let count = fruit.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});
console.log(count);

// ## 🔹 5. Flatten Nested Arrays
let nes = [
  [1, 2],
  [3, 4],
  [5, 6],
];
let flat = nes.reduce((acc, arr) => acc.concat(arr), []);
console.log(flat);

// ## 🔹 6. Remove Duplicates
let ns = [1, 2, 2, 3, 4, 4, 5];
let uniqe = ns.reduce((acc, val) => {
  if (!acc.includes(val)) acc.push(val);
  return acc;
}, []);
console.log(uniqe);

// ## 🔹 7. Sum of Object Properties
let stu = [
  { name: "Amit", marks: 85 },
  { name: "Neha", marks: 92 },
  { name: "Sarthak", marks: 78 },
];
let totalMarks = stu.reduce((acc, s) => acc + s.marks, 0);
console.log(totalMarks);

// ## 🔹 8. Group by Property
let peopl = [
  { name: "Amit", city: "Pune" },
  { name: "Neha", city: "Mumbai" },
  { name: "Sarthak", city: "Pune" },
];
let grouped = peopl.reduce((acc, person) => {
  (acc[person.city] = acc[person.city] || []).push(person.name);
  return acc;
}, {});
console.log(grouped);

// ## 🔹 9. Convert Array to Object
let ids = [101, 102, 103];
let name = ["Amit", "Neha", "Sarthak"];
let obj = ids.reduce((acc, id, i) => {
  acc[id] = name[i];
  return acc;
}, {});
console.log(obj);

// ## 🔹 10. Use `reduce()` for String Concatenation
let wds = ["JavaScript", "is", "fun"];
let sentence = wds.reduce((acc, word) => acc + " " + word);
console.log(sentence);

// ## 🔹 11. Average Value
let s1 = [10, 20, 30, 40, 50];
let avg = s1.reduce((acc, val, i, arr) => {
  acc += val;
  return i === arr.length - 1 ? acc / arr.length : acc;
}, 0);
console.log(avg);
