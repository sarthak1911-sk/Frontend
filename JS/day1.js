// /* JavaScript Data Types Examples */

// // 1. Number
// let num = 42;
// console.log(num, typeof num);

// // 2. String
// let str = "Hello, World!";
// console.log(str, typeof str);

// // 3. Boolean
// let bool = true;
// console.log(bool, typeof bool);

// // 4. Undefined
// let undef;
// console.log(undef, typeof undef);

// // 5. Null
// let nul = null;
// console.log(nul, typeof nul);

// // 6. Object
// let obj = { name: "Alice", age: 25 };
// console.log(obj, typeof obj);

// // 7. Array (which is an object)
// let arr = [1, 2, 3];
// console.log(arr, typeof arr);

// // 8. Symbol
// let sym = Symbol("unique");
// console.log(sym, typeof sym);

// // 9. BigInt
// let bigInt = 1234567890123456789012345678901234567890n;
// console.log(bigInt, typeof bigInt);

// Array creation
let fruits = ["Apple", "Banana", "Cherry"];
console.log(fruits);

// Accessing array elements
console.log(fruits[0]); // "Apple"

// Modifying array elements
fruits[1] = "Blueberry";
console.log(fruits);

// Array length
console.log(fruits.length);

// Adding elements (push)
fruits.push("Date");
console.log(fruits);

// Removing last element (pop)
let lastFruit = fruits.pop();
console.log(lastFruit, fruits);

// Adding element at beginning (unshift)
fruits.unshift("Apricot");
console.log(fruits);

// Removing first element (shift)
let firstFruit = fruits.shift();
console.log(firstFruit, fruits);

// Iterating over array
fruits.forEach(function (fruit, index) {
  console.log(index, fruit);
});

// Array methods: map, filter, reduce
let upperFruits = fruits.map((fruit) => fruit.toUpperCase());
console.log(upperFruits);

let shortFruits = fruits.filter((fruit) => fruit.length <= 5);
console.log(shortFruits);

let totalLength = fruits.reduce((sum, fruit) => sum + fruit.length, 0);
console.log(totalLength);

// Checking if variable is array
console.log(Array.isArray(fruits));

// Multidimensional arrays
let matrix = [
  [1, 2],
  [3, 4],
];
console.log(matrix[1][0]); // 3

// Spread operator with arrays
let moreFruits = [...fruits, "Elderberry"];
console.log(moreFruits);

// Destructuring arrays
let [a, b, c] = fruits;
console.log(a, b, c);

// Array methods (all common ones)
console.log(fruits.concat(["Fig", "Grape"])); // concat
console.log(fruits.join(", ")); // join
console.log(fruits.slice(1, 3)); // slice
console.log(fruits.splice(1, 1, "Kiwi")); // splice (removes and adds)
console.log(fruits); // after splice
console.log(fruits.indexOf("Kiwi")); // indexOf
console.log(fruits.lastIndexOf("Kiwi")); // lastIndexOf
console.log(fruits.includes("Apple")); // includes
console.log(fruits.find((fruit) => fruit.startsWith("K"))); // find
console.log(fruits.findIndex((fruit) => fruit.startsWith("K"))); // findIndex
console.log(fruits.every((fruit) => typeof fruit === "string")); // every
console.log(fruits.some((fruit) => fruit.length > 6)); // some
console.log(fruits.reverse()); // reverse
console.log(fruits.sort()); // sort
console.log(fruits.fill("Peach", 1, 3)); // fill
console.log(fruits.copyWithin(0, 2, 3)); // copyWithin
console.log(fruits.entries().next().value); // entries
console.log([...fruits.keys()]); // keys
console.log([...fruits.values()]); // values
console.log(fruits.toString()); // toString
console.log(fruits.flat()); // flat

// Array.from and Array.of
console.log(Array.from("Hello")); // Array.from
console.log(Array.of(1, 2, 3)); // Array.of

// Custom function: remove duplicates
function removeDuplicates(arr) {
  return [...new Set(arr)];
}
console.log(removeDuplicates(["Apple", "Banana", "Apple", "Cherry"]));

// Custom function: sum numbers in array
function sumArray(arr) {
  return arr.reduce((acc, val) => acc + val, 0);
}
console.log(sumArray([1, 2, 3, 4]));

// Custom function: flatten nested arrays
function flattenArray(arr) {
  return arr.flat(Infinity);
}
console.log(flattenArray([1, [2, [3, 4]], 5]));

// Custom function: chunk array
function chunkArray(arr, size) {
  let result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}
