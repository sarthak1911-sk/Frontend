const products = [
  {
    id: 1,
    name: "Laptop",
    category: "Electronics",
    price: 50000,
    inStock: true,
    rating: 4.5,
  },
  {
    id: 2,
    name: "Mobile",
    category: "Electronics",
    price: 30000,
    inStock: true,
    rating: 4.7,
  },
  {
    id: 3,
    name: "Headphones",
    category: "Electronics",
    price: 2000,
    inStock: false,
    rating: 4.1,
  },
  {
    id: 4,
    name: "Shoes",
    category: "Fashion",
    price: 2500,
    inStock: true,
    rating: 4.2,
  },
  {
    id: 5,
    name: "Watch",
    category: "Fashion",
    price: 7000,
    inStock: false,
    rating: 4.3,
  },
  {
    id: 6,
    name: "Book",
    category: "Stationery",
    price: 500,
    inStock: true,
    rating: 4.8,
  },
  {
    id: 7,
    name: "Pen",
    category: "Stationery",
    price: 100,
    inStock: true,
    rating: 4.0,
  },
  {
    id: 8,
    name: "Tablet",
    category: "Electronics",
    price: 15000,
    inStock: true,
    rating: 4.4,
  },
  {
    id: 9,
    name: "Bag",
    category: "Fashion",
    price: 3000,
    inStock: true,
    rating: 4.6,
  },
  {
    id: 10,
    name: "Printer",
    category: "Electronics",
    price: 12000,
    inStock: false,
    rating: 4.2,
  },
];

//  size of products
let l = products.length;
console.log(l);

// add new products into existing products
products.push({
  id: 11,
  name: "TV",
  category: "Electronics",
  price: 20000,
  inStock: true,
  rating: 4.5,
});
console.log(products);

// remove the last product from the products
products.pop();
console.log(products);

// find the particular products
const p = products.find((p1) => p1.rating === 4.5);
console.log(p);

// return the specific portion (start index include and last index exclude)
const slice = products.slice(3, 5);
console.log(slice);

// at(index) → returns element at position.
console.log(products.at(2));

// includes(value) → checks if array contains a value.
let ids = products.map((p) => p.id);
console.log(ids.includes(3));

// sort() → sorts array.
products.sort();
console.log(products);

// reverse() → reverses array.
products.reverse();
console.log(products);

// every(callback) → true if all match.
let e = console.log(products.every((n) => n.rating === 4.5));
console.log(e);

// some(callback) → true if any match.
let some = console.log(products.some((n) => n.rating >= 4.5));
console.log(some);
