// how to access element
let a = document.getElementById("h1");
let btn = document.getElementById("btn");
// how to modify the element data
// a.innerHTML = "hello sk";

// how to add new element
// let b = document.createElement("h2");
// b.innerHTML = "new element is created";
// document.body.appendChild(b);

// how to remove element
// a.remove();

btn.addEventListener("click", () => {
  a.style.color = "red";
});
