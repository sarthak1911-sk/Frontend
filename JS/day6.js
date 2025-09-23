// synchronous
// console.log("script start");
// console.log("in the script");
// console.log("script end");

// asynchronous
// console.log("script start");
// setTimeout(() => {
//   console.log("in progress");
// }, 3000);
// console.log("script end");

// call the api for the data (https://dummyjson.com/todos/1)
//async: inside the function we can use await keyword
//await: it is used to wait for the promise to resolve
//fetch: it is used to call the api and it returns a promise
// async function getdata() {
//   // await keyword is used to wait for the promise to resolve
//   let rawdata = await fetch("https://dummyjson.com/todos/1");
//   // converting the raw data to json
//   let res = await rawdata.json();
//   console.log(res);
// }
// getdata();

// try catch block
// async function getdata() {
//   try {
//     let rawdata = await fetch("https://dummyjson.com/tod/1");
//     let res = await rawdata.json();
//     console.log(res);
//   } catch (error) {
//     console.error("Error fetching data:");
//   }
// }
// getdata();

// without async await
function getdata() {
  fetch("https://dummyjson.com/tod/1")
    .then((response) => response.json())
    .then((data) => console.log(data))
    .catch((error) => console.error("Error fetching data:", error));
}
getdata();