console.log(chunkArray([1, 2, 3, 4, 5, 6], 2));

// Function Declaration
function greet(name) {
  return "Hello, " + name + "!";
}
console.log(greet("Sarthak"));

// Function Expression
const add = function (a, b) {
  return a + b;
};
console.log(add(2, 3));

// Arrow Function
const multiply = (a, b) => a * b;
console.log(multiply(4, 5));

// Immediately Invoked Function Expression (IIFE)
(function () {
  console.log("IIFE executed!");
})();

// Default Parameters
function sayHello(name = "Guest") {
  return "Hello, " + name;
}
console.log(sayHello());
console.log(sayHello("Alice"));

// Rest Parameters
function sumAll(...numbers) {
  return numbers.reduce((acc, val) => acc + val, 0);
}
console.log(sumAll(1, 2, 3, 4));

// Arguments Object
function showArguments() {
  console.log(arguments);
}
showArguments("a", "b", "c");

// Callback Function
function processUserInput(callback) {
  const name = "Sarthak";
  callback(name);
}
processUserInput(function (name) {
  console.log("User name is " + name);
});

// Higher Order Function
function repeat(fn, times) {
  for (let i = 0; i < times; i++) {
    fn();
  }
}
repeat(() => console.log("Repeated!"), 3);

// Function as Object Property (Method)
const person = {
  name: "Sarthak",
  greet: function () {
    console.log("Hello, " + this.name);
  },
};
person.greet();

// Function Constructor
function Car(model) {
  this.model = model;
}
const myCar = new Car("Tesla");
console.log(myCar.model);

// Arrow Function and 'this'
const objArrow = {
  name: "Arrow",
  show: () => {
    // 'this' is not bound in arrow functions
    console.log(this.name);
  },
};
objArrow.show();

// Named vs Anonymous Functions
function namedFunc() {
  return "Named";
}
const anonFunc = function () {
  return "Anonymous";
};
console.log(namedFunc());
console.log(anonFunc());

// Recursive Function
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
console.log(factorial(5));

// Function Hoisting
hoisted();
function hoisted() {
  console.log("Function hoisted!");
}

// Generator Function
function* genNumbers() {
  yield 1;
  yield 2;
  yield 3;
}
const gen = genNumbers();
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);

// Async Function
async function asyncExample() {
  return "Async Result";
}
asyncExample().then(console.log);

// Function Binding: call, apply, bind
function showDetails(city) {
  console.log(this.name + " lives in " + city);
}
const user = { name: "Sarthak" };
showDetails.call(user, "Delhi");
showDetails.apply(user, ["Mumbai"]);
const boundFunc = showDetails.bind(user, "Pune");
boundFunc();

// Closures
function outer() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}
const counter = outer();
console.log(counter());
console.log(counter());

// Function returning function
function makeMultiplier(x) {
  return function (y) {
    return x * y;
  };
}
const double = makeMultiplier(2);
console.log(double(5));

// Arrow function with implicit return
const square = (x) => x * x;
console.log(square(6));

// Prerequisites for learning React from JavaScript:

// 1. Variables and Data Types
//   - let, const, var
//   - Primitive types (number, string, boolean, null, undefined, symbol, bigint)
//   - Reference types (object, array, function)

// 2. Operators
//   - Arithmetic, comparison, logical, assignment, spread/rest

// 3. Control Structures
//   - if/else, switch, for, while, do-while, forEach, map, filter, reduce

// 4. Functions
//   - Declaration, expression, arrow functions
//   - Parameters, arguments, default/rest parameters
//   - Callbacks, higher-order functions, closures

// 5. Objects and Arrays
//   - Creation, access, modification
//   - Methods (push, pop, shift, unshift, splice, slice, concat, map, filter, reduce, etc.)
//   - Destructuring, spread operator

// 6. Scope and Hoisting
//   - Global, function, block scope
//   - Variable/function hoisting

// 7. The 'this' keyword
//   - Context in functions, objects, arrow functions

// 8. ES6+ Features
//   - let/const, arrow functions, template literals, destructuring, modules (import/export), classes

// 9. DOM Manipulation (basic understanding)
//   - document.getElementById, querySelector, event handling

// 10. Asynchronous JavaScript
//    - Callbacks, Promises, async/await

// 11. Error Handling
//    - try/catch, throw

// 12. Basic understanding of modules and imports/exports

// These concepts form the foundation for understanding React's component-based architecture, JSX, props, state, event handling, and hooks.
