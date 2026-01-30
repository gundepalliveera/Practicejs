import type { TopicContent } from '@/types'

export const topicsData: TopicContent[] = [
    {
        topic: {
            id: 1,
            slug: 'js-intro-strict',
            title: 'JS Introduction & Strict Mode',
            description: 'History of JS, where it is used today, and the "use strict" directive',
            level: 1,
            difficulty: 'Easy',
            category: 'Basics',
            order_index: 1,
        },
        learn: {
            definition: 'JavaScript (JS) is a high-level, interpreted scripting language that conforms to the ECMAScript specification. It was created in 1995 by Brendan Eich. Strict Mode makes it easier to write "secure" JavaScript by transforming silent errors into throw errors.',
            syntax: `"use strict"; // Must be at the top

// Strict mode prevents accidental globals
function myFunc() {
  x = 3.14; // Throws error in strict mode
}`,
            keyPoints: [
                'Created in 10 days by Brendan Eich at Netscape',
                'JS is the "Programming Language of the Web"',
                'Used for Frontend (React, Vue), Backend (Node.js), and Mobile (React Native)',
                'Strict Mode eliminates some JavaScript silent errors',
                'Strict Mode fixes mistakes that make it difficult for JS engines to perform optimizations',
            ],
        },
        examples: [
            {
                title: 'Strict Mode in Action',
                code: `"use strict";
x = 10; // Uncaught ReferenceError: x is not defined`,
                explanation: 'In strict mode, you cannot use a variable without declaring it (var, let, or const).',
                difficulty: 'Easy',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'When was JavaScript created?',
                type: 'multiple-choice',
                options: ['1990', '1995', '2000', '2005'],
                correctAnswer: '1995',
                explanation: 'JavaScript was created in 1995 by Brendan Eich at Netscape.',
            },
        ],
        challenge: {
            title: 'Enable Strict Mode',
            description: 'Fix the code so it does not throw an error in strict mode.',
            starterCode: `"use strict";
val = "Hello World";
console.log(val);`,
            testCases: [
                {
                    input: 'val = "Hello World"',
                    expectedOutput: 'Hello World',
                },
            ],
            hints: ['Use the let or const keyword to declare the variable.'],
        },
        interviewQA: [
            {
                question: 'What is "use strict"?',
                answer: '"use strict" is a literal expression, introduced in ECMAScript 5. It instructs the browser to use the JavaScript code in "Strict Mode". It helps catch common coding bloopers and prevents certain actions from being taken.',
            },
        ],
    },
    {
        topic: {
            id: 2,
            slug: 'variables-scope-hoisting',
            title: 'Variables, Scope & Hoisting',
            description: 'Master var, let, const, and understand how scope and hoisting work',
            level: 1,
            difficulty: 'Easy',
            category: 'Basics',
            order_index: 2,
            prerequisite_topic_id: 1,
        },
        learn: {
            definition: 'Variables are containers for storing data. Scope determines variable accessibility. Hoisting is JavaScript\'s default behavior of moving declarations to the top of the current scope.',
            syntax: `// var (function scoped)
var x = 10;

// let (block scoped)
let y = 20;

// const (block scoped, immutable)
const z = 30;

// Hoisting
console.log(a); // undefined
var a = 5;`,
            keyPoints: [
                'var is function-scoped, let and const are block-scoped',
                'const variables must be initialized and cannot be reassigned',
                'Hoisting moves declarations to the top during the compile phase',
                'Global scope variables are accessible everywhere',
                'Block scope includes if-statements and loops',
            ],
        },
        examples: [
            {
                title: 'Var vs Let Scope',
                code: `if (true) {
  var x = 1;
  let y = 2;
}
console.log(x); // 1
console.log(y); // ReferenceError`,
                explanation: 'var is accessible outside the block, while let is confined to it.',
                difficulty: 'Easy',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'Which keyword allows variable redeclaration?',
                type: 'multiple-choice',
                options: ['let', 'const', 'var', 'none'],
                correctAnswer: 'var',
                explanation: 'var allowed variables to be redeclared, which often led to bugs.',
            },
        ],
        challenge: {
            title: 'Fix the Hoisting Bug',
            description: 'Why is "undefined" printed? Change the code to use the correct variable declaration to ensure the value is 10.',
            starterCode: `console.log(num);
var num = 10;`,
            testCases: [
                {
                    input: 'num',
                    expectedOutput: '10',
                },
            ],
            hints: ['Move the declaration above the console.log or use let.'],
        },
        interviewQA: [
            {
                question: 'What is Hoisting?',
                answer: 'Hoisting is a behavior in JavaScript where variable and function declarations are moved to the top of their containing scope during the compilation phase. Only the declarations are hoisted, not the initializations.',
            },
        ],
    },
    {
        topic: {
            id: 3,
            slug: 'data-types-coercion',
            title: 'Data Types & Coercion',
            description: 'Primitive vs Non-Primitive types and how type conversion works',
            level: 1,
            difficulty: 'Easy',
            category: 'Basics',
            order_index: 3,
            prerequisite_topic_id: 2,
        },
        learn: {
            definition: 'JavaScript has primitive types (string, number, etc.) and non-primitive types (objects). Coercion is the automatic conversion of values from one data type to another.',
            syntax: `// Primitives
let str = "Hello";
let num = 42;
let bool = true;
let n = null;
let u = undefined;

// Non-Primitive
let obj = { name: "JS" };
let arr = [1, 2, 3];

// Coercion
console.log("5" + 2); // "52" (String)
console.log("5" - 2); // 3 (Number)`,
            keyPoints: [
                'Primitives are immutable; objects are mutable',
                'Non-primitives are passed by reference',
                'Implicit coercion happens automatically (e.g., "5" == 5)',
                'Explicit conversion uses Number(), String(), etc.',
                'The "typeof" operator helps identify types',
            ],
        },
        examples: [
            {
                title: 'Explicit Conversion',
                code: `let strNum = "123";
let actualNum = Number(strNum);
console.log(typeof actualNum); // "number"`,
                explanation: 'Using Number() to explicitly convert a string to a number.',
                difficulty: 'Easy',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'What is the output of typeof null?',
                type: 'multiple-choice',
                options: ['null', 'undefined', 'object', 'boolean'],
                correctAnswer: 'object',
                explanation: 'This is a long-standing quirk in JavaScript where null is identified as an object.',
            },
        ],
        challenge: {
            title: 'Check for Primitives',
            description: 'Create a function that returns true if the value is a primitive type (excluding Symbols and BigInts for simplicity).',
            starterCode: `function isBasicPrimitive(val) {
  // Your code here
}`,
            testCases: [
                {
                    input: 'isBasicPrimitive("test")',
                    expectedOutput: 'true',
                },
            ],
            hints: ['Use typeof and check for objects/functions.'],
        },
        interviewQA: [
            {
                question: 'Difference between Primitive and Non-Primitive types?',
                answer: 'Primitives (like numbers, strings) are stored by value and are immutable. Non-primitives (objects, arrays) are stored by reference and are mutable.',
            },
        ],
    },
    {
        topic: {
            id: 4,
            slug: 'operators-conditionals',
            title: 'Operators & Conditionals',
            description: 'Arithmetic, Logical, and Comparison operators with control flow',
            level: 1,
            difficulty: 'Easy',
            category: 'Basics',
            order_index: 4,
            prerequisite_topic_id: 3,
        },
        learn: {
            definition: 'Operators perform operations on variables and values. Conditional statements allow executing different code blocks based on conditions.',
            syntax: `// Arithmetic
let sum = 5 + 10;

// Comparison
if (sum > 10) {
  console.log("Greater");
}

// Logical
if (sum > 10 && sum < 20) {
  console.log("Between 10 and 20");
}

// Switch
switch(day) {
  case "Mon": console.log("Monday"); break;
  default: console.log("Another day");
}`,
            keyPoints: [
                'Arithmetic: +, -, *, /, %, **',
                'Logical: && (AND), || (OR), ! (NOT)',
                'Comparison: == vs === (strict)',
                'Ternary operator: condition ? true : false',
                'switch-case is useful for multiple specific values',
            ],
        },
        examples: [
            {
                title: 'Ternary Operator',
                code: `let age = 18;
let status = age >= 18 ? "Adult" : "Minor";
console.log(status);`,
                explanation: 'A shorthand for simple if-else statements.',
                difficulty: 'Easy',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'What is the output of 10 % 3?',
                type: 'multiple-choice',
                options: ['3', '1', '0', '3.33'],
                correctAnswer: '1',
                explanation: 'The modulo operator returns the remainder of the division.',
            },
        ],
        challenge: {
            title: 'FizzBuzz Basic',
            description: 'Return "Fizz" if num is divisible by 3, "Buzz" if by 5, and "FizzBuzz" if both.',
            starterCode: `function fizzBuzz(num) {
  // Your code here
}`,
            testCases: [
                {
                    input: 'fizzBuzz(15)',
                    expectedOutput: 'FizzBuzz',
                },
            ],
            hints: ['Use the % operator and if-else logic.'],
        },
        interviewQA: [
            {
                question: 'Difference between == and ===?',
                answer: '== checks for value equality after performing type coercion. === checks for both value and type equality without coercion (strict equality).',
            },
        ],
    },
    {
        topic: {
            id: 5,
            slug: 'loops-iteration',
            title: 'Loops & Iteration',
            description: 'Explore for, while, do-while, and the modern for..of/for..in loops',
            level: 1,
            difficulty: 'Easy',
            category: 'Basics',
            order_index: 5,
            prerequisite_topic_id: 4,
        },
        learn: {
            definition: 'Loops are used to execute a block of code repeatedly as long as a condition is met. Modern JS provides efficient ways to iterate over arrays and objects.',
            syntax: `// classic for
for (let i = 0; i < 5; i++) { ... }

// while
while (condition) { ... }

// do-while (runs at least once)
do { ... } while (condition);

// for..of (for values in arrays)
for (let item of [1,2,3]) { ... }

// for..in (for keys in objects)
for (let key in {a:1}) { ... }`,
            keyPoints: [
                'for loops are best when number of iterations is known',
                'while loops are best when condition is based on complex logic',
                'for..of is used for iterable objects like Arrays',
                'for..in is used for iterating over object properties',
                'Avoid infinite loops by ensuring the condition eventually fails',
            ],
        },
        examples: [
            {
                title: 'Iterating over an Array',
                code: `const fruits = ["Apple", "Banana", "Cherry"];
for (const fruit of fruits) {
  console.log(fruit);
}`,
                explanation: 'for..of is the cleanest way to loop through array elements.',
                difficulty: 'Easy',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'Which loop is guaranteed to run at least once?',
                type: 'multiple-choice',
                options: ['for', 'while', 'do-while', 'for..of'],
                correctAnswer: 'do-while',
                explanation: 'The do-while loop executes the code block before checking the condition.',
            },
        ],
        challenge: {
            title: 'Sum of Even Numbers',
            description: 'Write a loop to calculate the sum of all even numbers from 1 to 10.',
            starterCode: `let sum = 0;
// Write your loop here`,
            testCases: [
                {
                    input: 'sum',
                    expectedOutput: '30',
                },
            ],
            hints: ['1 to 10 even numbers: 2, 4, 6, 8, 10.'],
        },
        interviewQA: [
            {
                question: 'Difference between for..in and for..of?',
                answer: 'for..in iterates over the enumerable keys of an object (indexes for arrays). for..of iterates over the values of an iterable object (like an array, string, or map).',
            },
        ],
    },
    {
        topic: {
            id: 6,
            slug: 'functions-essentials',
            title: 'Functions & Essentials',
            description: 'Declaration, Expression, Arrow Functions, and Default Parameters',
            level: 1,
            difficulty: 'Easy',
            category: 'Basics',
            order_index: 6,
            prerequisite_topic_id: 5,
        },
        learn: {
            definition: 'Functions are the building blocks of JavaScript. They allow you to group code into reusable units that can be called whenever needed.',
            syntax: `// Declaration
function add(a, b) { return a + b; }

// Expression
const sub = function(a, b) { return a - b; };

// Arrow
const mult = (a, b) => a * b;

// Default Parameters
const greet = (name = "User") => \`Hello \${name}\`;`,
            keyPoints: [
                'Function declarations are hoisted',
                'Arrow functions have a shorter syntax and no "this" binding',
                'Default parameters allow functions to have pre-set values',
                'Use "return" to send a value back to the caller',
                'Arguments are values passed into the function',
            ],
        },
        examples: [
            {
                title: 'Arrow Function with Default Param',
                code: `const calculateArea = (width, height = width) => width * height;
console.log(calculateArea(10)); // 100 (square)`,
                explanation: 'If height is not provided, it defaults to width.',
                difficulty: 'Easy',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'Can arrow functions be used as constructors?',
                type: 'multiple-choice',
                options: ['Yes', 'No', 'Only in strict mode', 'Only if named'],
                correctAnswer: 'No',
                explanation: 'Arrow functions do not have their own "this" and cannot be used with the "new" keyword.',
            },
        ],
        challenge: {
            title: 'Convert to Arrow',
            description: 'Convert this regular function to an arrow function.',
            starterCode: `function double(n) {
  return n * 2;
}`,
            testCases: [
                {
                    input: 'double(5)',
                    expectedOutput: '10',
                },
            ],
            hints: ['Use const name = (params) => { ... }'],
        },
        interviewQA: [
            {
                question: 'Difference between Function Declaration and Expression?',
                answer: 'Declarations are hoisted, meaning they can be called before they are defined. Expressions are assigned to variables and are not hoisted.',
            },
        ],
    },
    {
        topic: {
            id: 7,
            slug: 'array-essentials',
            title: 'Array Essentials',
            description: 'Learn to create, access, and modify arrays using basic methods and slice/splice',
            level: 2,
            difficulty: 'Easy',
            category: 'Arrays & Strings',
            order_index: 7,
            prerequisite_topic_id: 6,
        },
        learn: {
            definition: 'Arrays are ordered, index-based collections of data. You can store any data type in a JS array. Basic operations include creation, accessing elements by index, and modifying them. Core methods like push/pop handle the end of the array, while shift/unshift handle the start.',
            syntax: `// Creation
const arr = [1, 2, 3];
const arr2 = new Array(5); // [empty x 5]

// Access / Modify
console.log(arr[0]); // 1
arr[1] = 20;

// Basic Methods
arr.push(4); // Add to end
arr.pop();    // Remove from end
arr.unshift(0); // Add to start
arr.shift();   // Remove from start

// Slice vs Splice
const sliced = arr.slice(1, 2); // New array, doesn't change original
arr.splice(1, 1, 'new'); // Changes original: (start, deleteCount, items...)`,
            keyPoints: [
                'Arrays are zero-indexed objects',
                'push/pop are faster than shift/unshift (no re-indexing needed)',
                'slice() returns a shallow copy',
                'splice() is for adding/removing/replacing anywhere in the array',
                'length property dynamically updates',
            ],
        },
        examples: [
            {
                title: 'Slice vs Splice',
                code: `const fruits = ['Apple', 'Banana', 'Cherry', 'Date'];

// slice(start, end) -> returns new array
const berries = fruits.slice(1, 3); 
console.log(berries); // ['Banana', 'Cherry']

// splice(start, deleteCount, item1, item2) -> modifies original
fruits.splice(1, 2, 'Blueberry');
console.log(fruits); // ['Apple', 'Blueberry', 'Date']`,
                explanation: 'Notice how fruits still exists after slice, but is modified after splice.',
                difficulty: 'Medium',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'Which method modifies the original array?',
                type: 'multiple-choice',
                options: ['slice', 'splice', 'concat', 'filter'],
                correctAnswer: 'splice',
                explanation: 'splice is a destructive method that modifies the array it is called on.',
            },
        ],
        challenge: {
            title: 'The Queue Simulator',
            description: 'Implement a simple queue using an array. Create functions to enqueue (add to back) and dequeue (remove from front).',
            starterCode: `function simulateQueue() {
  const queue = [];
  
  function enqueue(item) {
    // code here
  }
  
  function dequeue() {
    // code here
  }
  
  return { enqueue, dequeue, queue };
}`,
            testCases: [
                {
                    input: 'q = simulateQueue(); q.enqueue(1); q.enqueue(2); q.dequeue(); q.queue[0]',
                    expectedOutput: '2',
                },
            ],
            hints: ['Use push for enqueue and shift for dequeue.'],
        },
        interviewQA: [
            {
                question: 'What is the difference between slice and splice?',
                answer: 'slice() returns a portion of the array as a new array without modifying the original. It takes (start, end) indices. splice() modifies the original array by adding or removing elements. It takes (start, deleteCount, items_to_add).',
            },
        ],
    },
    {
        topic: {
            id: 8,
            slug: 'array-iteration-logic',
            title: 'Array Iteration & Logic',
            description: 'Master functional programming patterns for processing array data',
            level: 2,
            difficulty: 'Medium',
            category: 'Arrays & Strings',
            order_index: 8,
            prerequisite_topic_id: 7,
        },
        learn: {
            definition: 'Iteration methods provide a powerful way to transform, filter, and summarize data without traditional loops. Methods like map, filter, and reduce are the backbone of modern JavaScript development.',
            syntax: `const nums = [1, 2, 3, 4];

// Transform
const doubled = nums.map(x => x * 2); // [2, 4, 6, 8]

// Filter
const evens = nums.filter(x => x % 2 === 0); // [2, 4]

// Summarize
const total = nums.reduce((acc, val) => acc + val, 0); // 10

// Logic Checks
const hasThree = nums.some(x => x === 3); // true
const allPositive = nums.every(x => x > 0); // true
const found = nums.find(x => x > 2); // 3`,
            keyPoints: [
                'map always returns an array of the same length',
                'filter returns a new array with zero or more items',
                'reduce can return any data type (number, object, etc.)',
                'forEach is for side effects (like logging), it returns undefined',
                'find returns the first match, some/every return boolean',
            ],
        },
        examples: [
            {
                title: 'The Power of Reduce',
                code: `const orders = [
 { id: 1, amount: 10 },
 { id: 2, amount: 20 },
 { id: 3, amount: 15 }
];

const totalRevenue = orders.reduce((sum, order) => sum + order.amount, 0);
console.log(totalRevenue); // 45`,
                explanation: 'Reduce collapses an array into a single value, making it extremely versatile for calculations.',
                difficulty: 'Hard',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'Which method would you use to get a new array where all items are squared?',
                type: 'multiple-choice',
                options: ['forEach', 'filter', 'map', 'reduce'],
                correctAnswer: 'map',
                explanation: 'map() is specifically designed for transforming elements into a new array.',
            },
        ],
        challenge: {
            title: 'Data Cleaner',
            description: 'Given an array of users, filter only the active users and return an array of their names.',
            starterCode: `const users = [
 { name: 'Alice', active: true },
 { name: 'Bob', active: false },
 { name: 'Charlie', active: true }
];

function getActiveNames(users) {
  // your code here
}`,
            testCases: [
                {
                    input: 'getActiveNames(users)',
                    expectedOutput: "['Alice', 'Charlie']",
                },
            ],
            hints: ['Chain .filter() and .map() together.'],
        },
        interviewQA: [
            {
                question: 'What is the difference between map and forEach?',
                answer: 'map() returns a new array with the results of calling the function on every element. forEach() does not return anything (it returns undefined) and is used for side effects.',
            },
        ],
    },
    {
        topic: {
            id: 9,
            slug: 'sorting-string-mastery',
            title: 'Sorting & String Mastery',
            description: 'Learn to sort arrays and handle strings with advanced methods',
            level: 2,
            difficulty: 'Medium',
            category: 'Arrays & Strings',
            order_index: 9,
            prerequisite_topic_id: 8,
        },
        learn: {
            definition: 'Sorting allows ordering data correctly, while string methods let you clean, search, and split text into arrays. Understanding the connection between strings and arrays (via split/join) is crucial.',
            syntax: `// Sorting
[10, 5, 20].sort(); // [10, 20, 5] (Oops! Sorted as strings)
[10, 5, 20].sort((a, b) => a - b); // [5, 10, 20] (Numeric sort)

// String Methods
const str = "  Hello World  ";
str.trim(); // "Hello World"
str.split(" "); // ["Hello", "World"]
str.includes("Hello"); // true
str.toLowerCase(); // "hello world"`,
            keyPoints: [
                'sort() modifies the original array',
                'Default sort() is lexicographical (string-based)',
                'Strings are indexed like arrays but are immutable',
                'split() turns string to array; join() turns array to string',
                'reverse() also modifies the original array',
            ],
        },
        examples: [
            {
                title: 'Custom Object Sorting',
                code: `const products = [
 { name: 'Laptop', price: 1000 },
 { name: 'Mouse', price: 50 },
 { name: 'Keyboard', price: 150 }
];

products.sort((a, b) => a.price - b.price);
console.log(products[0].name); // 'Mouse'`,
                explanation: 'We use a comparison function (a, b) => a.price - b.price to sort by a numeric property.',
                difficulty: 'Hard',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'What is the output of \'Hello\'.split(\'\').reverse().join(\'\')?',
                type: 'multiple-choice',
                options: ['Hello', 'olleH', "['H','e','l','l','o']", 'Error'],
                correctAnswer: 'olleH',
                explanation: 'This is the standard pattern for reversing a string in JavaScript.',
            },
        ],
        challenge: {
            title: 'The Price Sorter',
            description: 'Take an array of numeric strings, convert them to numbers, and sort them in descending order.',
            starterCode: `function sortPrices(prices) {
  // your code here
}`,
            testCases: [
                {
                    input: "sortPrices(['10', '5', '100'])",
                    expectedOutput: '[100, 10, 5]',
                },
            ],
            hints: ['Use .map(Number) followed by .sort((a, b) => b - a)'],
        },
        interviewQA: [
            {
                question: 'How do you correctly sort numbers in JavaScript?',
                answer: 'You must provide a compare function to `.sort()`, like `(a, b) => a - b`. Without it, JavaScript converts numbers to strings and sorts them alphabetically (so \'100\' comes before \'25\').',
            },
        ],
    },
    {
        topic: {
            id: 10,
            slug: 'destructuring-interview-problems',
            title: 'Destructuring & Interview Problems',
            description: 'Master clean syntax and solve common string/array questions',
            level: 2,
            difficulty: 'Hard',
            category: 'Arrays & Strings',
            order_index: 10,
            prerequisite_topic_id: 9,
        },
        learn: {
            definition: 'Destructuring is a shorthand for extracting values from arrays and objects. Interview problems often focus on palindromes, counting occurrences, and reversing strings using efficient logic.',
            syntax: `// Array Destructuring
const [first, second] = [10, 20];

// Object Destructuring
const user = { name: 'John', age: 30 };
const { name, age } = user;

// Palindrome Check pattern
function isPalindrome(s) {
  const clean = s.replace(/[^a-z0-9]/gi, '').toLowerCase();
  return clean === clean.split('').reverse().join('');
}`,
            keyPoints: [
                'Destructuring makes code much cleaner and more readable',
                'You can set default values while destructuring',
                'Character counting usually uses an object as a \'map\'',
                'Two-pointer approach is more efficient for palindromes than reverse()',
                'Spread and rest (...) are often used alongside destructuring',
            ],
        },
        examples: [
            {
                title: 'Frequency Counter',
                code: `function countChars(str) {
  const count = {};
  for (let char of str) {
    count[char] = (count[char] || 0) + 1;
  }
  return count;
}

console.log(countChars('apple')); // { a: 1, p: 2, l: 1, e: 1 }`,
                explanation: 'This pattern is vital for many algorithmic interview questions.',
                difficulty: 'Hard',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'How do you rename a variable during object destructuring?',
                type: 'multiple-choice',
                options: ['{ name as userName }', '{ name: userName }', '{ name -> userName }', '{ name = userName }'],
                correctAnswer: '{ name: userName }',
                explanation: 'The colon syntax `{ original: newName }` is used for aliasing in destructuring.',
            },
        ],
        challenge: {
            title: 'Advanced Palindrome',
            description: 'Write a function that returns true only if a string is a palindrome, ignoring case and special characters.',
            starterCode: `function advancedPalindrome(str) {
  // your code here
}`,
            testCases: [
                {
                    input: "advancedPalindrome('Race Car')",
                    expectedOutput: 'true',
                },
            ],
            hints: ['Use regex to clean the string, then compare.'],
        },
        interviewQA: [
            {
                question: 'What are some ways to reverse a string?',
                answer: '1. `split(\'\').reverse().join(\'\')` (common)\n2. `for...of` loop building a new string backwards.\n3. Recursion (classic interview exercise).\n4. Two-pointer swap after converting to an array.',
            },
        ],
    },
    {
        topic: {
            id: 11,
            slug: 'object-essentials',
            title: 'Object Essentials & Methods',
            description: 'Master object literals, property shorthand, and core Object methods',
            level: 3,
            difficulty: 'Medium',
            category: 'Objects & OOP',
            order_index: 11,
            prerequisite_topic_id: 10,
        },
        learn: {
            definition: 'Objects are the building blocks of JavaScript. Beyond simple literals, mastering Object methods like keys, values, and entries is essential for data manipulation.',
            syntax: `// Shorthand & Computed Props
const name = "Veera";
const user = { 
  name, 
  [Date.now()]: "timestamp" 
};

// Core Methods
Object.keys(user);   // ["name", "1700..."]
Object.values(user); // ["Veera", "timestamp"]
Object.entries(user);// [["name", "Veera"], [...]]
Object.freeze(user); // Prevents any changes`,
            keyPoints: [
                'Property shorthand reduces boilerplate',
                'Computed properties allow dynamic key names',
                'Object.keys/values/entries are used for iteration',
                'Object.freeze vs Object.seal for immutability',
                'Assign vs Spread for merging objects',
            ],
        },
        examples: [
            {
                title: 'Iterating with entries',
                code: `const scores = { math: 90, english: 85 };
Object.entries(scores).forEach(([subject, score]) => {
  console.log(\`\${subject}: \${score}\`);
});`,
                explanation: 'entries() combined with destructuring is the cleanest way to loop over objects.',
                difficulty: 'Medium',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'Which method prevents adding NEW properties but allows editing existing ones?',
                type: 'multiple-choice',
                options: ['freeze()', 'seal()', 'preventExtensions()', 'lock()'],
                correctAnswer: 'seal()',
                explanation: 'seal() prevents adding/deleting properties but allows modifying existing ones. freeze() prevents all changes.',
            },
        ],
        challenge: {
            title: 'The Object Counter',
            description: 'Write a function sumValues(obj) that returns the sum of all numeric values in an object.',
            starterCode: `function sumValues(obj) {
  // Your code here
}`,
            testCases: [
                {
                    input: 'sumValues({a: 1, b: 2, c: 3})',
                    expectedOutput: '6',
                },
            ],
            hints: ['Use Object.values() and reduce().'],
        },
        interviewQA: [
            {
                question: 'Difference between Object.freeze() and const?',
                answer: 'const prevents reassignment of the variable, but the object itself can still be modified. Object.freeze() makes the object itself immutable.',
            },
        ],
    },
    {
        topic: {
            id: 12,
            slug: 'this-keyword-mastery',
            title: '"this" Keyword Mastery',
            description: 'Master the context of execution: call, apply, and bind',
            level: 3,
            difficulty: 'Hard',
            category: 'Objects & OOP',
            order_index: 12,
            prerequisite_topic_id: 11,
        },
        learn: {
            definition: 'The value of "this" is determined by how a function is called. Understanding its 4 binding rules (Default, Implicit, Explicit, New) is critical for interview success.',
            syntax: `// Implicit Binding
const user = {
  name: "Veera",
  greet() { console.log(this.name); }
};

// Explicit Binding
function logContext() { console.log(this.name); }
logContext.call({ name: "Admin" });
logContext.apply({ name: "User" });
const bound = logContext.bind({ name: "Fixed" });`,
            keyPoints: [
                'In regular functions, "this" depends on the caller',
                'In arrow functions, "this" is lexically inherited',
                'call() and apply() execute immediately',
                'bind() returns a new function with a fixed context',
                'Default binding (non-strict) is the window object',
            ],
        },
        examples: [
            {
                title: 'Borrowing Methods',
                code: `const person1 = { name: 'Alice' };
const person2 = {
  name: 'Bob',
  greet: function(msg) { console.log(\`\${msg}, I am \${this.name}\`); }
};

person2.greet.call(person1, 'Hello'); // "Hello, I am Alice"`,
                explanation: 'call() allows an object to use a method belonging to another object.',
                difficulty: 'Hard',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'What is "this" inside an arrow function?',
                type: 'multiple-choice',
                options: ['The caller', 'The global object', 'Lexically inherited from outer scope', 'undefined'],
                correctAnswer: 'Lexically inherited from outer scope',
                explanation: 'Arrow functions do not have their own "this"; they capture it from the parent context.',
            },
        ],
        challenge: {
            title: 'The Custom Logger',
            description: 'Create an object with a property "prefix". Add a method log(msg) that prints prefix + msg. Then, extract that method and use call() to print with a different prefix.',
            starterCode: `const logger = {
  prefix: 'LOG: ',
  log(msg) { /* your code */ }
};`,
            testCases: [
                {
                    input: 'typeof logger.log',
                    expectedOutput: 'function',
                },
            ],
            hints: ['Use this.prefix inside log()'],
        },
        interviewQA: [
            {
                question: 'What happens to "this" when a method is passed as a callback?',
                answer: 'It loses its implicit binding and usually defaults to the global object or undefined. This is why we often need to .bind(this) when passing methods to Event Listeners or timers.',
            },
        ],
    },
    {
        topic: {
            id: 13,
            slug: 'prototypes-constructors',
            title: 'Prototypes & Constructors',
            description: 'Understand the mechanism behind JavaScript inheritance',
            level: 3,
            difficulty: 'Hard',
            category: 'Objects & OOP',
            order_index: 13,
            prerequisite_topic_id: 12,
        },
        learn: {
            definition: 'JavaScript is a prototype-based language. Every object has a hidden [[Prototype]] property that links to another object, forming a prototype chain.',
            syntax: `// Constructor Function
function Animal(name) {
  this.name = name;
}

// Adding method to prototype
Animal.prototype.speak = function() {
  console.log(\`\${this.name} makes a sound\`);
};

const dog = new Animal("Rex");
dog.speak();`,
            keyPoints: [
                'Methods defined on the prototype are shared, saving memory',
                '__proto__ is the link; .prototype is the blueprint',
                'New keyword creates a new object and links its prototype',
                'Prototype chain: Object -> prototype -> null',
                'Object.create() is a modern way to set prototypes',
            ],
        },
        examples: [
            {
                title: 'Checking the Chain',
                code: `const arr = [];
console.log(arr.__proto__ === Array.prototype); // true
console.log(Array.prototype.__proto__ === Object.prototype); // true`,
                explanation: 'All arrays inherit from Array.prototype, which in turn inherits from Object.prototype.',
                difficulty: 'Hard',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'Where should you define methods for an object type for best performance?',
                type: 'multiple-choice',
                options: ['Inside the constructor', 'On the prototype', 'As a global variable', 'In every instance'],
                correctAnswer: 'On the prototype',
                explanation: 'Defining on the prototype ensures the method exists in memory only once, regardless of how many instances are created.',
            },
        ],
        challenge: {
            title: 'The Shape Inheritor',
            description: 'Create a Shape constructor with a type property. Add a getType() method to its prototype. Then create a Square that inherits from Shape.',
            starterCode: `function Shape(type) { this.type = type; }
// add method here`,
            testCases: [
                {
                    input: 'new Shape("Circle").getType()',
                    expectedOutput: 'Circle',
                },
            ],
            hints: ['Use Shape.prototype.getType = function() { ... }'],
        },
        interviewQA: [
            {
                question: 'What is a prototype chain?',
                answer: 'It is a series of links between objects. When you access a property, JS first looks at the object itself. If not found, it looks at the prototype, then the prototypes prototype, until it reaches null.',
            },
        ],
    },
    {
        topic: {
            id: 14,
            slug: 'classes-oop',
            title: 'Classes & OOP Principles',
            description: 'Master the "sugar" syntax and core principles like Encapsulation and Inheritance',
            level: 3,
            difficulty: 'Medium',
            category: 'Objects & OOP',
            order_index: 14,
            prerequisite_topic_id: 13,
        },
        learn: {
            definition: 'ES6 Classes provide a cleaner, "class-like" syntax for prototypes. Master inheritance with "extends" and "super", and private fields with "#".',
            syntax: `class Person {
  #secret = "42"; // Private field
  constructor(name) { this.name = name; }
  
  greet() { return \`Hi, \${this.name}\`; }
}

class Dev extends Person {
  constructor(name, lang) {
    super(name); // Must call parent constructor
    this.lang = lang;
  }
}`,
            keyPoints: [
                'Classes are just syntactic sugar over prototypes',
                'super() is required in child constructors',
                'static methods belong to the class, not instances',
                '#field syntax creates truly private properties',
                'Getters and setters allow computed properties',
            ],
        },
        examples: [
            {
                title: 'Inheritance in Action',
                code: `class Rectangle {
  constructor(h, w) { this.h = h; this.w = w; }
  get area() { return this.h * this.w; }
}

class Square extends Rectangle {
  constructor(side) { super(side, side); }
}
console.log(new Square(5).area); // 25`,
                explanation: 'A Square is just a specialized Rectangle where height equals width.',
                difficulty: 'Medium',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'Which keyword is used to call a parent constructor?',
                type: 'multiple-choice',
                options: ['parent()', 'super()', 'this.parent()', 'base()'],
                correctAnswer: 'super()',
                explanation: 'super() refers to the superclass (parent) constructor.',
            },
        ],
        challenge: {
            title: 'The Bank Account',
            description: 'Create a class Account with a private #balance. Add methods deposit(amt) and getBalance() to interact with it.',
            starterCode: `class Account {
  // your code
}`,
            testCases: [
                {
                    input: 'const a = new Account(); a.deposit(100); a.getBalance()',
                    expectedOutput: '100',
                },
            ],
            hints: ['Use #balance = 0; inside the class.'],
        },
        interviewQA: [
            {
                question: 'What are the 4 main principles of OOP?',
                answer: 'Encapsulation (hiding data), Abstraction (hiding complexity), Inheritance (reusing code), and Polymorphism (methods having same name but different behaviors).',
            },
        ],
    },
    {
        topic: {
            id: 15,
            slug: 'scope-closures',
            title: 'Scope & Closures',
            description: 'The foundation of advanced JS: Lexical Scope and persistent state',
            level: 4,
            difficulty: 'Hard',
            category: 'Advanced Functions',
            order_index: 15,
            prerequisite_topic_id: 14,
        },
        learn: {
            definition: 'A closure is a function bundled together with its lexical environment. It allows a function to remember and access variables from its outer scope even after the outer function has finished executing.',
            syntax: `function outer() {
  let count = 0;
  return function inner() {
    count++;
    return count;
  };
}

const counter = outer();
counter(); // 1
counter(); // 2`,
            keyPoints: [
                'Lexical Scope: where a function is defined determines what it can see',
                'Closures enable "private" variables',
                'Each call to outer() creates a new closure instance',
                'Closures are used in Currying and Memoization',
                'Excessive closures can lead to memory overhead',
            ],
        },
        examples: [
            {
                title: 'Practical Closure: Data Hiding',
                code: `function createSecret(val) {
  return {
    get: () => val,
    set: (newVal) => val = newVal
  };
}
const s = createSecret(10);
console.log(s.get()); // 10`,
                explanation: 'The variable "val" is only accessible through the returned object methods.',
                difficulty: 'Hard',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'What determines the scope of a function?',
                type: 'multiple-choice',
                options: [
                    'Where it is called',
                    'Where it is defined',
                    'The value of "this"',
                    'The strict mode'
                ],
                correctAnswer: 'Where it is defined',
                explanation: 'JavaScript uses Lexical Scoping (static scoping).',
            },
        ],
        challenge: {
            title: 'The Multiplier Factory',
            description: 'Write a function createMultiplier(n) that returns a function that multiplies any input by n.',
            starterCode: `function createMultiplier(n) {
  // your code
}`,
            testCases: [
                {
                    input: 'createMultiplier(5)(2)',
                    expectedOutput: '10',
                },
            ],
            hints: ['Return a function that takes one argument and multiplies it by n.'],
        },
        interviewQA: [
            {
                question: 'What is a closure and why is it useful?',
                answer: 'A closure is when a function "remembers" its outer scope variables. It is useful for data privacy (emulating private methods), partial application of functions, and maintaining state in asynchronous callbacks.',
            },
        ],
    },
    {
        topic: {
            id: 16,
            slug: 'functional-patterns',
            title: 'Functional Patterns (HOF, Currying)',
            description: 'Level up with Higher-Order Functions, Currying, and Composition',
            level: 4,
            difficulty: 'Hard',
            category: 'Advanced Functions',
            order_index: 16,
            prerequisite_topic_id: 15,
        },
        learn: {
            definition: 'Higher-Order Functions (HOF) take or return other functions. Currying is the process of converting a function that takes multiple arguments into a sequence of functions that each take a single argument.',
            syntax: `// HOF
const runTwice = (f, x) => f(f(x));

// Currying
const add = (a) => (b) => a + b;
const addFive = add(5);
addFive(3); // 8

// Partial Application
const multiply = (a, b) => a * b;
const double = multiply.bind(null, 2);`,
            keyPoints: [
                'HOFs are the backbone of Array methods like map/filter',
                'Currying enables better code reusability',
                'Function Composition: composing small functions to build larger ones',
                'Point-free style: writing code without explicit arguments',
                'Pure functions: no side effects, same output for same input',
            ],
        },
        examples: [
            {
                title: 'Composing a Logger',
                code: `const log = level => msg => console.log(\`[\${level}] \${msg}\`);
const error = log('ERROR');
const warn = log('WARN');

error('Database failure'); // "[ERROR] Database failure"`,
                explanation: 'Using currying locally to create specialized loggers.',
                difficulty: 'Medium',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'What is an example of a Higher-Order Function?',
                type: 'multiple-choice',
                options: ['console.log', 'Math.max', 'Array.prototype.map', 'JSON.stringify'],
                correctAnswer: 'Array.prototype.map',
                explanation: 'map() takes a function as an argument, making it a HOF.',
            },
        ],
        challenge: {
            title: 'The Add-N Challenge',
            description: 'Implement a curried add function that can be called as add(1)(2)(3).',
            starterCode: `function curriedAdd(a) {
  // your code
}`,
            testCases: [
                {
                    input: 'curriedAdd(1)(2)(3)',
                    expectedOutput: '6',
                },
            ],
            hints: ['Return a series of nested functions.'],
        },
        interviewQA: [
            {
                question: 'What are the benefits of function composition?',
                answer: 'Composition allows for building complex logic by piping together simple, testable, and reusable functions. It makes code more declarative and easier to maintain.',
            },
        ],
    },
    {
        topic: {
            id: 17,
            slug: 'performance-patterns',
            title: 'Performance Patterns (Debounce, Throttle)',
            description: 'Optimize high-frequency event execution for smooth UIs',
            level: 4,
            difficulty: 'Hard',
            category: 'Advanced Functions',
            order_index: 17,
            prerequisite_topic_id: 16,
        },
        learn: {
            definition: 'Optimizing high-frequency events (like scroll or resize) is critical for performance. Debouncing delays execution until a "quiet" period, while Throttling limits execution to once per time interval.',
            syntax: `// Debounce
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// Throttle
function throttle(fn, limit) {
  let waiting = false;
  return (...args) => {
    if (!waiting) {
      fn.apply(this, args);
      waiting = true;
      setTimeout(() => waiting = false, limit);
    }
  };
}`,
            keyPoints: [
                'Debounce is best for search inputs and end-of-action triggers',
                'Throttle is best for scroll, resize, and mouse movements',
                'Both patterns heavily rely on Closures to maintain timers',
                'Use lead vs trail options for advanced control',
                'Reduces CPU load and prevents UI "jank"',
            ],
        },
        examples: [
            {
                title: 'Throttling Resize',
                code: `const resizeLogger = throttle(() => {
  console.log('Window resized to', window.innerWidth);
}, 500);
window.addEventListener('resize', resizeLogger);`,
                explanation: 'The log will only trigger at most once every 500ms, regardless of resize speed.',
                difficulty: 'Hard',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'Which pattern is best for a search-as-you-type input?',
                type: 'multiple-choice',
                options: ['Debounce', 'Throttle', 'Memoization', 'Recursion'],
                correctAnswer: 'Debounce',
                explanation: 'Debounce waits for the user to stop typing before firing the search request.',
            },
        ],
        challenge: {
            title: 'The Click Limiter',
            description: 'Create a throttled function that only logs "Clicked!" at most once every 1 second.',
            starterCode: `function logClick() { console.log("Clicked!"); }
const limitedClick = throttle(logClick, 1000);`,
            testCases: [
                {
                    input: 'typeof limitedClick',
                    expectedOutput: 'function',
                },
            ],
            hints: ['Use the throttle implementation shown above.'],
        },
        interviewQA: [
            {
                question: 'Explain the difference between Debounce and Throttle with an example.',
                answer: 'Debounce is like an elevator: it waits for the last person to enter before moving. Use it for search bars. Throttle is like an automatic door: it opens, then ignores requests for a few seconds before resetting. Use it for scrolling.',
            },
        ],
    },
    {
        topic: {
            id: 18,
            slug: 'dom-essentials',
            title: 'DOM Essentials',
            description: 'Master selectors, manipulation, and the DOM tree structure',
            level: 5,
            difficulty: 'Medium',
            category: 'DOM & Browser',
            order_index: 18,
            prerequisite_topic_id: 17,
        },
        learn: {
            definition: 'The Document Object Model (DOM) is a programming interface for web documents. It represents the page as a series of nodes and objects that we can manipulate with JavaScript.',
            syntax: `// Selectors
const el = document.getElementById("id");
const list = document.querySelectorAll(".item");

// Modification
el.textContent = "Hello World";
el.style.color = "blue";
el.classList.add("active");

// Creating Elements
const newDiv = document.createElement("div");
el.appendChild(newDiv);`,
            keyPoints: [
                'NodeList vs HTMLCollection: which is live?',
                'textContent vs innerHTML: security implications',
                'Attribute manipulation: get/setAttribute',
                'Traversal: parentNode, children, nextSibling',
                'Fragements: using DocumentFragment for performance',
            ],
        },
        examples: [
            {
                title: 'High Performance Updates',
                code: `const fragment = document.createDocumentFragment();
[1, 2, 3].forEach(num => {
  const li = document.createElement('li');
  li.textContent = \`Item \${num}\`;
  fragment.appendChild(li);
});
document.getElementById('list').appendChild(fragment);`,
                explanation: 'Using fragments avoids multiple reflows, which is better for performance.',
                difficulty: 'Medium',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'Which property should you use to update text safely to prevent XSS?',
                type: 'multiple-choice',
                options: ['innerHTML', 'textContent', 'id', 'className'],
                correctAnswer: 'textContent',
                explanation: 'textContent does not parse HTML, making it safe from script injection.',
            },
        ],
        challenge: {
            title: 'The Element Factory',
            description: 'Write a function createList(items) that takes an array of strings and returns a <ul> element containing <li> tags for each string.',
            starterCode: `function createList(items) {
  // your code
}`,
            testCases: [
                {
                    input: 'createList(["a"]).tagName',
                    expectedOutput: 'UL',
                },
            ],
            hints: ['Use document.createElement("ul") and a loop.'],
        },
        interviewQA: [
            {
                question: 'What is the DOM?',
                answer: 'The DOM is a tree-like representation of the HTML document. It allows JavaScript to access and change the content, structure, and style of a webpage dynamically.',
            },
        ],
    },
    {
        topic: {
            id: 19,
            slug: 'event-mastery',
            title: 'Event Mastery (Bubbling, Delegation)',
            description: 'Master event flow, delegation, and custom events',
            level: 5,
            difficulty: 'Medium',
            category: 'DOM & Browser',
            order_index: 19,
            prerequisite_topic_id: 18,
        },
        learn: {
            definition: 'Events are the heart of interactive web apps. Understanding Bubbling (bottom-up) vs Capturing (top-down) is crucial for managing complex UI interactions.',
            syntax: `// Standard Listener
btn.addEventListener("click", (e) => {
  e.stopPropagation(); // Stop bubbling
  e.preventDefault();  // Stop default action
});

// Event Delegation (Best Practice)
document.addEventListener("click", (e) => {
  if (e.target.matches(".btn-delete")) {
    // Handle delete
  }
});`,
            keyPoints: [
                'Event Bubbling: the event travels up from the target',
                'Event Capturing: the event travels down from the root',
                'Event Delegation: one listener for many children',
                'Target vs CurrentTarget: which one are you on?',
                'Once/Passive options in addEventListener',
            ],
        },
        examples: [
            {
                title: 'Delegation for Dynamic Items',
                code: `const list = document.querySelector('#todo-list');
list.addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    e.target.classList.toggle('done');
  }
});`,
                explanation: 'Even if we add more <li> items later, this single listener will handle them all.',
                difficulty: 'Medium',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'What method stops an event from traveling further up the DOM tree?',
                type: 'multiple-choice',
                options: ['preventDefault()', 'stopPropagation()', 'stopImmediatePropagation()', 'removeEventListener()'],
                correctAnswer: 'stopPropagation()',
                explanation: 'stopPropagation() prevents the event from reaching parent elements.',
            },
        ],
        challenge: {
            title: 'The Click Tracker',
            description: 'Implement a listener on a "parent" div that alerts the "id" of any "child" button clicked inside it using delegation.',
            starterCode: `const parent = document.querySelector("#parent");
parent.addEventListener("click", (e) => {
  // your code
});`,
            testCases: [
                {
                    input: 'typeof parent',
                    expectedOutput: 'object',
                },
            ],
            hints: ['Check if e.target.tagName === "BUTTON"'],
        },
        interviewQA: [
            {
                question: 'Why is event delegation better than adding individual listeners?',
                answer: 'It reduces memory usage (fewer listeners) and automatically handles dynamic elements added after the listener was attached.',
            },
        ],
    },
    {
        topic: {
            id: 20,
            slug: 'storage-json',
            title: 'Storage & JSON',
            description: 'Master data persistence and JSON serialization',
            level: 5,
            difficulty: 'Easy',
            category: 'DOM & Browser',
            order_index: 20,
            prerequisite_topic_id: 19,
        },
        learn: {
            definition: 'Modern apps need to store data locally. Browser storage and JSON (JavaScript Object Notation) allow for easy storage and retrieval of complex data structures.',
            syntax: `// JSON
const str = JSON.stringify({ name: "Veera" });
const obj = JSON.parse(str);

// Storage
localStorage.setItem("theme", "dark");
const theme = localStorage.getItem("theme");
localStorage.removeItem("theme");

// Session Storage (tab only)
sessionStorage.setItem("key", "val");`,
            keyPoints: [
                'JSON requires double quotes for keys/strings',
                'JSON cannot store functions or undefined',
                'LocalStorage is permanent; SessionStorage is per-tab',
                'Storage limit is usually ~5-10MB',
                'Synchronous nature: Storage can block the main thread if too large',
            ],
        },
        examples: [
            {
                title: 'Persisting State',
                code: `const saveProgress = (score) => {
  const data = JSON.stringify({ score, lastSeen: Date.now() });
  localStorage.setItem('game_save', data);
};

const loadProgress = () => {
  const data = localStorage.getItem('game_save');
  return data ? JSON.parse(data) : { score: 0 };
};`,
                explanation: 'Using JSON to store objects in LocalStorage where only strings are allowed.',
                difficulty: 'Easy',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'Which storage is cleared when the browser tab is closed?',
                type: 'multiple-choice',
                options: ['LocalStorage', 'SessionStorage', 'IndexedDB', 'Cookie'],
                correctAnswer: 'SessionStorage',
                explanation: 'SessionStorage is tied to the page session/tab.',
            },
        ],
        challenge: {
            title: 'JSON Validator',
            description: 'Write a function isValidJSON(str) that returns true if a string is a valid JSON, false otherwise.',
            starterCode: `function isValidJSON(str) {
  // your code
}`,
            testCases: [
                {
                    input: 'isValidJSON(\'{"a": 1}\')',
                    expectedOutput: 'true',
                },
            ],
            hints: ['Use try/catch with JSON.parse().'],
        },
        interviewQA: [
            {
                question: 'What is the difference between LocalStorage and Cookies?',
                answer: 'LocalStorage is for large amounts of client-side data (~5MB) and is never sent to the server. Cookies are small (~4KB), sent with every HTTP request, and can have expiration dates.',
            },
        ],
    },
    {
        topic: {
            id: 21,
            slug: 'async-fundamentals',
            title: 'Async Fundamentals (Event Loop)',
            description: 'Master the engine room: Call Stack, Task Queue, and Microtasks',
            level: 6,
            difficulty: 'Hard',
            category: 'Async JS',
            order_index: 21,
            prerequisite_topic_id: 20,
        },
        learn: {
            definition: 'JavaScript is single-threaded, meaning it can only do one thing at a time. The Event Loop is the mechanism that allows it to handle asynchronous operations without blocking the main thread.',
            syntax: `console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");

// Output: 1, 4, 3, 2`,
            keyPoints: [
                'Call Stack: where sync code executes',
                'Task Queue (Macro-tasks): setTimeout, setInterval',
                'Microtask Queue: Promises, mutation observers',
                'Precedence: Sync -> Microtasks -> Macrotasks',
                'Blocking the Event Loop: why heavy calculations freeze the UI',
            ],
        },
        examples: [
            {
                title: 'Visualizing Priority',
                code: `function priorityTest() {
  console.log("Script start");
  setTimeout(() => console.log("Timeout"), 0);
  Promise.resolve().then(() => console.log("Promise 1"))
                 .then(() => console.log("Promise 2"));
  console.log("Script end");
}`,
                explanation: 'Even with 0ms delay, the setTimeout is put in the macro-task queue, which runs AFTER the micro-task queue.',
                difficulty: 'Hard',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'Which of these is a Macrotask?',
                type: 'multiple-choice',
                options: ['Promise.then()', 'setTimeout()', 'async function', 'queueMicrotask()'],
                correctAnswer: 'setTimeout()',
                explanation: 'Timers are macrotasks. Promises are microtasks.',
            },
        ],
        challenge: {
            title: 'The Execution Guesser',
            description: 'What will be the order of logs: A, B, C? (A: Sync, B: Promise, C: Timeout)',
            starterCode: `// no code needed, answer in Q/A style`,
            testCases: [
                {
                    input: '"A,B,C"',
                    expectedOutput: '"A,B,C"',
                },
            ],
            hints: ['Sync -> Micro -> Macro'],
        },
        interviewQA: [
            {
                question: 'Explain the Event Loop in simple terms.',
                answer: 'The event loop is a constant loop that checks if the call stack is empty. If it is, it picks up tasks from the queue (Microtasks first, then Macrotasks) and moves them to the stack to be executed.',
            },
        ],
    },
    {
        topic: {
            id: 22,
            slug: 'mastering-promises',
            title: 'Mastering Promises',
            description: 'Dive deep into states, chaining, and error handling',
            level: 6,
            difficulty: 'Hard',
            category: 'Async JS',
            order_index: 22,
            prerequisite_topic_id: 21,
        },
        learn: {
            definition: 'A Promise is an object representing the eventual completion (or failure) of an asynchronous operation and its resulting value. It solves the "Callback Hell" problem.',
            syntax: `const p = new Promise((resolve, reject) => {
  const success = true;
  if (success) resolve("Done!");
  else reject("Fail!");
});

p.then(res => console.log(res))
 .catch(err => console.error(err))
 .finally(() => console.log("Always runs"));`,
            keyPoints: [
                '3 States: Pending, Fulfilled, Rejected',
                'Promises are immutable once settled',
                'Chaining: then() returns a new promise',
                'Error bubbling: catch() handles errors from any previous step',
                'Avoiding nested then() blocks',
            ],
        },
        examples: [
            {
                title: 'Sequential Execution',
                code: `loadUser(1)
  .then(user => loadPosts(user.id))
  .then(posts => console.log(posts[0]))
  .catch(err => console.error("Flow failed"));`,
                explanation: 'Flat chaining keeps the code readable compared to nested callbacks.',
                difficulty: 'Hard',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'What happens if a promise is fulfilled and then you try to reject it?',
                type: 'multiple-choice',
                options: ['It changes to rejected', 'It stays fulfilled', 'It throws an error', 'It resets to pending'],
                correctAnswer: 'It stays fulfilled',
                explanation: 'Promises are "one-way": once they settle, their state and value never change.',
            },
        ],
        challenge: {
            title: 'The Delayed Greeting',
            description: 'Write a function delay(ms) that returns a promise that resolves after ms milliseconds.',
            starterCode: `function delay(ms) {
  // your code
}`,
            testCases: [
                {
                    input: 'delay(10) instanceof Promise',
                    expectedOutput: 'true',
                },
            ],
            hints: ['Use return new Promise(...) and setTimeout.'],
        },
        interviewQA: [
            {
                question: 'What is Callback Hell and how do Promises fix it?',
                answer: 'Callback Hell (Pyramid of Doom) occurs when async operations are nested, making code unreadable and hard to maintain. Promises fix this by allowing linear chaining using .then() and centralized error handling with .catch().',
            },
        ],
    },
    {
        topic: {
            id: 23,
            slug: 'modern-async',
            title: 'Modern Async (await/fetch)',
            description: 'Master the cleanest syntax for asynchronous operations',
            level: 6,
            difficulty: 'Medium',
            category: 'Async JS',
            order_index: 23,
            prerequisite_topic_id: 22,
        },
        learn: {
            definition: 'async/await is "syntactic sugar" for Promises. It makes asynchronous code look and behave more like synchronous code, which is easier to read and debug.',
            syntax: `async function getData() {
  try {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Fetch failed", err);
  }
}`,
            keyPoints: [
                'async functions always return a promise',
                'await pauses execution until the promise settles',
                'Use try/catch for error handling (essential!)',
                'Top-level await is available in ES Modules',
                'fetch() does not reject on 404/500 errors (use response.ok)',
            ],
        },
        examples: [
            {
                title: 'Fetch with Error Handling',
                code: `async function getProfile(id) {
  const resp = await fetch(\`/user/\${id}\`);
  if (!resp.ok) throw new Error("Not found");
  return await resp.json();
}`,
                explanation: 'We must manually check resp.ok because fetch only rejects on network failure.',
                difficulty: 'Medium',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'What keyword replaces .catch() in an async/await block?',
                type: 'multiple-choice',
                options: ['catch()', 'throw', 'try...catch', 'error'],
                correctAnswer: 'try...catch',
                explanation: 'Standard JS try/catch blocks are used for error handling in async functions.',
            },
        ],
        challenge: {
            title: 'The Multi-fetcher',
            description: 'Write an async function getBoth(url1, url2) that fetches two URLs and returns an array of both response objects.',
            starterCode: `async function getBoth(url1, url2) {
  // your code
}`,
            testCases: [
                {
                    input: 'typeof getBoth',
                    expectedOutput: 'function',
                },
            ],
            hints: ['Use await twice or Promise.all.'],
        },
        interviewQA: [
            {
                question: 'Why avoid using await in a series of independent fetches?',
                answer: 'Awaiting them one by one is slow because they run sequentially. If they are independent, use Promise.all to run them in parallel and save time.',
            },
        ],
    },
    {
        topic: {
            id: 24,
            slug: 'promise-combinators',
            title: 'Promise Combinators',
            description: 'All, AllSettled, Race, and Any: master concurrent flow',
            level: 6,
            difficulty: 'Hard',
            category: 'Async JS',
            order_index: 24,
            prerequisite_topic_id: 23,
        },
        learn: {
            definition: 'Promise combinators allow you to coordinate multiple asynchronous tasks simultaneously. Choosing the right one is key to performance and resilience.',
            syntax: `// All or Nothing
Promise.all([p1, p2]);

// Everything, regardless of result
Promise.allSettled([p1, p2]);

// First one to finish
Promise.race([p1, p2]);

// First one to succeed
Promise.any([p1, p2]);`,
            keyPoints: [
                'all rejects if ANY promise fails',
                'allSettled returns an array of status/value objects',
                'race is useful for timeouts',
                'any ignores rejections unless ALL fail',
                'Parallelism vs Concurrency in JS',
            ],
        },
        examples: [
            {
                title: 'Resilient Loading',
                code: `async function loadResilient() {
  const results = await Promise.allSettled([
    fetch('/api/1'),
    fetch('/api/2')
  ]);
  const successful = results.filter(r => r.status === 'fulfilled');
  console.log('Loaded', successful.length, 'sources');
}`,
                explanation: 'allSettled ensures the app continues even if one API endpoint is down.',
                difficulty: 'Hard',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'Which combinator rejects immediately if ANY of the input promises reject?',
                type: 'multiple-choice',
                options: ['all', 'allSettled', 'any', 'race'],
                correctAnswer: 'all',
                explanation: 'all() is an "all-or-nothing" combinator.',
            },
        ],
        challenge: {
            title: 'The Timeout Race',
            description: 'Create a function timeout(p, ms) that returns a promise that rejects with "Expired" if promise p doesn\'t resolve within ms milliseconds.',
            starterCode: `function timeout(p, ms) {
  // your code
}`,
            testCases: [
                {
                    input: 'typeof timeout',
                    expectedOutput: 'function',
                },
            ],
            hints: ['Use Promise.race and a delayed rejection.'],
        },
        interviewQA: [
            {
                question: 'Difference between Promise.all and Promise.allSettled?',
                answer: 'Promise.all rejects as soon as one fails. Promise.allSettled always waits for all to finish and gives you a report on each one.',
            },
        ],
    },
    {
        topic: {
            id: 25,
            slug: 'es-modules',
            title: 'ES Modules',
            description: 'Master the standard for modular JavaScript',
            level: 7,
            difficulty: 'Easy',
            category: 'Modern JS',
            order_index: 25,
            prerequisite_topic_id: 24,
        },
        learn: {
            definition: 'ES Modules (ESM) are the official way to share code between JavaScript files. They use "export" to share and "import" to consume features, providing better scoping and dependency management.',
            syntax: `// math.js
export const add = (a, b) => a + b;
export default (a, b) => a - b;

// main.js
import subtract, { add } from './math.js';
import * as Utils from './utils.js';`,
            keyPoints: [
                'Modules use "strict mode" by default',
                'One default export per file; multiple named exports',
                'Imports are hoisted and "live" bindings (read-only)',
                'Dynamic import() for lazy loading',
                'Browser support via <script type="module">',
            ],
        },
        examples: [
            {
                title: 'Dynamic Importing',
                code: `async function loadChart() {
  const { draw } = await import('./chart.js');
  draw();
}`,
                explanation: 'Dynamic imports allow you to load code only when needed, reducing initial bundle size.',
                difficulty: 'Medium',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'Which statement about ES Modules is true?',
                type: 'multiple-choice',
                options: [
                    'They are object-based like CommonJS',
                    'They are evaluated at runtime only',
                    'They are static and allow tree-shaking',
                    'They don\'t supports default exports'
                ],
                correctAnswer: 'They are static and allow tree-shaking',
                explanation: 'Because imports/exports are static, bundlers can remove unused code (tree-shaking).',
            },
        ],
        challenge: {
            title: 'The Module Importer',
            description: 'Write the syntax to import a default named "Config" and a named export "API" from "./settings.js".',
            starterCode: `// write import statement`,
            testCases: [
                {
                    input: '"valid"',
                    expectedOutput: '"valid"',
                },
            ],
            hints: ['import Config, { API } from ...'],
        },
        interviewQA: [
            {
                question: 'CommonJS vs ES Modules?',
                answer: 'CommonJS (require/module.exports) is synchronous and used in Node. ESM (import/export) is static, asynchronous, and the web standard. ESM allows for tree-shaking while CJS usually does not.',
            },
        ],
    },
    {
        topic: {
            id: 26,
            slug: 'es6-collections',
            title: 'ES6+ Collections (Map, Set)',
            description: 'Beyond Objects and Arrays: master specialized data structures',
            level: 7,
            difficulty: 'Medium',
            category: 'Modern JS',
            order_index: 26,
            prerequisite_topic_id: 25,
        },
        learn: {
            definition: 'ES6 introduced Map and Set as specialized collections. Maps are ideal for key-value pairs with any key type, while Sets are perfect for storing unique values.',
            syntax: `// Map
const map = new Map();
map.set(1, "one");
map.set({a:1}, "object key");

// Set
const set = new Set([1, 1, 2, 3]); // {1, 2, 3}

// WeakMap/WeakSet (Garbage Collectable)
const wm = new WeakMap();`,
            keyPoints: [
                'Map: Keys can be any type (including objects)',
                'Set: Automatically removes duplicates',
                'Order: Both maintain insertion order',
                'Size: Both have a .size property',
                'WeakMap/Set: Do not prevent garbage collection of keys',
            ],
        },
        examples: [
            {
                title: 'Deduplicating an Array',
                code: `const nums = [1, 2, 2, 3, 4, 4];
const unique = [...new Set(nums)]; // [1, 2, 3, 4]`,
                explanation: 'Combining Set with the spread operator is the most efficient way to remove duplicates.',
                difficulty: 'Easy',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'What is the main advantage of a Map over an Object?',
                type: 'multiple-choice',
                options: [
                    'Maps are faster',
                    'Maps can have non-string keys',
                    'Maps are easier to write',
                    'Objects are deprecated'
                ],
                correctAnswer: 'Maps can have non-string keys',
                explanation: 'Object keys must be strings or symbols; Map keys can be anything.',
            },
        ],
        challenge: {
            title: 'The Value Tracker',
            description: 'Use a Map to count the frequency of words in an array.',
            starterCode: `function countFreq(words) {
  const counts = new Map();
  // your code
}`,
            testCases: [
                {
                    input: 'countFreq(["a", "a", "b"]).get("a")',
                    expectedOutput: '2',
                },
            ],
            hints: ['Use map.get(word) and map.set(word, count).'],
        },
        interviewQA: [
            {
                question: 'When to use WeakMap?',
                answer: 'Use WeakMap when you want to associate data with an object without preventing that object from being garbage collected. Common use cases include private data in classes or DOM node metadata.',
            },
        ],
    },
    {
        topic: {
            id: 27,
            slug: 'modern-features',
            title: 'Modern Features (ES2020-ES2024)',
            description: 'Master Optional Chaining, Nullish Coalescing, and modern utilities',
            level: 7,
            difficulty: 'Easy',
            category: 'Modern JS',
            order_index: 27,
            prerequisite_topic_id: 26,
        },
        learn: {
            definition: 'JavaScript continues to evolve. Modern features like Optional Chaining and Nullish Coalescing solve common pain points, making code much more concise and safe.',
            syntax: `// Optional Chaining
const street = user?.address?.street;

// Nullish Coalescing
const score = user.score ?? 0; // null/undefined only

// Logical Assignment
user.name ??= "Guest";

// Numeric Separators
const billion = 1_000_000_000;`,
            keyPoints: [
                '?. stops evaluation if a property is nullish',
                '?? treats 0 and "" as truthy (unlike ||)',
                'GlobalThis: unified access to global object',
                'BigInt: for numbers larger than 2^53 - 1',
                'Promise.any/allSettled (modern async additions)',
            ],
        },
        examples: [
            {
                title: 'Safe API Access',
                code: `const user = null;
console.log(user?.profile?.name); // undefined (no error)
console.log(user?.profile?.name ?? "Anonymous"); // "Anonymous"`,
                explanation: 'Combining both operators allows for safe data access with defaults.',
                difficulty: 'Easy',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'What is the difference between || and ?? ?',
                type: 'multiple-choice',
                options: [
                    'None',
                    '?? only checks for null/undefined',
                    '|| is faster',
                    '?? checks for any falsy value'
                ],
                correctAnswer: '?? only checks for null/undefined',
                explanation: '|| will return the right side for 0, "", false, null, and undefined. ?? only for null/undefined.',
            },
        ],
        challenge: {
            title: 'The Default Setter',
            description: 'Update an object property "settings.theme" to "dark" only if it is currently null or undefined using logical assignment.',
            starterCode: `const config = { settings: {} };
// your code`,
            testCases: [
                {
                    input: 'config.settings.theme',
                    expectedOutput: '"dark"',
                },
            ],
            hints: ['Use ??= operator.'],
        },
        interviewQA: [
            {
                question: 'What is Optional Chaining and why use it?',
                answer: 'Optional Chaining (?.) allows you to read properties of nested objects without manually checking each level for existence. It prevents "TypeError: Cannot read property of undefined".',
            },
        ],
    },
    {
        topic: {
            id: 28,
            slug: 'advanced-mechanics',
            title: 'Advanced Mechanics (Iterators, Generators)',
            description: 'Understand custom iteration and memory management',
            level: 7,
            difficulty: 'Hard',
            category: 'Modern JS',
            order_index: 28,
            prerequisite_topic_id: 27,
        },
        learn: {
            definition: 'Advanced JS involves understanding how the engine iterates over data and manages memory. Iterators and Generators provide custom flow control, while Garbage Collection maintains performance.',
            syntax: `// Generator
function* count() {
  yield 1;
  yield 2;
}
const gen = count();
gen.next(); // { value: 1, done: false }

// Symbol.iterator
const iterable = {
  [Symbol.iterator]() { /* ... */ }
};`,
            keyPoints: [
                'Generators can pause and resume execution',
                'for...of loops work on any "Iterable"',
                'Garbage Collection (GC) uses Mark-and-Sweep algorithm',
                'Memory Leaks: global variables, forgotten timers, closures',
                'Shadow DOM vs Virtual DOM (browser mechanics)',
            ],
        },
        examples: [
            {
                title: 'Custom Range Generator',
                code: `function* range(start, end) {
  for (let i = start; i <= end; i++) yield i;
}
const myRange = [...range(1, 5)]; // [1, 2, 3, 4, 5]`,
                explanation: 'Generators are great for creating custom, memory-efficient sequences.',
                difficulty: 'Hard',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'What algorithm does the JS Garbage Collector use?',
                type: 'multiple-choice',
                options: ['Reference Counting', 'Mark-and-Sweep', 'Linear Search', 'Binary Tree'],
                correctAnswer: 'Mark-and-Sweep',
                explanation: 'Modern engines identify "unreachable" objects by starting from roots and marking all reachable ones.',
            },
        ],
        challenge: {
            title: 'The Infinite Generator',
            description: 'Write a generator function idMaker() that yields incrementing IDs starting from 1 forever.',
            starterCode: `function* idMaker() {
  // your code
}`,
            testCases: [
                {
                    input: 'const g = idMaker(); g.next().value + g.next().value',
                    expectedOutput: '3',
                },
            ],
            hints: ['Use while(true) and yield.'],
        },
        interviewQA: [
            {
                question: 'How do you prevent memory leaks in JavaScript?',
                answer: '1. Avoid global variables. 2. Clear setInterval/setTimeout when not needed. 3. Remove event listeners. 4. Use WeakMap/WeakSet for object-linked data. 5. Nullify references to large objects after use.',
            },
        ],
    },
    {
        topic: {
            id: 29,
            slug: 'complexity-big-o',
            title: 'Complexity Analysis (Big O)',
            description: 'Master Time and Space complexity to write high-performance code',
            level: 8,
            difficulty: 'Hard',
            category: 'Interview Patterns',
            order_index: 29,
            prerequisite_topic_id: 28,
        },
        learn: {
            definition: 'Big O notation is a mathematical notation that describes the limiting behavior of a function when the argument tends towards a particular value or infinity. In CS, it is used to classify algorithms according to how their run time or space requirements grow as the input size grows.',
            syntax: `// O(1) - Constant Time
function getFirst(arr) { return arr[0]; }

// O(n) - Linear Time
function findItem(arr, item) {
  for (let x of arr) if (x === item) return true;
}

// O(n^2) - Quadratic Time
function hasDuplicates(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) return true;
    }
  }
}`,
            keyPoints: [
                'Time Complexity: Number of operations relative to input size n',
                'Space Complexity: Extra memory used relative to input size n',
                'Worst Case (Big O) is the primary focus in interviews',
                'O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n)',
                'Drop constants and non-dominant terms (e.g., O(2n + 5) becomes O(n))',
            ],
        },
        examples: [
            {
                title: 'O(n) vs O(1) Space',
                code: `// O(n) Space - Creating a new array
const doubleArr = (arr) => arr.map(x => x * 2);

// O(1) Space - Modifying in place
const doubleInPlace = (arr) => {
  for(let i=0; i<arr.length; i++) arr[i] *= 2;
  return arr;
};`,
                explanation: 'O(n) space grows with input; O(1) uses the same amount of extra memory regardless of input size.',
                difficulty: 'Hard',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'What is the complexity of searching for a value in a balanced Binary Search Tree?',
                type: 'multiple-choice',
                options: ['O(1)', 'O(n)', 'O(log n)', 'O(n^2)'],
                correctAnswer: 'O(log n)',
                explanation: 'Each step in a balanced BST search divides the remaining search space in half.',
            },
        ],
        challenge: {
            title: 'Complexity Identifier',
            description: 'What is the Time Complexity of a function that loops through an array and then loops through it again (separate loops)?',
            starterCode: `// Enter "O(1)", "O(n)", or "O(n^2)"
const answer = "";`,
            testCases: [
                {
                    input: 'answer',
                    expectedOutput: 'O(n)',
                },
            ],
            hints: ['Calculated as O(n + n) = O(2n)', 'Drop constant factors.'],
        },
        interviewQA: [
            {
                question: 'Explain Space Complexity with an example.',
                answer: 'Space complexity refers to the total amount of memory space used by an algorithm, including the space of input values for execution. For example, creating a copy of an array takes O(n) space, while sorting an array in-place takes O(1) auxiliary space.',
            },
        ],
    },
    {
        topic: {
            id: 30,
            slug: 'recursion-memoization',
            title: 'Recursion & Memoization',
            description: 'Master self-referential logic and performance optimization via caching',
            level: 8,
            difficulty: 'Hard',
            category: 'Interview Patterns',
            order_index: 30,
            prerequisite_topic_id: 29,
        },
        learn: {
            definition: 'Recursion is a process in which a function calls itself as a subroutine. Memoization is an optimization technique used primarily to speed up computer programs by storing the results of expensive function calls.',
            syntax: `// Basic Recursion
function countDown(n) {
  if (n <= 0) return; // Base Case
  console.log(n);
  countDown(n - 1); // Recursive Step
}

// Memoized Fibonacci
const fib = (n, memo = {}) => {
  if (n in memo) return memo[n];
  if (n <= 2) return 1;
  return memo[n] = fib(n-1, memo) + fib(n-2, memo);
};`,
            keyPoints: [
                'Always define a Base Case to prevent infinite recursion (Stack Overflow)',
                'Recursive Step moves the problem towards the base case',
                'Recursion is often cleaner than iteration for tree/graph structures',
                'Memoization uses an object/map to cache expensive results',
                'Recursion uses the Call Stack (Space complexity O(n) for depth)',
            ],
        },
        examples: [
            {
                title: 'Factorial Pattern',
                code: `function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}`,
                explanation: 'A classic example where n! = n * (n-1)!',
                difficulty: 'Medium',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'What happens if a recursive function has no base case?',
                type: 'multiple-choice',
                options: ['It returns null', 'It works normally', 'RangeError: Maximum call stack size exceeded', 'It pauses execution'],
                correctAnswer: 'RangeError: Maximum call stack size exceeded',
                explanation: 'Without a base case, the function calls itself until it runs out of memory on the call stack.',
            },
        ],
        challenge: {
            title: 'Recursive Sum',
            description: 'Write a recursive function calculateSum(n) that returns the sum of all numbers from 1 up to n.',
            starterCode: `function calculateSum(n) {
  // Your code here
}`,
            testCases: [
                {
                    input: 'calculateSum(5)',
                    expectedOutput: '15',
                },
            ],
            hints: ['Base case: if n is 1, return 1', 'Recursion: n + calculateSum(n-1)'],
        },
        interviewQA: [
            {
                question: 'What is Memoization and why is it useful?',
                answer: 'Memoization is a technique that stores the results of expensive function calls in a cache. If the function is called with the same arguments again, the cached result is returned instead of re-calculating, significantly improving performance (e.g., in Dynamic Programming).',
            },
        ],
    },
    {
        topic: {
            id: 31,
            slug: 'solving-patterns-1',
            title: 'Solving Patterns: Two Pointers & Sliding Window',
            description: 'Techniques for efficient array and string manipulation',
            level: 8,
            difficulty: 'Hard',
            category: 'Interview Patterns',
            order_index: 31,
            prerequisite_topic_id: 30,
        },
        learn: {
            definition: 'Common algorithmic patterns allow you to solve complex problems with optimal time complexity. Two Pointers and Sliding Window are fundamental for linear data structures.',
            syntax: `// Two Pointers (Checking for sum in sorted array)
function hasPairWithSum(arr, sum) {
  let left = 0, right = arr.length - 1;
  while (left < right) {
    let current = arr[left] + arr[right];
    if (current === sum) return true;
    if (current < sum) left++; else right--;
  }
}

// Sliding Window (Max sum of subarray size k)
function maxSubarraySum(arr, k) {
  let maxSum = 0, tempSum = 0;
  for (let i = 0; i < k; i++) tempSum += arr[i];
  maxSum = tempSum;
  for (let i = k; i < arr.length; i++) {
    tempSum = tempSum - arr[i - k] + arr[i];
    maxSum = Math.max(maxSum, tempSum);
  }
  return maxSum;
}`,
            keyPoints: [
                'Two Pointers: Use two indices (usually start and end) to meet in the middle or process two lists.',
                'Sliding Window: Use a window of data and "slide" it across the array to avoid nested loops.',
                'Two Pointers often require a sorted array.',
                'Sliding Window is ideal for finding contiguous subarrays/substrings.',
                'Both techniques usually reduce O(n^2) problems to O(n).',
            ],
        },
        examples: [
            {
                title: 'Palindrome with Two Pointers',
                code: `function isPalindrome(str) {
  let left = 0, right = str.length - 1;
  while(left < right) {
    if(str[left] !== str[right]) return false;
    left++; right--;
  }
  return true;
}`,
                explanation: 'Much more efficient than splitting, reversing, and joining.',
                difficulty: 'Medium',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'When is Sliding Window most useful?',
                type: 'multiple-choice',
                options: ['Finding all permutations', 'Sorting an array', 'Problems involving contiguous data', 'Accessing object keys'],
                correctAnswer: 'Problems involving contiguous data',
                explanation: 'Sliding window is perfectly suited for subarrays or substrings that are next to each other.',
            },
        ],
        challenge: {
            title: 'Zero Mover',
            description: 'Use two pointers to move all 0s to the end of an array in-place without making a copy.',
            starterCode: `function moveZeros(arr) {
  let pos = 0;
  // Your code
}`,
            testCases: [
                {
                    input: 'const arr = [0,1,0,3,12]; moveZeros(arr); JSON.stringify(arr)',
                    expectedOutput: '[1,3,12,0,0]',
                },
            ],
            hints: ['Iterate with one pointer, use another to track the non-zero position.'],
        },
        interviewQA: [
            {
                question: 'Explain the Sliding Window pattern.',
                answer: 'Sliding window involves maintaining a sub-segment of data (the window) that moves across the input collection. Instead of re-calculating everything inside the window, you just update the results by adding the new element entering the window and removing the one exiting it. This usually results in O(n) complexity.',
            },
        ],
    },
    {
        topic: {
            id: 32,
            slug: 'solving-patterns-2',
            title: 'Frequency Counter & Top Problem List',
            description: 'Master object-based lookups and identify the 10 most common JS coding challenges',
            level: 8,
            difficulty: 'Hard',
            category: 'Interview Patterns',
            order_index: 32,
            prerequisite_topic_id: 31,
        },
        learn: {
            definition: 'Frequency Counters use an object or map to collect values and their frequencies. This avoids nested O(n^2) loops when comparing two collections.',
            syntax: `// Frequency Counter (checks if two arrays are anagrams)
function isAnagram(str1, str2) {
  if (str1.length !== str2.length) return false;
  const lookup = {};
  for (let char of str1) lookup[char] = (lookup[char] || 0) + 1;
  for (let char of str2) {
    if (!lookup[char]) return false;
    lookup[char] -= 1;
  }
  return true;
}`,
            keyPoints: [
                'Use an object/map to store character/number counts.',
                'Comparing two counters is usually O(n).',
                'Ideal for "Anagram", "Unique items", or "Duplicate check" problems.',
                'Modern JavaScript problems focus on: Array/String manipulation, Tree traversal, and Objects.',
                'Mastering these patterns covers ~80% of coding interview logic.',
            ],
        },
        examples: [
            {
                title: 'Top 10 JS Interview Problems',
                code: `/* 
1. Two Sum
2. Longest Substring Without Repeating Characters
3. Valid Parentheses (Stack)
4. Merge Two Sorted Lists
5. Maximum Subarray (Kadane's)
6. Reverse Linked List
7. Anagram Check
8. Binary Search
9. Palindrome Check
10. Fibonacci Sequence
*/`,
                explanation: 'Focus on these 10 problems to cover the most fundamental patterns.',
                difficulty: 'Hard',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'Which of these is O(n) for an Anagram check?',
                type: 'multiple-choice',
                options: ['Sort both and compare', 'Nested loops', 'Frequency counter', 'Binary search'],
                correctAnswer: 'Frequency counter',
                explanation: 'Sorting is O(n log n). Frequency counter is O(n).',
            },
        ],
        challenge: {
            title: 'Unique Values',
            description: 'Write a function countUniqueValues(arr) that accepts a sorted array and counts the unique values in it using a frequency counter or two pointers.',
            starterCode: `function countUniqueValues(arr) {
  // Your code here
}`,
            testCases: [
                {
                    input: 'countUniqueValues([1,1,1,2,2,3])',
                    expectedOutput: '3',
                },
            ],
            hints: ['Use an object to track if a number has been seen, or use two pointers since it is sorted.'],
        },
        interviewQA: [
            {
                question: 'What are common JS-specific interview problems?',
                answer: 'Typical JS problems include: Reversing a string/array, Flattening a nested array, Debounce/Throttle implementation, Deep cloning an object, and checking for Palindromes/Anagrams.',
            },
        ],
    },
    {
        topic: {
            id: 33,
            slug: 'comparison-types',
            title: 'Comparison & Type Mastery',
            description: 'Master strict equality, nullish behavior, and coercion quirks',
            level: 9,
            difficulty: 'Hard',
            category: 'System Design',
            order_index: 33,
            prerequisite_topic_id: 32,
        },
        learn: {
            definition: 'Deep understanding of how JavaScript compares values and handles types is what separates junior and senior developers.',
            syntax: `// == (Abstract) vs === (Strict)
5 == "5";   // true
5 === "5";  // false

// null vs undefined
typeof null;      // "object" (Legacy bug)
typeof undefined; // "undefined"
null == undefined;  // true
null === undefined; // false

// Falsy values
// false, 0, "", null, undefined, NaN`,
            keyPoints: [
                'Always use === to avoid unexpected type coercion.',
                'null is an intentional absence of value; undefined is an uninitialized value.',
                'NaN is the only value in JS that is not equal to itself.',
                'Type Coercion: JS converts types automatically during operations.',
                'Object.is() is a specialized equality check (works for NaN).',
            ],
        },
        examples: [
            {
                title: 'The Coercion Trap',
                code: `[] == ![]  // true
// ![] is false
// [] == false -> both coerced to 0 -> 0 == 0`,
                explanation: 'Abstract equality can lead to extremely confusing results. Always use ===.',
                difficulty: 'Hard',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'What is the output of 1 + "2"?',
                type: 'multiple-choice',
                options: ['3', '"12"', 'NaN', 'Error'],
                correctAnswer: '"12"',
                explanation: 'When one operand is a string, the + operator performs string concatenation.',
            },
        ],
        challenge: {
            title: 'Safe Comparer',
            description: 'Write a function isActuallyNull(val) that returns true only if something is strictly null.',
            starterCode: `function isActuallyNull(val) {
  // Your code
}`,
            testCases: [
                {
                    input: 'isActuallyNull(undefined)',
                    expectedOutput: 'false',
                },
            ],
            hints: ['Use the strict equality operator.'],
        },
        interviewQA: [
            {
                question: 'Explain the difference between null and undefined.',
                answer: 'undefined means a variable has been declared but has not yet been assigned a value. null is an assignment value that represents the deliberate non-existence of any object value. In types, typeof undefined is "undefined" and typeof null is "object".',
            },
        ],
    },
    {
        topic: {
            id: 34,
            slug: 'memory-immutability',
            title: 'Data Integrity & Memory Leaks',
            description: 'Understand Shallow/Deep copying, Immutability, and the GC',
            level: 9,
            difficulty: 'Hard',
            category: 'System Design',
            order_index: 34,
            prerequisite_topic_id: 33,
        },
        learn: {
            definition: 'Predictable state management requires mastering immutability. Understanding memory management helps prevent performance degradation in large-scale apps.',
            syntax: `// Shallow Copy (Object.assign or Spread)
const copy = { ...obj };

// Deep Copy (structuredClone)
const deep = structuredClone(obj);

// Immutable pattern
const nextState = [...state, newItem]; // Never mutate original

// Memory Leak example
let element = document.getElementById('btn');
element.onclick = () => { /* closure holding 'element' */ };`,
            keyPoints: [
                'Mutable: Objects and Arrays can be changed in place.',
                'Immutable: Primitive types cannot be changed; new copies must be made.',
                'Shallow Copy: Nested objects are still shared by reference.',
                'Deep Copy: Every level of the object is duplicated.',
                'Memory Leaks: Occur when objects are no longer needed but still referenced.',
            ],
        },
        examples: [
            {
                title: 'Preventing Leaks',
                code: `// BAD: Timers that aren't cleared
const startTicker = () => setInterval(() => doStuff(), 1000);

// GOOD: Always cleanup
const interval = setInterval(() => doStuff(), 1000);
clearInterval(interval);`,
                explanation: 'Always clean up timers, event listeners, and broad scope references.',
                difficulty: 'Medium',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'Does the spread operator perform a deep copy?',
                type: 'multiple-choice',
                options: ['Yes', 'No', 'Only for arrays', 'Only for objects'],
                correctAnswer: 'No',
                explanation: 'The spread operator (...) only performs a shallow, one-level deep copy.',
            },
        ],
        challenge: {
            title: 'The Immutable Adder',
            description: 'Given an array, return a NEW array with a new value added, without modifying the original array.',
            starterCode: `function addImmutable(arr, val) {
  // Your code
}`,
            testCases: [
                {
                    input: 'const a = [1]; addImmutable(a, 2).length + a.length',
                    expectedOutput: '3',
                },
            ],
            hints: ['Use the spread operator [...arr, val]'],
        },
        interviewQA: [
            {
                question: 'What causes memory leaks in JavaScript?',
                answer: 'Common causes include: 1. Accidental global variables. 2. Forgotten timers or callbacks. 3. DOM references remaining after nodes are removed. 4. Closures holding on to large data structures unnecessarily.',
            },
        ],
    },
    {
        topic: {
            id: 35,
            slug: 'clean-code-patterns',
            title: 'Clean Code & Professional Patterns',
            description: 'Write code for humans: Pure functions, DRY, and SOLID',
            level: 9,
            difficulty: 'Hard',
            category: 'System Design',
            order_index: 35,
            prerequisite_topic_id: 34,
        },
        learn: {
            definition: 'Writing code that works is the minimum. Writing code that is maintainable, readable, and scalable is the professional standard.',
            syntax: `// Unclean
function a(x, y) { return x + y; }

// Clean (Descriptive names)
function addPriceToTotal(price, currentTotal) {
  return price + currentTotal;
}

// Pure Function (No side effects)
const square = (n) => n * n;`,
            keyPoints: [
                'Pure Functions: Same input = same output, no side effects.',
                'DRY (Don\'t Repeat Yourself): Abstract repeating logic.',
                'Single Responsibility: A function/class should do one thing well.',
                'Avoid "Magic Numbers": Use constants instead.',
                'Comments should explain "Why", code should explain "What".',
            ],
        },
        examples: [
            {
                title: 'Impure vs Pure',
                code: `// Impure (Modifies external state)
let total = 0;
function addToTotal(n) { total += n; }

// Pure (Returns new value)
function add(a, b) { return a + b; }`,
                explanation: 'Pure functions make testing and debugging much easier.',
                difficulty: 'Medium',
            },
        ],
        quiz: [
            {
                id: 'q1',
                question: 'What is a Pure Function?',
                type: 'multiple-choice',
                options: [
                    'A function without arguments',
                    'A function that returns a promise',
                    'A function that depends only on its inputs and has no side effects',
                    'A function inside a class'
                ],
                correctAnswer: 'A function that depends only on its inputs and has no side effects',
                explanation: 'Pure functions are predictable and reliable.',
            },
        ],
        challenge: {
            title: 'Clean refactor',
            description: 'Refactor the function name "fn" and its logic to be more descriptive and pure. Return the square of the input.',
            starterCode: `function fn(a) {
  return a * a;
}`,
            testCases: [
                {
                    input: 'typeof calculateSquare === "function"',
                    expectedOutput: 'true',
                },
            ],
            hints: ['Rename it to calculateSquare.'],
        },
        interviewQA: [
            {
                question: 'What are the principles of Clean Code in JS?',
                answer: 'Key principles include: Using meaningful variable names, writing small and focused functions, keeping functions "pure" where possible, avoiding nesting (Early Returns), and following the DRY principle.',
            },
        ],
    },
]
