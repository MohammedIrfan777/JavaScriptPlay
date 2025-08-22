// function createFunction(a) {
  
//   return function(b){
    
//     return a+b;

//   }
// }

// const myFunction = createFunction(10)(20);
// console.log(myFunction);

// promise example

// const myPromise = new Promise((resolve, reject) => {
//   const success = true;
//   if (success) {
//     resolve("Promise resolved successfully!");
//   } else {
//     reject("Promise rejected!");
//   }
// });

// myPromise.then((message) => {
//   console.log(message);
// }).catch((error) => {
//   console.error(error);
// });

const arr = [1, 2, 3, 4, 5];

arr.map((num) => {
  console.log(num * 2);
});


const events = arr.filter(num=> num%2===0);
console.log(events);

const sum = arr.reduce((acc, num) => acc + num, 0);
console.log(sum);