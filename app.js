// imports

// code

// 1. create a collection of numbers that cannot be changed
const numCollection = [2, 67, 5, 18, 33];

// 2. display the collection
// console.log(numCollection);

// use appropriate for loop
// for (num of numCollection) {
//   console.log(num);
// }

// using map array.map(func)
// let increments = numCollection.map((x) => {
//   console.log(x);
// });

// use map to double each element
// numCollection.map((x) => {
//   return x * 2;
// });

// assign the previous map statement to a data container called recollection and display
// const newCollection = numCollection.map((x) => {
//   return x * 2;
// });
// console.log(newCollection);

// append 'this is a test' to the element called root
// root.append("Hello");
root.append("My favourite movies!");

// 11. create a container called data collections with your favourite movie
let moviesData = ["Star Wars", "Megan 2.0", "War Zone"];

moviesData.map((movie) => {
  let p = document.createElement("p");
  p.textContent = movie;

  root.append(p);
});

// 12. use map: create a new data container through a function that asks if each element is > 5.
let numsBiggerThan5 = numCollection.map((x) => {
  return x > 5 ? true : false;
});
console.log(numsBiggerThan5);
