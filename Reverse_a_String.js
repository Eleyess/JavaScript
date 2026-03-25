// ==============================
// String Manipulation Functions
// ==============================

// Reverse a String
function reverseString(str) {
  return str.split('').reverse().join('');
}

// Count Characters
function countCharacters(str) {
  return str.length;
}

// Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// ==============================
// Array Functions
// ==============================

// Find Maximum
function findMax(arr) {
  return Math.max(...arr);
}

// Find Minimum
function findMin(arr) {
  return Math.min(...arr);
}

// Sum of Array
function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}

// Filter Array
function filterArray(arr, conditionFunc) {
  return arr.filter(conditionFunc);
}

// ==============================
// Mathematical Functions
// ==============================

// Factorial
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

// Prime Number Check
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// Fibonacci Sequence
function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  let seq = [0, 1];
  while (seq.length < n) {
    seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
  }
  return seq;
}

// ==============================
// TEST CASES
// ==============================

console.log("===== STRING FUNCTIONS =====");
console.log("reverseString('hello'):", reverseString("hello"), " // expected: 'olleh'");
console.log("countCharacters('hello world'):", countCharacters("hello world"), " // expected: 11");
console.log("capitalizeWords('hello world'):", capitalizeWords("hello world"), " // expected: 'Hello World'");

console.log("\n===== ARRAY FUNCTIONS =====");
const arr = [3, 7, 2, 9, 4];
console.log("findMax([3,7,2,9,4]):", findMax(arr), " // expected: 9");
console.log("findMin([3,7,2,9,4]):", findMin(arr), " // expected: 2");
console.log("sumArray([3,7,2,9,4]):", sumArray(arr), " // expected: 25");
console.log("filterArray([1,2,3,4,5], n => n % 2 === 0):", filterArray([1,2,3,4,5], n => n % 2 === 0), " // expected: [2,4]");

console.log("\n===== MATHEMATICAL FUNCTIONS =====");
console.log("factorial(5):", factorial(5), " // expected: 120");
console.log("isPrime(7):", isPrime(7), " // expected: true");
console.log("isPrime(15):", isPrime(15), " // expected: false");
console.log("fibonacci(7):", fibonacci(7), " // expected: [0,1,1,2,3,5,8]");
console.log("fibonacci(1):", fibonacci(1), " // expected: [0]");