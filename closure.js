// function outer() {
//     let name = "varshini"
//     function innerfunction() {
//         console.log(name);

//     }
//     return innerfunction
// }
// let result = outer()
// result()
function outer() {
  let count = 0;
  return function inner() {
    count++;
    return count;
  };
}

const counter = outer();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
