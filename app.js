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
root.innerHTML += "<h2 class=''>My favourite movies!</h2>";

// 11. create a container called data collections with your favourite movie
let moviesData = ["Star Wars", "Megan 2.0", "War Zone"];

moviesData.map((movie) => {
  let p = document.createElement("p");
  p.textContent = movie;

  root.append(p);
});

// 12. use map: create a new data container through a function that asks if each element is > 5.

root.innerHTML += "<h2>Bigger Than 5</h2>";
let numsBiggerThan5 = numCollection.map((x) => {
  return x > 5 ? true : false;
});

// 13
console.log(numsBiggerThan5);

// 15
let fdata = numCollection.filter((x) => {
  return x > 5 ? true : false;
});

for (item of fdata) {
  let p = document.createElement("p");
  p.textContent = item;

  root.append(p);
}
console.log(fdata);

// 16
root.innerHTML += "<h2>Who can vote?</h2>";
const trainees = [
  { Mpume: 18 },
  { Siya: 31 },
  { Sabelo: 25 },
  { Msizi: 16 },
  { Melo: 13 },
  { Sne: 42 },
];

let eligibleVoters = trainees.filter((trainee) => {
  return Object.values(trainee) > 18;
});

console.log(eligibleVoters);

for (person of eligibleVoters) {
  let p = document.createElement("p");
  p.textContent = Object.keys(person);

  root.append(p);
}
