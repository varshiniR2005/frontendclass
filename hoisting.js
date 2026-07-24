// Example 1: var is hoisted and initialized to undefined
console.log(a); 
var a = 10;

// Example 2: let is hoisted but not initialized (TDZ)
try {
  console.log(b); // ReferenceError
  let b = 20;
} catch (err) {
  consolepro.log("Error:", err.message);
}

// Example 3: const behaves same as let (TDZ)
try {
  console.log(c); // ReferenceError
  const c = 30;
} catch (err) {
  console.log("Error:", err.message);
}

// Example 4: Function declaration is fully hoisted
greet(); // Output: "Hello!"
function greet() {
  console.log("Hello!");
}

// Example 5: Function expression is not fully hoisted
try {
  sayHi(); // TypeError: sayHi is not a function
} catch (err) {
  console.log("Error:", err.message);
}
var sayHi = function() {
  console.log("Hi!");
};
