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
      definition: `JavaScript is a high-level, interpreted programming language that was created in just 10 days in May 1995 by Brendan Eich while working at Netscape Communications. Originally named "Mocha," then "LiveScript," it was finally renamed to "JavaScript" as a marketing strategy to capitalize on Java's popularity at the time, though the two languages are fundamentally different. JavaScript conforms to the ECMAScript specification, which is maintained by ECMA International and defines the core features of the language.

Today, JavaScript has evolved from a simple scripting language for adding interactivity to web pages into a powerful, full-stack programming language. It runs in web browsers (client-side), on servers via Node.js (server-side), in mobile applications through frameworks like React Native, in desktop applications using Electron, and even in IoT devices. This ubiquity makes JavaScript one of the most important and widely-used programming languages in the world.

Strict Mode, introduced in ECMAScript 5 (2009), is an opt-in feature that enables a restricted variant of JavaScript. By adding "use strict" at the beginning of a script or function, you activate strict mode, which makes several changes to normal JavaScript semantics. It eliminates some JavaScript silent errors by changing them to throw errors, fixes mistakes that make it difficult for JavaScript engines to perform optimizations, and prohibits some syntax likely to be defined in future versions of ECMAScript.

The primary benefits of strict mode include catching common coding mistakes (like using undeclared variables), preventing the use of potentially problematic features (like the 'with' statement), and making your code more secure and optimizable. Modern JavaScript development practices strongly recommend always using strict mode, and it's automatically enabled in ES6 modules and classes.`,
      syntax: `// ========== ENABLING STRICT MODE ==========

// Global strict mode (affects entire script)
"use strict";

let x = 10;
console.log(x);

// Function-level strict mode (affects only that function)
function myFunction() {
  "use strict";
  let y = 20;
  return y;
}

// ========== STRICT MODE: PREVENTS ACCIDENTAL GLOBALS ==========

"use strict";

function createVariable() {
  // Without strict mode, this creates a global variable
  // With strict mode, this throws: ReferenceError: myVar is not defined
  myVar = 100;
}

// Correct way:
function createVariableCorrect() {
  "use strict";
  let myVar = 100; // Properly declared
  return myVar;
}

// ========== STRICT MODE: PREVENTS DUPLICATE PARAMETERS ==========

// This is allowed in non-strict mode but throws error in strict mode
function sum(a, a, c) { // SyntaxError in strict mode
  "use strict";
  return a + a + c;
}

// ========== STRICT MODE: PREVENTS DELETING VARIABLES ==========

"use strict";

let myVariable = 10;
delete myVariable; // SyntaxError: can't delete variable

// You can still delete object properties
let obj = { prop: 5 };
delete obj.prop; // This is fine

// ========== STRICT MODE: OCTAL LITERALS NOT ALLOWED ==========

"use strict";

// Octal literals are not allowed in strict mode
let num = 010; // SyntaxError in strict mode

// Use explicit octal notation instead (ES6+)
let octalNum = 0o10; // Correct way: 8 in decimal

// ========== STRICT MODE: 'this' IN FUNCTIONS ==========

"use strict";

function showThis() {
  console.log(this); // undefined in strict mode
}

showThis(); // In non-strict mode, 'this' would be the global object

// ========== STRICT MODE: PREVENTS 'with' STATEMENT ==========

"use strict";

let obj = { x: 10 };

// 'with' statement is not allowed in strict mode
// with (obj) { // SyntaxError
//   console.log(x);
// }

// Use explicit property access instead
console.log(obj.x);

// ========== STRICT MODE: READ-ONLY PROPERTIES ==========

"use strict";

const obj = {};
Object.defineProperty(obj, "readOnly", {
  value: 42,
  writable: false
});

obj.readOnly = 100; // TypeError: Cannot assign to read only property

// ========== WHERE JAVASCRIPT RUNS ==========

// Browser (Client-side)
console.log("Running in browser");
document.getElementById("myElement"); // DOM manipulation

// Node.js (Server-side)
// const fs = require('fs'); // File system access
// const http = require('http'); // HTTP server

// React Native (Mobile)
// import { View, Text } from 'react-native';

// Electron (Desktop)
// const { app, BrowserWindow } = require('electron');`,
      subTopics: [
        {
          title: 'JavaScript Overview',
          definition: 'JavaScript is a high-level, interpreted, multi-paradigm programming language. Originally designed for client-side web development to create interactive effects, it has evolved into a full-stack language (via Node.js) that supports event-driven, functional, and imperative programming styles.',
          syntax: `// Standard "Hello, World!"
console.log("Hello, World!");

// Defining a function
function greet(name) {
  return \`Hello, \${name}!\`;
}`
        },
        {
          title: 'Strict Mode ("use strict")',
          definition: 'Strict Mode is an opt-in feature introduced in ECMAScript 5 that allows you to place a program, or a function, in a "strict" operating context. It prevents certain actions (like defining global variables accidentally) and throws more exceptions. It is enabled by adding the string "use strict" at the beginning of a script or function.',
          syntax: `// Enabling Strict Mode
"use strict";

x = 3.14; // Throws ReferenceError: x is not defined

function strictFunc() {
  "use strict";
  // Function-level strict mode
}`
        }
      ],
      keyPoints: [
        'JavaScript was created in 10 days (May 1995) by Brendan Eich at Netscape',
        'Originally named "Mocha," then "LiveScript," finally "JavaScript" for marketing reasons',
        'JavaScript and Java are completely different languages despite similar names',
        'Conforms to ECMAScript specification maintained by ECMA International',
        'Runs everywhere: browsers, servers (Node.js), mobile (React Native), desktop (Electron), IoT',
        'Strict Mode is enabled with "use strict" directive at script or function level',
        'Strict Mode prevents accidental global variables by requiring variable declarations',
        'Strict Mode throws errors for duplicate function parameters',
        'In strict mode, "this" is undefined in regular functions (not the global object)',
        'Strict Mode prohibits octal literals (010), delete on variables, and "with" statement',
        'ES6 modules and classes automatically run in strict mode',
        'Using strict mode makes code more secure, catches errors early, and enables better optimization',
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
      {
        title: 'Duplicate Parameters',
        code: `function sum(a, a, c) { // SyntaxError in strict mode
  "use strict";
  return a + a + c;
}`,
        explanation: 'Strict mode forbids duplicate parameter names to avoid shadowing confusion.',
        difficulty: 'Easy',
      },
      {
        title: 'Reserved Keywords',
        code: `"use strict";
var public = 1500; // SyntaxError: Unexpected strict mode reserved word`,
        explanation: 'Strict mode reserves keywords (like public, private, interface) for future ES versions.',
        difficulty: 'Medium',
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'When was JavaScript created and by whom?',
        type: 'multiple-choice',
        options: ['1990 by Tim Berners-Lee', '1995 by Brendan Eich', '2000 by James Gosling', '1995 by Bill Gates'],
        correctAnswer: '1995 by Brendan Eich',
        explanation: 'JavaScript was created in 10 days in May 1995 by Brendan Eich at Netscape.',
      },
      {
        id: 'q2',
        question: 'What does "use strict" DO NOT do?',
        type: 'multiple-choice',
        options: [
          'Throws errors for undefined variables',
          'Prevents duplicate parameter names',
          'Enables new CSS features',
          'Disables "with" statement'
        ],
        correctAnswer: 'Enables new CSS features',
        explanation: 'Strict mode is purely for JavaScript logic safety; it has nothing to do with CSS.',
      },
      {
        id: 'q3',
        question: 'Which environment automatically enables strict mode?',
        type: 'multiple-choice',
        options: ['Old browsers', 'ES6 Modules', 'All functions', 'Inline scripts'],
        correctAnswer: 'ES6 Modules',
        explanation: 'Code inside ES6 modules (import/export) is automatically in strict mode.',
      }
    ],
    challenges: {
      easy: {
        title: 'Hello World',
        description: 'Log "Hello, World!" to the console.',
        starterCode: `// Log "Hello, World!" here`,
        solution: `console.log("Hello, World!");`,
        testCases: [{ input: '', expectedOutput: '"Hello, World!"' }],
        hints: ['Use `console.log()` with the exact string.']
      },
      medium: {
        title: 'Simple Addition',
        description: 'Define two variables `a` and `b`, assign them numbers, and log their sum.',
        starterCode: `let a = 5;\nlet b = 10;\n// log sum here`,
        solution: `let a = 5;\nlet b = 10;\nconsole.log(a + b);`,
        testCases: [{ input: '', expectedOutput: '15' }],
        hints: ['Access the logs to check for the output.']
      },
      hard: {
        title: 'Variable Swap',
        description: 'Swap the values of `x` and `y` using a temporary variable `temp`.',
        starterCode: `let x = 1;\nlet y = 2;\nlet temp;\n// swap logic\nconsole.log(x, y);`,
        solution: `let x = 1;\nlet y = 2;\nlet temp = x;\nx = y;\ny = temp;\nconsole.log(x, y);`,
        testCases: [{ input: '', expectedOutput: '2 1' }],
        hints: ['Use `temp` to store `x` before overwriting it.']
      }
    },
    interviewQA: [
      {
        question: 'What is "use strict" and why should you use it?',
        answer: '"use strict" enables Strict Mode, which catches common coding mistakes (like undeclared variables), throws errors for unsafe actions (like deleting variables), and disables confusing features (like "with"). It makes code safer, faster to debug, and easier for engines to optimize.',
      },
      {
        question: 'Is JavaScript an interpreted or compiled language?',
        answer: 'JavaScript is technically interpreted, but modern engines (V8, SpiderMonkey) use Just-In-Time (JIT) compilation. They compile JS to machine code at runtime for better performance, rather than purely interpreting line-by-line.',
      },
      {
        question: 'List 3 restrictions imposed by Strict Mode.',
        answer: '1. Variables must be declared (no implicit globals). 2. No duplicate parameter names in functions. 3. The "this" keyword in global scope functions is undefined, not the global object.',
      }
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
      definition: `Variables in JavaScript are containers that store data values. JavaScript provides three ways to declare variables: var (introduced in ES1), let (ES6), and const (ES6). Each has different characteristics regarding scope, hoisting, and mutability. Understanding these differences is crucial for writing predictable, bug-free code.

Scope determines where variables are accessible in your code. JavaScript has three types of scope: Global Scope (accessible everywhere), Function Scope (accessible only within the function where declared), and Block Scope (accessible only within the block {} where declared). The var keyword creates function-scoped variables, while let and const create block-scoped variables.

Hoisting is JavaScript's default behavior of moving variable and function declarations to the top of their containing scope during the compilation phase. However, only the declarations are hoisted, not the initializations. Variables declared with var are hoisted and initialized with undefined, while let and const are hoisted but not initialized, creating a "Temporal Dead Zone" (TDZ).`,
      syntax: `// ========== VAR vs LET/CONST ==========

function compare() {
  if(true) {
    var a = "Function Scoped";
    let b = "Block Scoped";
  }
  console.log(a); // "Function Scoped"
  // console.log(b); // ReferenceError
}

// ========== CONST MUTABILITY ==========

const user = { name: "Alice" };
user.name = "Bob"; // Generated: Allowed (Interior mutation)
// user = {}; // Error: Assignment to constant variable`,
      subTopics: [
        {
          title: 'Var, Let, and Const',
          definition: 'In JavaScript, variables are declared using var, let, or const. "var" is function-scoped and can be redeclared. "let" is block-scoped and reassignable. "const" is block-scoped and immutable (cannot be reassigned).',
          syntax: `var x = 1;
let y = 2;
const z = 3;`
        },
        {
          title: 'Scope (Global, Function, Block)',
          definition: 'Scope determines visibility. var ignores block scopes (like if/for), leaking out. let/const stay inside their containing {} block.',
          syntax: `{
  var leaked = true;
  let private = true;
}
console.log(leaked); // true`
        },
        {
          title: 'Hoisting & Temporal Dead Zone',
          definition: 'Hoisting moves declarations to the top. var is initialized to undefined. let/const sit in the TDZ and throw errors if accessed before definition.',
          syntax: `console.log(a); // undefined (var)
// console.log(b); // ReferenceError (let)`
        }
      ],
      keyPoints: [
        'var is function-scoped; let and const are block-scoped',
        'const creates an immutable binding (reference), not an immutable value',
        'const with objects/arrays: the reference is immutable, but content can change',
        'Global scope: variables accessible everywhere',
        'Function scope: variables accessible only within the function',
        'Block scope: variables accessible only within {}',
        'var declarations are hoisted and initialized with undefined',
        'let/const are hoisted but NOT initialized (Temporal Dead Zone)',
        'Variable shadowing: inner scope variables can hide outer scope',
        'Best practice: use const by default, let when needed, avoid var',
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
      {
        title: 'Const Object Mutation',
        code: `const car = { color: 'red' };
car.color = 'blue'; // Allowed!
// car = { color: 'green' }; // Error!`,
        explanation: 'You can change properties of a const object, but you cannot reassign the variable itself.',
        difficulty: 'Medium',
      },
      {
        title: 'Hoisting Surprise',
        code: `console.log(myVar); // undefined
var myVar = 5;
console.log(myVar); // 5`,
        explanation: 'The declaration `var myVar` is hoisted to the top, but the assignment `= 5` stays in place.',
        difficulty: 'Medium',
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which keyword allows variable accessing before declaration (Hoisting)?',
        type: 'multiple-choice',
        options: ['let', 'const', 'var', 'none'],
        correctAnswer: 'var',
        explanation: '`var` is hoisted and initialized with `undefined`. `let` and `const` are hoisted but stay in the TDZ.'
      },
      {
        id: 'q2',
        question: 'What is the "Temporal Dead Zone" (TDZ)?',
        type: 'multiple-choice',
        options: ['A deprecated feature', 'The period between entering scope and variable declaration', 'When a variable is null', 'Memory leak area'],
        correctAnswer: 'The period between entering scope and variable declaration',
        explanation: 'Accessing `let` or `const` variables in this zone throws a ReferenceError.'
      },
      {
        id: 'q3',
        question: 'Can you reassign a `const` variable?',
        type: 'multiple-choice',
        options: ['Yes', 'No', 'Only if it is an object', 'Only in strict mode'],
        correctAnswer: 'No',
        explanation: '`const` creates an immutable binding. However, if the value is an object, its properties CAN be modified.'
      },
      {
        id: 'q4',
        question: 'Does `let` attach to the window object in browsers?',
        type: 'multiple-choice',
        options: ['Yes', 'No', 'Sometimes', 'Only in strict mode'],
        correctAnswer: 'No',
        explanation: 'Global `var` attaches to `window`, but global `let` and `const` do not.'
      }
    ],
    challenges: {
      easy: {
        title: 'Const Guard',
        description: 'A variable `PI` is defined as `const`. Fix the code so it doesn\'t throw an error by removing the reassignment.',
        starterCode: `const PI = 3.14;\nPI = 3.15;\nconsole.log(PI);`,
        solution: `const PI = 3.14;\nconsole.log(PI);`,
        testCases: [{ input: '', expectedOutput: '3.14' }],
        hints: ['Constants cannot be reassigned.']
      },
      medium: {
        title: 'Block Scope',
        description: 'Fix the code using `{}` and `let` so that the second `console.log` prints the original value `10`.',
        starterCode: `let x = 10;\n// use a block here to shadow x\nlet x = 20;\nconsole.log(x); // outer x`,
        solution: `let x = 10;\n{\n  let x = 20;\n}\nconsole.log(x);`,
        testCases: [{ input: '', expectedOutput: '10' }],
        hints: ['Wrap the inner declaration in `{ }`.']
      },
      hard: {
        title: 'Hoisting Mystery',
        description: 'What will be logged? Fix the code so it logs "Hello" by moving the declaration.',
        starterCode: `console.log(msg);\nvar msg = "Hello";`,
        solution: `var msg = "Hello";\nconsole.log(msg);`,
        testCases: [{ input: '', expectedOutput: '"Hello"' }],
        hints: ['`var` is hoisted but initialized as `undefined`.']
      }
    },
    interviewQA: [
      {
        question: 'var vs let vs const?',
        answer: '`var`: Function-scoped, hoisted with undefined, can be redeclared. `let`: Block-scoped, TDZ, reassignable. `const`: Block-scoped, TDZ, not reassignable (immutable binding).'
      },
      {
        question: 'What is Hoisting?',
        answer: 'Moving declarations to the top. `var` is initialized to `undefined`. `let`/`const` are hoisted but uninitialized (TDZ). Function declarations are fully hoisted.'
      },
      {
        question: 'What is the TDZ?',
        answer: 'Temporal Dead Zone: The time between entering a scope and the actual declaration of a `let`/`const` variable. Accessing it throws a ReferenceError.'
      },
      {
        question: 'Can we modify a const object?',
        answer: 'Yes. `const` prevents reassignment of the variable identifier, but the object it points to is mutable (properties can be changed).'
      },
      {
        question: 'What is Variable Shadowing?',
        answer: 'When a variable in an inner scope has the same name as one in an outer scope, the inner one "shadows" (hides) the outer one.'
      },
      {
        question: 'Mock Interview: Var Loop Bug',
        answer: 'Interviewer: "Why does var cause bugs in loops?"\nYou: "Because var is function-scoped. In async callbacks, the loop finishes before the callback runs, so all callbacks see the final value of i. `let` is block-scoped, creating a new binding for each iteration."'
      }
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
      definition: 'JavaScript is a dynamically typed language, meaning variables can hold values of any type and can change types during runtime. There are 8 standard data types: 7 Primitives (String, Number, Boolean, Null, Undefined, Symbol, BigInt) which are immutable and passed by value, and Objects (including Arrays and Functions) which are mutable and passed by reference.',
      syntax: `// ========== PRIMITIVES (Immutable) ==========
let age = 25;           // Number
let name = "Alice";     // String
let isActive = true;    // Boolean
let notDefined;         // Undefined
let empty = null;       // Null
let uniqueId = Symbol("id"); // Symbol
let huge = 9007199254740991n; // BigInt

// ========== TYPE CHECKING ==========
console.log(typeof age); // "number"
console.log(typeof null); // "object" (Historical bug)
console.log(Array.isArray([])); // true

// ========== COERCION ==========
// Implicit
console.log("5" - 1); // 4 (converts "5" to number)
console.log("5" + 1); // "51" (converts 1 to string)

// Explicit
console.log(Number("123")); // 123
console.log(String(true)); // "true"`,
      subTopics: [
        {
          title: 'Primitive & Reference Types',
          definition: 'JavaScript has 7 primitive types (String, Number, Boolean, Null, Undefined, Symbol, BigInt) which are immutable and stored by value. Non-primitives (Objects, Arrays, Functions) are mutable and stored by reference.',
          syntax: `// Primitives (Immutable, Value)
let a = 10;
let b = a;
b = 20; // a remains 10

// Reference (Mutable, Reference)
let obj1 = { val: 10 };
let obj2 = obj1;
obj2.val = 20; // obj1.val is now 20 (same ref)`
        },
        {
          title: 'Type Coercion (Implicit vs Explicit)',
          definition: 'Type coercion is the automatic conversion of values from one data type to another. Implicit coercion happens automatically (e.g., in "1" + 2), while explicit coercion is done manually using functions like Number() or String().',
          syntax: `// Implicit
console.log(1 + "2"); // "12"
console.log("5" - 2); // 3

// Explicit
console.log(Number("5")); // 5`
        },
        {
          title: 'Truthy and Falsy Values',
          definition: 'A "falsy" value converts to false in a boolean context. There are exactly 6 falsy values: false, 0, "" (empty string), null, undefined, and NaN. All other values are "truthy".',
          syntax: `if ("") { /* unreached */ }
if ([]) { /* executed (truthy) */ }`
        },
        {
          title: 'Null vs Undefined vs NaN',
          definition: 'Undefined means a variable is declared but not assigned. Null is an assignment value representing "no value". NaN (Not-a-Number) represents an invalid calculation.',
          syntax: `let x; // undefined
let y = null; // null
let z = 0/0; // NaN`
        }
      ],
      keyPoints: [
        'Primitives (7 types): string, number, boolean, null, undefined, symbol, bigint',
        'Non-primitives (reference types): objects, arrays, functions, dates, etc.',
        'Primitives are immutable and compared by value; objects are mutable and compared by reference',
        'Primitives are passed by value (copy); objects are passed by reference (shared)',
        'typeof null returns "object" - this is a JavaScript bug that cannot be fixed',
        'typeof [] returns "object" - use Array.isArray() to check for arrays',
        'Implicit coercion happens automatically in operations (e.g., "5" + 2 = "52")',
        'Explicit conversion uses Number(), String(), Boolean(), parseInt(), parseFloat()',
        'Only 6 falsy values: false, 0, "", null, undefined, NaN - everything else is truthy',
        'NaN is the only value that is not equal to itself (NaN !== NaN)',
        'Use === (strict equality) instead of == (loose equality) to avoid coercion bugs',
        'Symbol creates unique identifiers; BigInt handles integers larger than 2^53 - 1',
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
        question: 'What is the output of `typeof null`?',
        type: 'multiple-choice',
        options: ['null', 'undefined', 'object', 'boolean'],
        correctAnswer: 'object',
        explanation: 'This is a long-standing quirk/bug in JavaScript where null is identified as an object.'
      },
      {
        id: 'q2',
        question: 'What is the result of `NaN === NaN`?',
        type: 'multiple-choice',
        options: ['true', 'false', 'undefined', 'Error'],
        correctAnswer: 'false',
        explanation: 'NaN is the only value in JavaScript that is not equal to itself. Use `isNaN()` or `Number.isNaN()` to check.'
      },
      {
        id: 'q3',
        question: 'Which is NOT a primitive type?',
        type: 'multiple-choice',
        options: ['String', 'Symbol', 'Array', 'BigInt'],
        correctAnswer: 'Array',
        explanation: 'Arrays are a type of Object (Reference Type).'
      },
      {
        id: 'q4',
        question: 'What does `typeof []` return?',
        type: 'multiple-choice',
        options: ['array', 'object', 'list', 'undefined'],
        correctAnswer: 'object',
        explanation: 'Arrays are technically special objects in JS.'
      }
    ],
    challenges: {
      easy: {
        title: 'Type Checker',
        description: 'Update the variable `type` using `typeof` to store the data type of `x`.',
        starterCode: `let x = 42;\nlet type;\n// your code here\nconsole.log(type);`,
        solution: `let x = 42;\nlet type = typeof x;\nconsole.log(type);`,
        testCases: [{ input: '', expectedOutput: '"number"' }],
        hints: ['Use `typeof x`.']
      },
      medium: {
        title: 'Array Fun',
        description: 'Create an array `list` with three numbers, then log the second element.',
        starterCode: `// create list\n// log second element`,
        solution: `let list = [10, 20, 30];\nconsole.log(list[1]);`,
        testCases: [{ input: '', expectedOutput: '20' }],
        hints: ['Arrays are zero-indexed.']
      },
      hard: {
        title: 'Object Nest',
        description: 'Add a property `city` with value "London" to the `user` object.',
        starterCode: `let user = { name: "Alice" };\n// add city\nconsole.log(user.city);`,
        solution: `let user = { name: "Alice" };\nuser.city = "London";\nconsole.log(user.city);`,
        testCases: [{ input: '', expectedOutput: '"London"' }],
        hints: ['Use `object.property = value`.']
      }
    },
    interviewQA: [
      {
        question: 'Primitive vs Reference Types?',
        answer: 'Primitives (string, number, boolean, etc.) are stored by value (immutable). Reference types (objects, arrays) are stored by reference (mutable address).'
      },
      {
        question: 'Why is typeof null "object"?',
        answer: 'It is a legacy bug from the first version of JS. Fixing it now would break existing sites.'
      },
      {
        question: '=== vs ==?',
        answer: '`===` (Strict Equality) checks both value and type. `==` (Loose Equality) performs type coercion (e.g., `5 == "5"` is true).'
      },
      {
        question: 'What is a Symbol?',
        answer: 'A unique and immutable primitive introduced in ES6, often used as object keys to avoid collision.'
      },
      {
        question: 'What is BigInt?',
        answer: 'A numeric type that can represent integers larger than `2^53 - 1`.'
      },
      {
        question: 'Mock Interview: Null vs Undefined',
        answer: 'Interviewer: "Difference between null and undefined?"\nYou: "Undefined means a variable has been declared but not assigned a value. Null is an assignment value that represents an intentional absence of any object value."'
      }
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
      definition: `Operators in JavaScript are symbols that perform operations on operands (values and variables). JavaScript provides several categories of operators: Arithmetic operators for mathematical calculations, Comparison operators for comparing values, Logical operators for boolean logic, Assignment operators for assigning values, and special operators like typeof, instanceof, and the ternary operator. Understanding operator precedence and associativity is crucial for writing correct expressions.

Conditional statements control the flow of program execution based on boolean conditions. The if statement executes code when a condition is true, if-else provides an alternative path, and if-else if-else handles multiple conditions. The ternary operator (? :) provides a concise way to write simple if-else statements in a single line. These are fundamental building blocks for creating dynamic, decision-making code.

The switch statement provides an efficient way to execute different code blocks based on the value of an expression. It's particularly useful when you have multiple specific values to check against, making code more readable than long if-else chains. Each case represents a possible value, and the break statement prevents fall-through to subsequent cases. The default case handles all values not explicitly matched.

Logical operators (&& for AND, || for OR, ! for NOT) are essential for combining multiple conditions and creating complex boolean expressions. They use short-circuit evaluation: && stops at the first false value, || stops at the first true value. This behavior is not only efficient but also enables patterns like default values (value || defaultValue) and conditional execution (condition && doSomething()).`,
      syntax: `// ========== ARITHMETIC OPERATORS ==========

let a = 10, b = 3;

console.log(a + b);  // 13 (Addition)
console.log(a - b);  // 7 (Subtraction)
console.log(a * b);  // 30 (Multiplication)
console.log(a / b);  // 3.333... (Division)
console.log(a % b);  // 1 (Modulo/Remainder)
console.log(a ** b); // 1000 (Exponentiation, ES2016)

// Increment and Decrement
let x = 5;
console.log(x++);    // 5 (post-increment, returns then increments)
console.log(x);      // 6
console.log(++x);    // 7 (pre-increment, increments then returns)
console.log(x--);    // 7 (post-decrement)
console.log(--x);    // 5 (pre-decrement)

// ========== COMPARISON OPERATORS ==========

console.log(5 == "5");   // true (loose equality, type coercion)
console.log(5 === "5");  // false (strict equality, no coercion)
console.log(5 != "5");   // false (loose inequality)
console.log(5 !== "5");  // true (strict inequality)

console.log(10 > 5);     // true (greater than)
console.log(10 < 5);     // false (less than)
console.log(10 >= 10);   // true (greater than or equal)
console.log(10 <= 5);    // false (less than or equal)

// ========== LOGICAL OPERATORS ==========

// AND (&&) - both must be true
console.log(true && true);    // true
console.log(true && false);   // false
console.log(false && true);   // false

// OR (||) - at least one must be true
console.log(true || false);   // true
console.log(false || false);  // false

// NOT (!) - inverts boolean
console.log(!true);           // false
console.log(!false);          // true
console.log(!!0);             // false (double negation for boolean conversion)

// Short-circuit evaluation
let result = null || "default";  // "default" (|| returns first truthy)
let value = "hello" && "world";  // "world" (&& returns last if all truthy)

// ========== ASSIGNMENT OPERATORS ==========

let num = 10;
num += 5;   // num = num + 5  → 15
num -= 3;   // num = num - 3  → 12
num *= 2;   // num = num * 2  → 24
num /= 4;   // num = num / 4  → 6
num %= 4;   // num = num % 4  → 2
num **= 3;  // num = num ** 3 → 8

// ========== IF STATEMENT ==========

let age = 18;

if (age >= 18) {
  console.log("Adult");
}

// if-else
if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}

// if-else if-else
let score = 85;

if (score >= 90) {
  console.log("A");
} else if (score >= 80) {
  console.log("B");
} else if (score >= 70) {
  console.log("C");
} else {
  console.log("F");
}

// ========== TERNARY OPERATOR ==========

let age2 = 20;
let status = age2 >= 18 ? "Adult" : "Minor";
console.log(status); // "Adult"

// Nested ternary (use sparingly)
let grade = score >= 90 ? "A" : score >= 80 ? "B" : "C";

// Ternary for conditional assignment
let message = isLoggedIn ? "Welcome back!" : "Please log in";

// ========== SWITCH STATEMENT ==========

let day = "Monday";

switch(day) {
  case "Monday":
    console.log("Start of work week");
    break;
  case "Friday":
    console.log("Almost weekend!");
    break;
  case "Saturday":
  case "Sunday":
    console.log("Weekend!");
    break;
  default:
    console.log("Midweek day");
}

// Switch with fall-through (intentional, no break)
let month = 2;
let days;

switch(month) {
  case 1: case 3: case 5: case 7: case 8: case 10: case 12:
    days = 31;
    break;
  case 4: case 6: case 9: case 11:
    days = 30;
    break;
  case 2:
    days = 28; // or 29 in leap year
    break;
  default:
    days = 0;
}

// ========== NULLISH COALESCING (??) ES2020 ==========

let userInput = null;
let defaultValue = userInput ?? "default"; // "default"

let zero = 0;
let result1 = zero || 100;  // 100 (|| treats 0 as falsy)
let result2 = zero ?? 100;  // 0 (?? only checks null/undefined)

// ========== OPTIONAL CHAINING (?.) ES2020 ==========

let user = { name: "John", address: { city: "NYC" } };

console.log(user?.address?.city);      // "NYC"
console.log(user?.contact?.phone);     // undefined (no error)
console.log(user?.getName?.());        // undefined (method doesn't exist)

// ========== TYPEOF OPERATOR ==========

console.log(typeof 42);           // "number"
console.log(typeof "hello");      // "string"
console.log(typeof true);         // "boolean"
console.log(typeof undefined);    // "undefined"
console.log(typeof null);         // "object" (quirk!)
console.log(typeof {});           // "object"
console.log(typeof []);           // "object"
console.log(typeof function(){}); // "function"`,
      subTopics: [
        {
          title: 'Arithmetic Operators',
          definition: 'Arithmetic operators perform mathematical calculations on numbers. Common operators include addition (+), subtraction (-), multiplication (*), division (/), modulus (%), and exponentiation (**).',
          syntax: `let sum = 10 + 5; // 15
let rem = 10 % 3; // 1 (remainder)
let power = 2 ** 3; // 8`
        },
        {
          title: 'Comparison Operators',
          definition: 'Comparison operators compare two values and return a boolean value (true or false). "Strict equality" (===) is preferred over "loose equality" (==) as it checks both value and data type, preventing unexpected type coercion.',
          syntax: `5 === "5"; // false (different types)
5 == "5"; // true (type coercion)
10 !== 5; // true`
        },
        {
          title: 'Logical Operators',
          definition: 'Logical operators (&&, ||, !) are used to combine multiple boolean expressions. They follow "short-circuit" evaluation: && stops at the first false value, and || stops at the first true value.',
          syntax: `const isAdult = age > 18 && hasID;
const name = inputName || "Guest";
const isClosed = !isOpen;`
        },
        {
          title: 'Conditional Statements (If-Else)',
          definition: 'The if-else statement executes a block of code only if a specified condition is true. If the condition is false, it can execute an alternative block (else) or check another condition (else if).',
          syntax: `if (score > 90) {
  grade = "A";
} else if (score > 80) {
  grade = "B";
} else {
  grade = "C";
}`
        },
        {
          title: 'Switch Statement',
          definition: 'The switch statement evaluates an expression and executes code associated with a matching case tag. It is an efficient alternative to multiple if-else checks when comparing a single variable against strict values.',
          syntax: `switch (role) {
  case "admin":
    grantAccess();
    break;
  case "user":
    showDashboard();
    break;
  default:
    showLogin();
}`
        },
        {
          title: 'Ternary Operator',
          definition: 'The ternary operator is the only JavaScript operator that takes three operands. It is frequently used as a concise shortcut for the if statement to assign values based on a condition.',
          syntax: `// condition ? exprIfTrue : exprIfFalse
const status = age >= 18 ? "Adult" : "Minor";`
        },
        {
          title: 'Nullish Coalescing (??)',
          definition: 'The nullish coalescing operator (??) is a logical operator that returns its right-hand side operand when its left-hand side operand is null or undefined, and otherwise returns its left-hand side operand. It is safer than || for default values involving 0 or empty strings.',
          syntax: `const count = 0;
const valid = count ?? 10; // 0 (keeps 0)
const valid2 = count || 10; // 10 (treats 0 as falsy)`
        }
      ],
      keyPoints: [
        'Arithmetic operators: +, -, *, /, % (modulo), ** (exponentiation)',
        'Use === (strict equality) instead of == to avoid type coercion bugs',
        'Logical operators use short-circuit evaluation: && stops at first false, || at first true',
        'Ternary operator (condition ? true : false) is concise for simple if-else',
        'switch statement is more readable than long if-else chains for multiple specific values',
        'Always use break in switch cases unless fall-through is intentional',
        'Increment/decrement: x++ (post) returns then changes, ++x (pre) changes then returns',
        'Assignment operators (+=, -=, *=, etc.) are shorthand for operation + assignment',
        'Nullish coalescing (??) only treats null/undefined as falsy, unlike ||',
        'Optional chaining (?.) safely accesses nested properties without errors',
        'typeof operator has quirks: typeof null is "object", typeof [] is "object"',
        'Operator precedence: ! > arithmetic > comparison > && > || > ternary > assignment',
      ],
    },
    examples: [
      {
        title: 'Short-Circuit Logic',
        code: `const user = null;
const name = user && user.name; // null (Safety check)
const defaultName = name || "Guest"; // "Guest" (Default value)`,
        explanation: '&& stops at false; || stops at true. This is commonly used for safety checks and defaults.',
        difficulty: 'Medium',
      },
      {
        title: 'Ternary Chaining',
        code: `const age = 20;
const category = age < 13 ? "Child" : 
                 age < 20 ? "Teen" : "Adult";`,
        explanation: 'Ternaries can be chained for multiple conditions, cleaner than nested if-else statements.',
        difficulty: 'Medium',
      },
      {
        title: 'Optional Chaining (?.)',
        code: `const user = {};
console.log(user?.address?.street); // undefined
// console.log(user.address.street); // Error!`,
        explanation: 'The ?. operator safely accesses nested properties even if a parent is null/undefined.',
        difficulty: 'Easy',
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is the output of `0 || "Hello"`?',
        type: 'multiple-choice',
        options: ['0', '"Hello"', 'true', 'false'],
        correctAnswer: '"Hello"',
        explanation: '0 is a falsy value, so the || operator moves to the second operand.'
      },
      {
        id: 'q2',
        question: 'What does `??` (Nullish Coalescing) check for?',
        type: 'multiple-choice',
        options: ['Any falsy value', 'Only null or undefined', 'Only null', 'Only undefined'],
        correctAnswer: 'Only null or undefined',
        explanation: 'Unlike ||, the ?? operator does not replace 0 or "" (empty string).'
      },
      {
        id: 'q3',
        question: 'What is the result of `true && "Yes"`?',
        type: 'multiple-choice',
        options: ['true', '"Yes"', 'false', 'undefined'],
        correctAnswer: '"Yes"',
        explanation: 'The && operator returns the last value if all previous values are truthy.'
      },
      {
        id: 'q4',
        question: 'Which operator has the highest precedence?',
        type: 'multiple-choice',
        options: ['||', '&&', '!', '='],
        correctAnswer: '!',
        explanation: 'Logical NOT (!) has higher precedence than AND (&&) or OR (||).'
      }
    ],
    challenges: {
      easy: {
        title: 'Basic Math',
        description: 'Update `result` with the product of `x` and `y`.',
        starterCode: `let x = 5;\nlet y = 4;\nlet result;\n// your code\nconsole.log(result);`,
        solution: `let x = 5;\nlet y = 4;\nlet result = x * y;\nconsole.log(result);`,
        testCases: [{ input: '', expectedOutput: '20' }],
        hints: ['Use the `*` operator.']
      },
      medium: {
        title: 'Truth Table',
        description: 'Update `isAdult` to `true` if `age` is 18 or older.',
        starterCode: `let age = 20;\nlet isAdult;\n// your code\nconsole.log(isAdult);`,
        solution: `let age = 20;\nlet isAdult = age >= 18;\nconsole.log(isAdult);`,
        testCases: [{ input: '', expectedOutput: 'true' }],
        hints: ['Use the `>=` operator.']
      },
      hard: {
        title: 'Nullish Check',
        description: 'Assign `fallback` to `name` only if `name` is null or undefined.',
        starterCode: `let name = null;\nlet fallback = "Guest";\nlet result;\n// your code\nconsole.log(result);`,
        solution: `let name = null;\nlet fallback = "Guest";\nlet result = name ?? fallback;\nconsole.log(result);`,
        testCases: [{ input: '', expectedOutput: '"Guest"' }],
        hints: ['Use the `??` operator.']
      }
    },
    interviewQA: [
      {
        question: 'Difference between `||` and `??`?',
        answer: '`||` (OR) checks for any falsy value (0, "", false, null, undefined). `??` (Nullish Coalescing) only checks for null or undefined. Use `??` when 0 or "" are valid values.'
      },
      {
        question: 'What is Short-Circuit Evaluation?',
        answer: 'It means the evaluation stops as soon as the result is determined. `false && ...` stops at false. `true || ...` stops at true. Useful for guards: `user && user.name`.'
      },
      {
        question: 'What are the Falsy values?',
        answer: 'false, 0, "" (empty string), null, undefined, NaN. Everything else is truthy.'
      },
      {
        question: 'Explain Optional Chaining `?.`',
        answer: 'It simplifies accessing nested properties. `a?.b` returns undefined if `a` is null/undefined, instead of throwing an error.'
      },
      {
        question: 'Mock Interview: Operator Precedence',
        answer: 'Interviewer: "What prints: `true || false && false`?"\nYou: "It prints true. AND (&&) has higher precedence than OR (||), so it evaluates `false && false` (false) first, then `true || false` (true)."'
      }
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
      definition: `Loops are fundamental control structures that repeat a block of code. JavaScript offers standard loops (for, while, do-while) and modern iteration protocols (for...of, for...in).

The "for" loop is the most versatile for counting iterations. "while" is ideal for unknown iteration counts that depend on a condition. "do-while" guarantees at least one run.

"for...of" (ES6) is the preferred way to iterate over iterable objects (Arrays, Strings, Sets, Maps), giving you the values directly. "for...in" loops over enumerable properties (keys) of an object and should generally be avoided for Arrays due to order instability and prototype leakage.`,
      syntax: `// Standard For
for (let i = 0; i < 5; i++) {
  console.log(i);
}

// For...of (Array values)
const arr = [10, 20];
for (const val of arr) {
  console.log(val); // 10, 20
}

// For...in (Object keys)
const obj = { a: 1, b: 2 };
for (const key in obj) {
  console.log(key, obj[key]); // "a" 1, "b" 2
}`,
      subTopics: [
        {
          title: 'Standard Loops',
          definition: '"for" loops use a counter. "while" loops check a condition before running. "do-while" loops run once, then check.',
          syntax: `for(let i=0; i<3; i++) {}
while(condition) {}
do {} while(condition);`
        },
        {
          title: 'For...of (Iterables)',
          definition: 'Iterates over values of Arrays, Strings, Sets, Maps. It does NOT work on plain Objects (unless they have a custom iterator).',
          syntax: `for (const char of "hello") { ... } // h, e, l, l, o`
        },
        {
          title: 'Control Flow: Break/Continue',
          definition: '"break" exits the loop instantly. "continue" skips the rest of the current iteration and jumps to the next one.',
          syntax: `if (val === "skip") continue;
if (val === "stop") break;`
        }
      ],
      keyPoints: [
        'Use `for` when you know the number of iterations',
        'Use `while` when the stop condition is dynamic',
        'Use `for...of` for arrays and strings (cleaner syntax)',
        'Use `for...in` for objects (iterates keys)',
        'Beware of infinite loops (ensure condition eventually becomes false)',
        'Use `break` to exit early, `continue` to skip step',
        'Array methods like `.forEach()`, `.map()` are often preferred over loops in modern JS',
        'Labeled loops allow you to break out of nested loops',
      ],
    },
    examples: [
      {
        title: 'Breaking a Loop',
        code: `const targets = [1, 5, 10, 15];
let found = false;
for (const t of targets) {
  if (t === 10) {
    found = true;
    break; // Stop looking!
  }
}`,
        explanation: 'Using `break` avoids unnecessary processing once the goal is met.',
        difficulty: 'Easy',
      },
      {
        title: 'Skipping with Continue',
        code: `for (let i = 0; i < 5; i++) {
  if (i % 2 === 0) continue; // Skip evens
  console.log(i); // 1, 3
}`,
        explanation: '`continue` immediately jumps to the next iteration.',
        difficulty: 'Easy',
      },
      {
        title: 'Nested Loop Break (Label)',
        code: `outer: for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (i === 1 && j === 1) break outer;
  }
}`,
        explanation: 'Labels allow you to break out of multiple levels of nested loops.',
        difficulty: 'Hard',
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which loop is best for iterating over an Array\'s values?',
        type: 'multiple-choice',
        options: ['for...in', 'for...of', 'while', 'do-while'],
        correctAnswer: 'for...of',
        explanation: '`for...of` gives you the values directly (`item`), whereas `for...in` gives indices (`"0"`, `"1"`).',
      },
      {
        id: 'q2',
        question: 'What happens if you use `break` inside a loop?',
        type: 'multiple-choice',
        options: ['It skips the current iteration', 'It exits the loop completely', 'It pauses execution', 'It restarts the loop'],
        correctAnswer: 'It exits the loop completely',
        explanation: '`break` terminates the loop immediately.',
      },
      {
        id: 'q3',
        question: 'Can you use `forEach` on a String?',
        type: 'multiple-choice',
        options: ['Yes', 'No', 'Only if converted to array', 'Yes but strictly'],
        correctAnswer: 'Only if converted to array',
        explanation: 'Strings are iterables but do not have the `.forEach` method directly. You must use `Array.from(str).forEach(...)` or `for...of`.',
      }
    ],
    challenges: {
      easy: {
        title: 'Even Check',
        description: 'Update `result` to "even" if `num` is divisible by 2, else "odd".',
        starterCode: `let num = 10;\nlet result;\n// your if/else here\nconsole.log(result);`,
        solution: `let num = 10;\nlet result;\nif (num % 2 === 0) result = "even";\nelse result = "odd";\nconsole.log(result);`,
        testCases: [{ input: '', expectedOutput: '"even"' }],
        hints: ['Use the `%` operator and an `if` statement.']
      },
      medium: {
        title: 'Loop Sum',
        description: 'Calculate the sum of numbers from 1 to 5 using a `for` loop.',
        starterCode: `let sum = 0;\n// your loop here\nconsole.log(sum);`,
        solution: `let sum = 0;\nfor (let i = 1; i <= 5; i++) {\n  sum += i;\n}\nconsole.log(sum);`,
        testCases: [{ input: '', expectedOutput: '15' }],
        hints: ['Use `for (let i = 1; i <= 5; i++)`.']
      },
      hard: {
        title: 'Skip Odds',
        description: 'Log and sum all even numbers between 1 and 10.',
        starterCode: `let total = 0;\n// for loop with if inside\nconsole.log(total);`,
        solution: `let total = 0;\nfor (let i = 1; i <= 10; i++) {\n  if (i % 2 === 0) total += i;\n}\nconsole.log(total);`,
        testCases: [{ input: '', expectedOutput: '30' }],
        hints: ['Check `i % 2 === 0` inside the loop.']
      }
    },
    interviewQA: [
      {
        question: 'Why should you avoid `for...in` loops on Arrays?',
        answer: '1. It iterates over **keys** (indexes), not values. 2. The order is not guaranteed. 3. It iterates over ALL enumerable properties, including those inherited from the prototype chain, which can cause unexpected bugs.',
      },
      {
        question: 'What is the difference between `break` and `continue`?',
        answer: '`break` completely aborts the loop execution. `continue` stops the current iteration only and jumps to the start of the next iteration (increment/condition check).',
      },
      {
        question: 'How do you break out of a `.forEach()` loop?',
        answer: 'You cannot naturally break a `.forEach()` loop. If you need to stop early, use a regular `for`, `for...of`, or `.some()/.every()` loop instead. Throwing an exception is a hacky workaround but generally discouraged.',
      }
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
      definition: `Functions are one of the fundamental building blocks in JavaScript. A function is a reusable block of code designed to perform a particular task. Functions allow you to organize code into logical units, avoid repetition, and create modular, maintainable programs. JavaScript provides multiple ways to define functions, each with its own characteristics and use cases.

There are three main ways to create functions in JavaScript: Function Declarations (traditional named functions), Function Expressions (functions assigned to variables), and Arrow Functions (ES6 concise syntax). Function declarations are hoisted, meaning they can be called before they appear in the code. Function expressions are not hoisted and must be defined before use. Arrow functions provide a shorter syntax and have lexical 'this' binding, making them ideal for callbacks and functional programming.

Parameters are variables listed in the function definition, while arguments are the actual values passed to the function when it's called. ES6 introduced default parameters, allowing you to specify default values for parameters if no argument is provided. Rest parameters (...args) allow functions to accept an indefinite number of arguments as an array. The spread operator can be used to pass array elements as individual arguments.

Function scope creates a new scope for variables declared inside the function. Variables declared with var, let, or const inside a function are not accessible outside it. Functions can access variables from their outer scope (closure), which is a powerful feature for creating private variables and factory functions. Understanding scope, closures, and the 'this' keyword is essential for mastering JavaScript functions.`,
      syntax: `// ========== FUNCTION DECLARATION ==========

// Basic function declaration
function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet("Alice")); // "Hello, Alice!"

// Function with multiple parameters
function add(a, b) {
  return a + b;
}

// Function declarations are hoisted
console.log(multiply(5, 3)); // 15 (works before declaration)

function multiply(x, y) {
  return x * y;
}

// ========== FUNCTION EXPRESSION ==========

// Anonymous function expression
const subtract = function(a, b) {
  return a - b;
};

console.log(subtract(10, 3)); // 7

// Named function expression (useful for recursion and debugging)
const factorial = function fact(n) {
  if (n <= 1) return 1;
  return n * fact(n - 1);
};

console.log(factorial(5)); // 120

// Function expressions are NOT hoisted
// divide(10, 2); // TypeError: divide is not a function
const divide = function(a, b) {
  return a / b;
};

// ========== ARROW FUNCTIONS (ES6) ==========

// Basic arrow function
const square = (x) => {
  return x * x;
};

// Concise arrow function (implicit return)
const cube = x => x * x * x;

// Multiple parameters
const sum = (a, b) => a + b;

// No parameters
const getRandom = () => Math.random();

// Returning object literal (wrap in parentheses)
const makePerson = (name, age) => ({ name, age });

// Arrow function with multiple statements
const processNumber = (num) => {
  const doubled = num * 2;
  const squared = doubled * doubled;
  return squared;
};

// ========== DEFAULT PARAMETERS (ES6) ==========

// Default parameter values
function greetUser(name = "Guest", greeting = "Hello") {
  return \`\${greeting}, \${name}!\`;
}

console.log(greetUser()); // "Hello, Guest!"
console.log(greetUser("Bob")); // "Hello, Bob!"
console.log(greetUser("Alice", "Hi")); // "Hi, Alice!"

// Default parameters with expressions
function createArray(length = 5, fill = 0) {
  return new Array(length).fill(fill);
}

// Default parameters can reference earlier parameters
function calculatePrice(price, tax = price * 0.1) {
  return price + tax;
}

// ========== REST PARAMETERS (ES6) ==========

// Collect remaining arguments into an array
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3)); // 6
console.log(sum(1, 2, 3, 4, 5)); // 15

// Rest parameter with other parameters
function introduce(greeting, ...names) {
  return \`\${greeting} \${names.join(", ")}!\`;
}

console.log(introduce("Hello", "Alice", "Bob", "Charlie"));
// "Hello Alice, Bob, Charlie!"

// ========== SPREAD OPERATOR WITH FUNCTIONS ==========

// Spread array elements as arguments
const numbers = [5, 10, 15];
console.log(Math.max(...numbers)); // 15

function multiply(a, b, c) {
  return a * b * c;
}

const values = [2, 3, 4];
console.log(multiply(...values)); // 24

// ========== RETURN STATEMENT ==========

// Explicit return
function double(x) {
  return x * 2;
}

// Early return for validation
function divide(a, b) {
  if (b === 0) {
    return "Cannot divide by zero";
  }
  return a / b;
}

// No return (returns undefined)
function logMessage(msg) {
  console.log(msg);
  // implicitly returns undefined
}

// ========== FUNCTION SCOPE ==========

// Variables inside function are not accessible outside
function myFunction() {
  let localVar = "I'm local";
  console.log(localVar); // Works
}

// console.log(localVar); // ReferenceError

// Functions can access outer scope variables
let globalVar = "I'm global";

function accessGlobal() {
  console.log(globalVar); // Works
}

// ========== CLOSURES ==========

// Function remembers its outer scope
function createCounter() {
  let count = 0; // Private variable
  
  return function() {
    count++;
    return count;
  };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

// Factory function using closures
function createMultiplier(multiplier) {
  return function(number) {
    return number * multiplier;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15

// ========== THIS KEYWORD ==========

// Regular function: 'this' depends on how it's called
function regularFunction() {
  console.log(this);
}

// Arrow function: 'this' is lexically bound
const arrowFunction = () => {
  console.log(this);
};

const person = {
  name: "John",
  
  // Regular function method
  greet: function() {
    console.log(\`Hello, I'm \${this.name}\`);
  },
  
  // Arrow function (this refers to outer scope)
  greetArrow: () => {
    console.log(\`Hello, I'm \${this.name}\`); // 'this' is NOT person
  }
};

// ========== IIFE (Immediately Invoked Function Expression) ==========

// Execute function immediately
(function() {
  console.log("I run immediately!");
})();

// IIFE with parameters
(function(name) {
  console.log(\`Hello, \${name}!\`);
})("World");

// Arrow IIFE
(() => {
  console.log("Arrow IIFE");
})();

// ========== CALLBACK FUNCTIONS ==========

// Function passed as argument to another function
function processArray(arr, callback) {
  const result = [];
  for (let item of arr) {
    result.push(callback(item));
  }
  return result;
}

const numbers = [1, 2, 3, 4];
const doubled = processArray(numbers, x => x * 2);
console.log(doubled); // [2, 4, 6, 8]

// ========== HIGHER-ORDER FUNCTIONS ==========

// Function that returns a function
function createGreeter(greeting) {
  return function(name) {
    return \`\${greeting}, \${name}!\`;
  };
}

const sayHello = createGreeter("Hello");
const sayHi = createGreeter("Hi");

console.log(sayHello("Alice")); // "Hello, Alice!"
console.log(sayHi("Bob")); // "Hi, Bob!"`,
      subTopics: [
        {
          title: 'Declaration vs Expression',
          definition: 'Function declarations (function name() {}) are hoisted to the top of their scope, allowing them to be called before definition. Function expressions (const name = function() {}) are not hoisted and must be defined before use.',
          syntax: `greet(); // Works
function greet() {}

// sayHi(); // Error
const sayHi = function() {};`
        },
        {
          title: 'Arrow Functions (ES6)',
          definition: 'Arrow functions (=>) provide a concise syntax and lexically bind "this" (inherit "this" from the surrounding scope). They are always anonymous and cannot be used as constructors.',
          syntax: `// Concise
const add = (a, b) => a + b;

// Lexical 'this'
const obj = {
  val: 10,
  method: function() {
    setTimeout(() => console.log(this.val), 100);
  }
}`
        },
        {
          title: 'Parameters (Default, Rest, Spread)',
          definition: 'Default parameters allow initializing named parameters with default values. Rest parameters (...args) collect infinite arguments into an array. The Spread operator (...) expands an array into individual arguments.',
          syntax: `function f(x = 1, ...args) {
  console.log(x, args);
}
f(undefined, 2, 3); // 1, [2, 3]`
        },
        {
          title: 'Closures & Scope',
          definition: 'A closure is a function that remembers and accesses variables from its outer scope even after that scope has finished executing. This enables data encapsulation and factory functions.',
          syntax: `function outer() {
  let count = 0;
  return () => ++count;
}
const counter = outer();
counter(); // 1`
        }
      ],
      keyPoints: [
        'Function declarations are hoisted; function expressions and arrow functions are not',
        'Arrow functions have concise syntax and lexical "this" binding (inherit from parent scope)',
        'Use arrow functions for callbacks and when you need lexical "this"',
        'Default parameters (ES6) provide fallback values when arguments are undefined',
        'Rest parameters (...args) collect remaining arguments into an array',
        'Spread operator (...) expands array elements as individual function arguments',
        'Functions create their own scope; variables inside are not accessible outside',
        'Closures allow functions to remember and access their outer scope variables',
        'Return statement sends a value back to caller; without it, function returns undefined',
        'IIFE (Immediately Invoked Function Expression) executes immediately after definition',
        'Callback functions are passed as arguments to other functions',
        'Higher-order functions take functions as arguments or return functions',
      ],
    },
    examples: [
      {
        title: 'Closure Counter',
        code: `function createCounter() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
}
const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2`,
        explanation: 'The inner function "remembers" the environment (scope) in which it was created, preserving `count`.',
        difficulty: 'Medium',
      },
      {
        title: 'IIFE (Immediate Execution)',
        code: `(function(name) {
  console.log("Hello " + name);
})("World");`,
        explanation: 'IIFEs are executed immediately after they are defined, often used to create a private scope.',
        difficulty: 'Easy',
      },
      {
        title: 'Rest Parameters',
        code: `function sum(...args) {
  return args.reduce((total, num) => total + num, 0);
}
console.log(sum(1, 2, 3, 4)); // 10`,
        explanation: 'The rest syntax (...) collects all remaining arguments into an array.',
        difficulty: 'Easy',
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is the main difference between Arrow function and Regular function regarding `this`?',
        type: 'multiple-choice',
        options: ['Arrow functions have lexical `this`', 'Regular functions have lexical `this`', 'They are the same', 'Arrow functions cannot use `this`'],
        correctAnswer: 'Arrow functions have lexical `this`',
        explanation: 'Arrow functions inherit `this` from the surrounding scope, whereas regular functions bind `this` based on how they are called.'
      },
      {
        id: 'q2',
        question: 'What is an IIFE?',
        type: 'multiple-choice',
        options: ['Internal Infinite Function Execution', 'Immediately Invoked Function Expression', 'International Interface for Events', 'Invalid If-Else'],
        correctAnswer: 'Immediately Invoked Function Expression',
        explanation: 'It is a function that runs as soon as it is defined, often used to create a private scope.'
      },
      {
        id: 'q3',
        question: 'What happens if you do not return a value from a function?',
        type: 'multiple-choice',
        options: ['It returns null', 'It returns 0', 'It returns undefined', 'It throws an error'],
        correctAnswer: 'It returns undefined',
        explanation: 'In JavaScript, functions without an explicit return statement return `undefined` by default.'
      },
      {
        id: 'q4',
        question: 'Which syntax allows collecting "rest" usage arguments?',
        type: 'multiple-choice',
        options: ['...args', 'args...', '&args', '$args'],
        correctAnswer: '...args',
        explanation: 'The rest parameter syntax (...) collects all remaining arguments into an array.'
      }
    ],
    challenges: {
      easy: {
        title: 'Default Parameters',
        description: 'Create a function `greet(name = "Guest")` that returns "Hello [name]".',
        starterCode: `function greet(name) {\n  // your code\n}`,
        solution: `function greet(name = "Guest") {\n  return "Hello " + name;\n}`,
        testCases: [{ input: 'greet()', expectedOutput: '"Hello Guest"' }],
        hints: ['Use the `name = "Guest"` syntax in parameters.']
      },
      medium: {
        title: 'Curried Adder',
        description: 'Write a curried function `add(a)(b)` that returns their sum.',
        starterCode: `function add(a) {\n  // your code\n}`,
        solution: `function add(a) {\n  return function(b) {\n    return a + b;\n  };\n}`,
        testCases: [{ input: 'add(5)(10)', expectedOutput: '15' }],
        hints: ['The outer function returns another function.']
      },
      hard: {
        title: 'Memoize Function',
        description: 'Implement a simple `memoize(fn)` helper that caches results of a function.',
        starterCode: `function memoize(fn) {\n  const cache = {};\n  return function(...args) {\n    const key = JSON.stringify(args);\n    if (cache[key]) return cache[key];\n    return cache[key] = fn(...args);\n  };\n}`,
        solution: `function memoize(fn) {\n  const cache = {};\n  return function(...args) {\n    const key = JSON.stringify(args);\n    if (cache[key]) return cache[key];\n    return cache[key] = fn(...args);\n  };\n}`,
        testCases: [{ input: 'let c=0; const f=memoize(x=>++c); f(1); f(1); c', expectedOutput: '1' }],
        hints: ['Use an object to store results keyed by stringified arguments.']
      }
    },
    interviewQA: [
      {
        question: 'What is the difference between Function Declaration and Function Expression?',
        answer: 'Declarations (`function x(){}`) are hoisted (can be used before definition). Expressions (`const x = function(){}`) are not hoisted and are part of the variable (like `var`, `let`, `const`) behavior.'
      },
      {
        question: 'What is an "Arrow Function"?',
        answer: 'A concise syntax for writing functions introduced in ES6. Key features: simpler syntax, implicit return for single expressions, and lexical `this` binding (does not have its own `this`).'
      },
      {
        question: 'What is a "Callback Function"?',
        answer: 'A function passed into another function as an argument, which is then invoked inside the outer function to complete some kind of routine or action.'
      },
      {
        question: 'Explain "Default Parameters".',
        answer: 'ES6 allows default values for parameters if no value or `undefined` is passed. Example: `function(a = 1) {}`.'
      },
      {
        question: 'Can Arrow Functions be used as Constructors?',
        answer: 'No. Arrow functions do not have a `prototype` property and cannot be used with `new`. Doing so throws a TypeError.'
      },
      {
        question: 'Mock Interview: Explain `this` in Arrow Functions',
        answer: 'Interviewer: "How does `this` behave in an arrow function?"\nYou: "It behaves lexically, meaning it captures the value of `this` from the enclosing context where the arrow function was defined, rather than where it is called. This solves issues with callbacks losing context."'
      }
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
      definition: `An array is an ordered collection of values, indexed starting from 0. Arrays in JavaScript are dynamic, meaning they can grow or shrink in size and can hold any combination of data types (numbers, strings, objects, etc.).

Arrays come with a rich set of built-in methods. Some methods **mutate** (change) the original array, such as \`push\`, \`pop\`, \`shift\`, \`unshift\`, \`splice\`, \`sort\`, and \`reverse\`.

Other methods are **non-mutating** and return a new array or value, such as \`slice\`, \`concat\`, \`join\`, \`indexOf\`, and includes. Understanding the difference between mutating and non-mutating methods is critical for avoiding side-effect bugs, especially in libraries like React.`,
      syntax: `// Creation
const fruits = ["Apple", "Banana"];

// Access
const first = fruits[0]; // "Apple"
const last = fruits.at(-1); // "Banana"

// Mutation
fruits.push("Cherry"); // Adds to end
fruits.pop(); // Removes from end
fruits.splice(1, 1, "Orange"); // Replaces index 1 with "Orange"

// Non-Mutation (Copying)
const copy = fruits.slice(); // Shallow copy
const combined = fruits.concat(["Grape"]); // Merge`,
      subTopics: [
        {
          title: 'Creating & Accessing',
          definition: 'Arrays are zero-indexed, ordered collections of values. They are dynamic objects that can hold mixed types. Created via literal `[]` (preferred) or `new Array()`.',
          syntax: `const arr = ["a", "b", "c"];
console.log(arr[0]); // "a"
console.log(arr.at(-1)); // "c" (ES2022)`
        },
        {
          title: 'Mutating Methods (Push, Pop, Splice)',
          definition: 'Mutating methods change the original array. `push/pop` add/remove from end. `shift/unshift` add/remove from start. `splice` adds/removes/replaces elements at any index.',
          syntax: `const arr = [1, 2];
arr.push(3); // [1, 2, 3]
arr.splice(1, 1); // Removes 1 element at index 1 -> [1, 3]`
        },
        {
          title: 'Non-Mutating Methods (Slice, Concat)',
          definition: 'Non-mutating methods return a new array without changing the original. `slice` returns a shallow copy of a portion. `concat` merges arrays.',
          syntax: `const arr = [1, 2, 3];
const sub = arr.slice(0, 2); // [1, 2]
console.log(arr); // [1, 2, 3]`
        },
        {
          title: 'Iteration (ForEach, Map, Filter)',
          definition: '`forEach` executes a callback for side effects. `map` transforms elements into a new array. `filter` selects elements into a new array based on a condition.',
          syntax: `[1, 2, 3].forEach(n => console.log(n));
const doubled = [1, 2, 3].map(n => n * 2);
const evens = [1, 2, 3].filter(n => n % 2 === 0);`
        }
      ],
      keyPoints: [
        'Arrays are zero-indexed and can contain mixed types',
        '`push`/`pop` affect the BACK of the array (Fast O(1))',
        '`shift`/`unshift` affect the FRONT of the array (Slow O(n) due to re-indexing)',
        '`splice(start, deleteCount, items)` is the versatile swiss-army knife for mutation',
        '`slice(start, end)` copies a portion of the array (Non-mutating)',
        '`Array.isArray(val)` is the safest check (better than `typeof`)',
        'Arrays are reference types - copying `arr1 = arr2` copies the reference, not the data',
        'Use `[...arr]` or `arr.slice()` to create a shallow copy',
      ],
    },
    examples: [
      {
        title: 'Queue Implementation (FIFO)',
        code: `const queue = [];
queue.push(1); // Enqueue
queue.push(2);
const item = queue.shift(); // Dequeue
console.log(item); // 1
console.log(queue); // [2]`,
        explanation: 'Using `push` and `shift` together creates a First-In-First-Out queue.',
        difficulty: 'Medium',
      },
      {
        title: 'Safe Copying with Spread',
        code: `const original = [1, 2, 3];
const copy = [...original];
copy.push(4);
console.log(original); // [1, 2, 3] (Unaffected)
console.log(copy); // [1, 2, 3, 4]`,
        explanation: 'Always copy arrays before mutating if you need to preserve the original state.',
        difficulty: 'Easy',
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which method returns a NEW array?',
        type: 'multiple-choice',
        options: ['push', 'pop', 'slice', 'splice'],
        correctAnswer: 'slice',
        explanation: '`slice` returns a shallow copy of a portion of an array. The others mutate the original array.'
      },
      {
        id: 'q2',
        question: 'What does `pop()` return?',
        type: 'multiple-choice',
        options: ['The new length', 'The removed element', 'The array itself', 'undefined'],
        correctAnswer: 'The removed element',
        explanation: '`pop()` removes the last element and returns it. `push()` returns the new length.'
      },
      {
        id: 'q3',
        question: 'How do you check if a value is an Array?',
        type: 'multiple-choice',
        options: ['typeof value === "array"', 'value.isArray()', 'Array.isArray(value)', 'value instanceof Array'],
        correctAnswer: 'Array.isArray(value)',
        explanation: '`Array.isArray()` is the most reliable way. `typeof` returns "object". `instanceof` can fail across iframes.'
      },
      {
        id: 'q4',
        question: 'What is the index of the first element?',
        type: 'multiple-choice',
        options: ['0', '1', '-1', 'undefined'],
        correctAnswer: '0',
        explanation: 'JavaScript arrays are zero-indexed.'
      }
    ],
    challenges: {
      easy: {
        title: 'Array Sum',
        description: 'Write a function `sumArray(arr)` that returns the sum of all elements in an array.',
        starterCode: `function sumArray(arr) {\n  // your code\n}`,
        solution: `function sumArray(arr) {\n  return arr.reduce((acc, n) => acc + n, 0);\n}`,
        testCases: [{ input: 'sumArray([1, 2, 3])', expectedOutput: '6' }],
        hints: ['Use the `.reduce()` method.']
      },
      medium: {
        title: 'Remove Duplicates',
        description: 'Write a function `removeDups(arr)` that returns an array with duplicates removed.',
        starterCode: `function removeDups(arr) {\n  // your code\n}`,
        solution: `function removeDups(arr) {\n  return [...new Set(arr)];\n}`,
        testCases: [{ input: 'removeDups([1, 1, 2]).join(",")', expectedOutput: '"1,2"' }],
        hints: ['Use the `Set` object.']
      },
      hard: {
        title: 'Flatten Array',
        description: 'Write a function `flatten(arr)` that flattens a nested array (one level deep).',
        starterCode: `function flatten(arr) {\n  // your code\n}`,
        solution: `function flatten(arr) {\n  return arr.flat();\n}`,
        testCases: [{ input: 'flatten([1, [2, 3]]).join(",")', expectedOutput: '"1,2,3"' }],
        hints: ['Use the `.flat()` method.']
      }
    },
    interviewQA: [
      {
        question: 'Difference between `slice` and `splice`?',
        answer: '`slice(start, end)` is non-mutating (returns a copy). `splice(start, count, items)` is mutating (modifies original array).'
      },
      {
        question: 'Map vs Filter vs Reduce?',
        answer: '`map` transforms every element. `filter` selects a subset of elements. `reduce` accumulates all elements into a single value.'
      },
      {
        question: 'What is the Time Complexity of `unshift`?',
        answer: 'O(n) - Linear time. Because it adds an element to the BEGINNING, every other index must be shifted by one.'
      },
      {
        question: 'How to empty an array?',
        answer: '`arr.length = 0` clears it in-place. `arr = []` reassigns the reference (original array stays in memory if referenced elsewhere).'
      },
      {
        question: 'Mock Interview: Why usage of `for...in` on arrays is bad?',
        answer: 'Interviewer: "Why avoid `for...in` for arrays?"\nYou: "It iterates over ALL enumerable properties, including prototype methods if added. Also, the order of iteration is not guaranteed. Use `for...of` or `forEach` instead."'
      }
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
      definition: `Array iteration methods are higher-order functions that enable functional programming patterns in JavaScript. These methods (map, filter, reduce, forEach, some, every, find) provide declarative ways to process arrays without explicit loops. They make code more readable, maintainable, and less error-prone compared to traditional for loops. Understanding these methods is essential for modern JavaScript development.

The map() method transforms each element of an array and returns a new array of the same length. The filter() method creates a new array containing only elements that pass a test. The reduce() method is the most powerful - it can transform an array into any data type (number, string, object, or even another array) by accumulating values. These three methods form the foundation of functional array processing.

The find() and findIndex() methods locate elements in an array based on a condition, returning the first match. The some() method checks if at least one element passes a test, while every() checks if all elements pass. The forEach() method executes a function for each element but doesn't return anything - it's used for side effects like logging or DOM manipulation.

Chaining these methods together creates powerful data transformation pipelines. For example, you can filter an array, then map the results, then reduce to a single value - all in one readable expression. Modern JavaScript developers prefer these methods over traditional loops because they clearly express intent, reduce bugs from manual index management, and enable a more functional programming style.`,
      syntax: `// ========== MAP() - TRANSFORM ELEMENTS ==========

// Basic transformation
let numbers = [1, 2, 3, 4, 5];
let doubled = numbers.map(n => n * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

// Transform objects
let users = [
  {firstName: "John", lastName: "Doe"},
  {firstName: "Jane", lastName: "Smith"}
];
let fullNames = users.map(user => \`\${user.firstName} \${user.lastName}\`);
// ["John Doe", "Jane Smith"]

// Extract property
let products = [
  {name: "Phone", price: 500},
  {name: "Laptop", price: 1200}
];
let prices = products.map(p => p.price); // [500, 1200]

// Map with index
let letters = ["a", "b", "c"];
let indexed = letters.map((letter, index) => \`\${index}: \${letter}\`);
// ["0: a", "1: b", "2: c"]

// Convert strings to numbers
let strNumbers = ["1", "2", "3"];
let nums = strNumbers.map(Number); // [1, 2, 3]
// Or: strNumbers.map(str => parseInt(str))

// Complex transformation
let orders = [
  {id: 1, items: 3, price: 10},
  {id: 2, items: 2, price: 15}
];
let totals = orders.map(order => ({
  id: order.id,
  total: order.items * order.price
}));
// [{id: 1, total: 30}, {id: 2, total: 30}]

// ========== FILTER() - SELECT ELEMENTS ==========

// Basic filtering
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evens = numbers.filter(n => n % 2 === 0);
// [2, 4, 6, 8, 10]

let greaterThan5 = numbers.filter(n => n > 5);
// [6, 7, 8, 9, 10]

// Filter objects
let products = [
  {name: "Phone", price: 500, inStock: true},
  {name: "Laptop", price: 1200, inStock: false},
  {name: "Mouse", price: 20, inStock: true}
];

let available = products.filter(p => p.inStock);
// [{name: "Phone", ...}, {name: "Mouse", ...}]

let expensive = products.filter(p => p.price > 100);
// [{name: "Phone", ...}, {name: "Laptop", ...}]

// Multiple conditions
let affordableInStock = products.filter(p => 
  p.price < 1000 && p.inStock
);

// Filter with index
let arr = [10, 20, 30, 40, 50];
let everyOther = arr.filter((val, index) => index % 2 === 0);
// [10, 30, 50]

// Remove falsy values
let mixed = [0, 1, false, 2, "", 3, null, undefined, 4];
let truthy = mixed.filter(Boolean);
// [1, 2, 3, 4]

// Remove duplicates (using filter + indexOf)
let numbers = [1, 2, 2, 3, 4, 4, 5];
let unique = numbers.filter((val, index, arr) => 
  arr.indexOf(val) === index
);
// [1, 2, 3, 4, 5]

// ========== REDUCE() - ACCUMULATE VALUES ==========

// Sum array
let numbers = [1, 2, 3, 4, 5];
let sum = numbers.reduce((acc, curr) => acc + curr, 0);
// 15

// Product of array
let product = numbers.reduce((acc, curr) => acc * curr, 1);
// 120

// Find maximum
let max = numbers.reduce((acc, curr) => 
  curr > acc ? curr : acc
);
// 5

// Count occurrences
let fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];
let count = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});
// {apple: 3, banana: 2, orange: 1}

// Group by property
let people = [
  {name: "John", age: 30, city: "NYC"},
  {name: "Jane", age: 25, city: "LA"},
  {name: "Bob", age: 30, city: "NYC"}
];

let byAge = people.reduce((acc, person) => {
  let age = person.age;
  if (!acc[age]) acc[age] = [];
  acc[age].push(person);
  return acc;
}, {});
// {25: [{name: "Jane", ...}], 30: [{name: "John", ...}, {name: "Bob", ...}]}

// Flatten array of arrays
let nested = [[1, 2], [3, 4], [5, 6]];
let flat = nested.reduce((acc, curr) => acc.concat(curr), []);
// [1, 2, 3, 4, 5, 6]

// Calculate total from objects
let orders = [
  {id: 1, amount: 10},
  {id: 2, amount: 20},
  {id: 3, amount: 15}
];
let total = orders.reduce((sum, order) => sum + order.amount, 0);
// 45

// Build object from array
let users = [
  {id: 1, name: "John"},
  {id: 2, name: "Jane"}
];
let usersById = users.reduce((acc, user) => {
  acc[user.id] = user;
  return acc;
}, {});
// {1: {id: 1, name: "John"}, 2: {id: 2, name: "Jane"}}

// Reverse string using reduce
let str = "hello";
let reversed = str.split("").reduce((acc, char) => char + acc, "");
// "olleh"

// ========== FOREACH() - SIDE EFFECTS ==========

// Basic iteration
let numbers = [1, 2, 3, 4, 5];
numbers.forEach(num => {
  console.log(num * 2);
});

// With index
let fruits = ["apple", "banana", "cherry"];
fruits.forEach((fruit, index) => {
  console.log(\`\${index + 1}. \${fruit}\`);
});
// 1. apple
// 2. banana
// 3. cherry

// Modify external variable (side effect)
let sum = 0;
numbers.forEach(num => {
  sum += num;
});
console.log(sum); // 15

// DOM manipulation example
let items = ["Item 1", "Item 2", "Item 3"];
items.forEach(item => {
  // document.body.innerHTML += \`<p>\${item}</p>\`;
  console.log(\`Adding: \${item}\`);
});

// Note: forEach returns undefined, cannot be chained
let result = numbers.forEach(n => n * 2);
console.log(result); // undefined

// ========== FIND() & FINDINDEX() ==========

// find() - Returns first matching element
let numbers = [5, 12, 8, 130, 44];
let found = numbers.find(n => n > 10);
console.log(found); // 12

let users = [
  {id: 1, name: "John"},
  {id: 2, name: "Jane"},
  {id: 3, name: "Bob"}
];
let user = users.find(u => u.id === 2);
// {id: 2, name: "Jane"}

let notFound = numbers.find(n => n > 200);
console.log(notFound); // undefined

// findIndex() - Returns index of first match
let index = numbers.findIndex(n => n > 10);
console.log(index); // 1

let userIndex = users.findIndex(u => u.name === "Bob");
console.log(userIndex); // 2

let notFoundIndex = numbers.findIndex(n => n > 200);
console.log(notFoundIndex); // -1

// findLast() & findLastIndex() (ES2023)
let lastFound = numbers.findLast(n => n > 10);
console.log(lastFound); // 44

let lastIndex = numbers.findLastIndex(n => n > 10);
console.log(lastIndex); // 4

// ========== SOME() & EVERY() ==========

// some() - At least one element passes test
let numbers = [1, 2, 3, 4, 5];
let hasEven = numbers.some(n => n % 2 === 0);
console.log(hasEven); // true

let hasNegative = numbers.some(n => n < 0);
console.log(hasNegative); // false

let users = [
  {name: "John", age: 30},
  {name: "Jane", age: 17},
  {name: "Bob", age: 25}
];
let hasMinor = users.some(u => u.age < 18);
console.log(hasMinor); // true

// every() - All elements pass test
let allPositive = numbers.every(n => n > 0);
console.log(allPositive); // true

let allEven = numbers.every(n => n % 2 === 0);
console.log(allEven); // false

let allAdults = users.every(u => u.age >= 18);
console.log(allAdults); // false

// ========== METHOD CHAINING ==========

// Filter then map
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let result = numbers
  .filter(n => n % 2 === 0)  // [2, 4, 6, 8, 10]
  .map(n => n * n);           // [4, 16, 36, 64, 100]

// Complex pipeline
let products = [
  {name: "Phone", price: 500, category: "Electronics"},
  {name: "Laptop", price: 1200, category: "Electronics"},
  {name: "Shirt", price: 30, category: "Clothing"},
  {name: "Shoes", price: 80, category: "Clothing"}
];

let expensiveElectronics = products
  .filter(p => p.category === "Electronics")
  .filter(p => p.price > 600)
  .map(p => p.name);
// ["Laptop"]

// Filter, map, reduce pipeline
let totalExpensivePrice = products
  .filter(p => p.price > 50)
  .map(p => p.price)
  .reduce((sum, price) => sum + price, 0);
// 1780

// ========== PRACTICAL PATTERNS ==========

// Get unique values
let numbers = [1, 2, 2, 3, 4, 4, 5];
let unique = numbers.filter((val, index, arr) => 
  arr.indexOf(val) === index
);
// [1, 2, 3, 4, 5]

// Or using Set
let unique2 = [...new Set(numbers)];

// Partition array
let numbers = [1, 2, 3, 4, 5, 6];
let partitioned = numbers.reduce((acc, num) => {
  if (num % 2 === 0) {
    acc.evens.push(num);
  } else {
    acc.odds.push(num);
  }
  return acc;
}, {evens: [], odds: []});
// {evens: [2, 4, 6], odds: [1, 3, 5]}

// Average calculation
let scores = [85, 90, 78, 92, 88];
let average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
// 86.6

// Deep clone and modify
let users = [{name: "John", age: 30}];
let updated = users.map(user => ({...user, age: user.age + 1}));

// Conditional mapping
let numbers = [1, 2, 3, 4, 5];
let result = numbers.map(n => n % 2 === 0 ? n * 2 : n);
// [1, 4, 3, 8, 5]`,
      subTopics: [
        {
          title: 'Map (Transformation)',
          definition: '`map()` creates a NEW array by applying a callback function to every element in the calling array. It creates a 1-to-1 mapping and does not mutate the original array.',
          syntax: `const doubled = [1, 2, 3].map(n => n * 2);
// [2, 4, 6]`
        },
        {
          title: 'Filter (Selection)',
          definition: '`filter()` creates a NEW array with all elements that pass the test implemented by the provided callback function. If no elements pass, it returns an empty array.',
          syntax: `const evens = [1, 2, 3, 4].filter(n => n % 2 === 0);
// [2, 4]`
        },
        {
          title: 'Reduce (Accumulation)',
          definition: '`reduce()` executes a reducer function on each element of the array, resulting in a single output value. It takes an accumulator and the current element as arguments.',
          syntax: `const sum = [1, 2, 3].reduce((acc, curr) => acc + curr, 0);
// 6`
        },
        {
          title: 'ForEach (Side Effects)',
          definition: '`forEach()` executes a provided function once for each array element. It returns `undefined` and is used for side effects (like logging or DOM updates), not transformation.',
          syntax: `[1, 2, 3].forEach(n => console.log(n));`
        },
        {
          title: 'Find & FindIndex',
          definition: '`find()` returns the FIRST element that satisfies the provided testing function. `findIndex()` returns the index of that element. If no match is found, they return `undefined` and `-1` respectively.',
          syntax: `const found = [5, 12, 8].find(n => n > 10); // 12
const idx = [5, 12, 8].findIndex(n => n > 10); // 1`
        },
        {
          title: 'Some & Every',
          definition: '`some()` tests whether AT LEAST ONE element passes the test. `every()` tests whether ALL elements pass the test. Both return a boolean value.',
          syntax: `[1, 2, 3].some(n => n > 2); // true
[1, 2, 3].every(n => n > 0); // true`
        },
        {
          title: 'Chaining Methods',
          definition: 'Refers to connecting multiple array methods in a single statement. This is possible because methods like `map` and `filter` return a new array, allowing another method to be called on the result immediately.',
          syntax: `[1, 2, 3, 4]
  .filter(n => n % 2 === 0)
  .map(n => n * n); // [4, 16]`
        }
      ],
      keyPoints: [
        'map() always returns new array with same length as original',
        'filter() returns new array with 0 to n elements that pass the test',
        'reduce() is most versatile - can return any data type (number, object, array, string)',
        'forEach() returns undefined and is used only for side effects (logging, DOM updates)',
        'find() returns first matching element or undefined; findIndex() returns index or -1',
        'some() returns true if at least one element passes test; every() requires all to pass',
        'All these methods do NOT modify the original array (non-mutating)',
        'Arrow functions make these methods concise: arr.map(x => x * 2)',
        'Methods can be chained: arr.filter().map().reduce()',
        'Use map for transformation, filter for selection, reduce for accumulation',
        'Prefer these methods over for loops for clarity and functional programming style',
        'These methods skip empty slots in sparse arrays',
      ],
    },
    examples: [
      {
        title: 'Chaining Methods',
        code: `const products = [
  { name: 'Laptop', price: 1000, inStock: true },
  { name: 'Phone', price: 500, inStock: false },
  { name: 'Tablet', price: 300, inStock: true }
];

const affordableItems = products
  .filter(item => item.inStock) // Select in-stock
  .map(item => item.name);      // Extract names

console.log(affordableItems); // ["Laptop", "Tablet"]`,
        explanation: 'Chaining \`filter\` and \`map\` allows you to select and transform data in a single, readable pass.',
        difficulty: 'Easy'
      },
      {
        title: 'Reduce to Object',
        code: `const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' }
];

const userMap = users.reduce((acc, user) => {
  acc[user.id] = user;
  return acc;
}, {});

console.log(userMap[2]); // { id: 2, name: 'Bob' }`,
        explanation: 'Using \`reduce\`, you can transform an array into an object (dictionary) for O(1) lookup access.',
        difficulty: 'Medium'
      },
      {
        title: 'Find First Match',
        code: `const scores = [45, 60, 85, 30, 95];
const firstPassing = scores.find(score => score >= 50);
console.log(firstPassing); // 60`,
        explanation: '\`find\` returns the *first* element that matches the condition, stopping early (unlike \`filter\`).',
        difficulty: 'Easy'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What does \`map()\` return?',
        type: 'multiple-choice',
        options: [
          'A new array of the same length',
          'A new array with filtered items',
          'A single value',
          'Undefined'
        ],
        correctAnswer: 'A new array of the same length',
        explanation: '\`map\` creates a 1-to-1 transformation, returning a new array with the same number of elements as the original.'
      },
      {
        id: 'q2',
        question: 'Which method is used for side effects (like logging)?',
        type: 'multiple-choice',
        options: ['map', 'filter', 'reduce', 'forEach'],
        correctAnswer: 'forEach',
        explanation: '\`forEach\` executes a function for each element but returns \`undefined\`, making it suitable for side effects rather than data transformation.'
      },
      {
        id: 'q3',
        question: 'What is the initial value of the accumulator in \`reduce\` if not provided?',
        type: 'multiple-choice',
        options: [
          '0',
          'undefined',
          'The first element of the array',
          'An empty object'
        ],
        correctAnswer: 'The first element of the array',
        explanation: 'If no initial value is supplied, \`reduce\` uses the first element of the array as the initial accumulator and starts iteration from the second element.'
      }
    ],
    challenges: {
      easy: {
        title: 'Find Max',
        description: 'Find the largest number in an array.',
        starterCode: `function findMax(arr) {\n  // your code\n}`,
        solution: `function findMax(arr) {\n  return Math.max(...arr);\n}`,
        testCases: [{ input: 'findMax([1, 5, 2])', expectedOutput: '5' }],
        hints: ['Use `Math.max()` with the spread operator.']
      },
      medium: {
        title: 'Sort Numbers',
        description: 'Sort an array of numbers in ascending order.',
        starterCode: `function sortNum(arr) {\n  // your code\n}`,
        solution: `function sortNum(arr) {\n  return arr.sort((a, b) => a - b);\n}`,
        testCases: [{ input: 'sortNum([10, 5, 20]).join(",")', expectedOutput: '"5,10,20"' }],
        hints: ['The default `.sort()` is alphabetical; use a comparison function.']
      },
      hard: {
        title: 'Map Polyfill',
        description: 'Implement a custom version of `Array.prototype.map`.',
        starterCode: `Array.prototype.myMap = function(callback) {\n  // your code\n};`,
        solution: `Array.prototype.myMap = function(callback) {\n  const res = [];\n  for (let i = 0; i < this.length; i++) {\n    res.push(callback(this[i], i, this));\n  }\n  return res;\n};`,
        testCases: [{ input: '[1, 2].myMap(x => x * 2).join(",")', expectedOutput: '"2,4"' }],
        hints: ['Iterate over `this` and push the callback results to a new array.']
      }
    },
    interviewQA: [
      {
        question: 'Explain the arguments passed to the \`reduce\` callback.',
        answer: 'The reducer function receives four arguments: 1. Accumulator (accumulated value), 2. Current Value (element being processed), 3. Current Index, and 4. Source Array.'
      },
      {
        question: 'Can you stop or break a \`forEach\` loop?',
        answer: 'No, \`forEach\` cannot be stopped or broken (except by throwing an exception). If you need to break early, use a simple \`for\` loop, \`for...of\`, or the \`some()\`/\`every()\` methods.'
      },
      {
        question: 'What is the difference between \`find\` and \`filter\`?',
        answer: '\`filter\` returns a NEW ARRAY containing ALL matching elements. \`find\` returns the SINGLE VALUE of the FIRST match and stops iterating immediately.'
      }
    ]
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
      definition: `Strings are sequences of characters used to represent text in JavaScript. Strings are immutable (cannot be changed after creation) and can be created using single quotes, double quotes, or backticks (template literals). JavaScript provides extensive string methods for searching, extracting, modifying, and transforming text. Understanding strings is crucial as they're one of the most commonly used data types in programming.

Sorting arrays is a fundamental operation that arranges elements in a specific order. JavaScript's sort() method converts elements to strings by default and sorts them lexicographically (alphabetically), which can cause unexpected results with numbers. For numeric sorting, you must provide a compare function. Sorting objects by properties requires custom compare functions that access the specific property to sort by.

The relationship between strings and arrays is important - strings can be converted to arrays using split(), and arrays can be joined into strings using join(). This conversion enables powerful text processing techniques like reversing strings, counting character occurrences, and manipulating words. Many string operations are easier to perform after converting to an array.

String methods fall into several categories: accessing characters (charAt, at, charCodeAt), searching (indexOf, includes, startsWith, endsWith), extracting (slice, substring, substr), modifying (replace, replaceAll, trim, padStart, padEnd), and case conversion (toUpperCase, toLowerCase). Mastering these methods is essential for text processing, data validation, and solving common programming challenges.`,
      syntax: `// ========== STRING CREATION ==========

// Using single quotes
let str1 = 'Hello';

// Using double quotes
let str2 = "World";

// Using template literals (backticks) - supports interpolation
let name = "John";
let greeting = \`Hello, \${name}!\`; // "Hello, John!"

// Multi-line strings with template literals
let multiLine = \`Line 1
Line 2
Line 3\`;

// String constructor (creates String object, not recommended)
let str3 = new String("Hello");
console.log(typeof str3); // "object"

// String from other types
let str4 = String(123); // "123"
let str5 = (123).toString(); // "123"

// ========== ACCESSING CHARACTERS ==========

let str = "Hello World";

// charAt() - Get character at index
console.log(str.charAt(0)); // "H"
console.log(str.charAt(6)); // "W"
console.log(str.charAt(100)); // "" (empty string if out of bounds)

// Bracket notation [] - Access by index
console.log(str[0]); // "H"
console.log(str[6]); // "W"
console.log(str[100]); // undefined (if out of bounds)

// at() - Supports negative indices (ES2022)
console.log(str.at(0)); // "H"
console.log(str.at(-1)); // "d" (last character)
console.log(str.at(-2)); // "l" (second to last)

// charCodeAt() - Get Unicode value
console.log(str.charCodeAt(0)); // 72 (Unicode for 'H')

// ========== SEARCHING & FINDING ==========

let text = "The quick brown fox jumps over the lazy dog";

// indexOf() - Find first occurrence
console.log(text.indexOf("quick")); // 4
console.log(text.indexOf("fox")); // 16
console.log(text.indexOf("cat")); // -1 (not found)
console.log(text.indexOf("the")); // 31 (case-sensitive)

// lastIndexOf() - Find last occurrence
let str = "Hello World, Hello Universe";
console.log(str.lastIndexOf("Hello")); // 13

// includes() - Check if substring exists (ES6)
console.log(text.includes("fox")); // true
console.log(text.includes("cat")); // false
console.log(text.includes("Fox")); // false (case-sensitive)

// startsWith() - Check if starts with substring (ES6)
console.log(text.startsWith("The")); // true
console.log(text.startsWith("quick")); // false
console.log(text.startsWith("quick", 4)); // true (from index 4)

// endsWith() - Check if ends with substring (ES6)
console.log(text.endsWith("dog")); // true
console.log(text.endsWith("lazy")); // false
console.log(text.endsWith("lazy", 44)); // true (first 44 chars)

// search() - Search using regex
let str = "Hello World 123";
console.log(str.search(/\d+/)); // 12 (finds digits)
console.log(str.search(/xyz/)); // -1 (not found)

// match() - Match against regex
let str = "The price is $50 and $30";
let matches = str.match(/\\$\\d+/g);
console.log(matches); // ["$50", "$30"]

// ========== EXTRACTING PARTS ==========

let str = "Hello World";

// slice() - Extract part (supports negative indices)
console.log(str.slice(0, 5)); // "Hello"
console.log(str.slice(6)); // "World"
console.log(str.slice(-5)); // "World" (last 5 chars)
console.log(str.slice(-5, -1)); // "Worl"

// substring() - Extract between indices (no negative support)
console.log(str.substring(0, 5)); // "Hello"
console.log(str.substring(6)); // "World"
console.log(str.substring(6, 11)); // "World"

// substr() - Extract from index with length (DEPRECATED)
console.log(str.substr(6, 5)); // "World"

// split() - Split into array
let sentence = "The quick brown fox";
let words = sentence.split(" ");
console.log(words); // ["The", "quick", "brown", "fox"]

// Split into characters
let chars = "hello".split("");
console.log(chars); // ["h", "e", "l", "l", "o"]

// Split with limit
let limited = "a-b-c-d-e".split("-", 3);
console.log(limited); // ["a", "b", "c"]

// Split by regex
let text = "apple,banana;cherry:date";
let fruits = text.split(/[,;:]/);
console.log(fruits); // ["apple", "banana", "cherry", "date"]

// ========== MODIFYING STRINGS ==========

// concat() - Concatenate strings
let str1 = "Hello";
let str2 = "World";
let result = str1.concat(" ", str2);
console.log(result); // "Hello World"

// repeat() - Repeat string n times (ES6)
console.log("Ha".repeat(3)); // "HaHaHa"
console.log("*".repeat(5)); // "*****"

// replace() - Replace first occurrence
let str = "Hello World, Hello Universe";
let newStr = str.replace("Hello", "Hi");
console.log(newStr); // "Hi World, Hello Universe"

// Replace with regex (case-insensitive)
let str2 = str.replace(/hello/i, "Hi");
console.log(str2); // "Hi World, Hello Universe"

// replaceAll() - Replace all occurrences (ES2021)
let str3 = str.replaceAll("Hello", "Hi");
console.log(str3); // "Hi World, Hi Universe"

// With regex and global flag
let str4 = str.replace(/Hello/g, "Hi");
console.log(str4); // "Hi World, Hi Universe"

// padStart() - Pad from start (ES2017)
console.log("5".padStart(3, "0")); // "005"
console.log("7".padStart(2, "0")); // "07"
let time = "9";
console.log(time.padStart(2, "0")); // "09"

// padEnd() - Pad from end (ES2017)
console.log("5".padEnd(3, "0")); // "500"
console.log("Hello".padEnd(10, ".")); // "Hello....."

// trim() - Remove whitespace from both ends
let str = "  Hello World  ";
console.log(str.trim()); // "Hello World"

// trimStart() / trimLeft() - Remove from start
console.log(str.trimStart()); // "Hello World  "

// trimEnd() / trimRight() - Remove from end
console.log(str.trimEnd()); // "  Hello World"

// ========== CASE CONVERSION ==========

let str = "Hello World";

// toUpperCase() - Convert to uppercase
console.log(str.toUpperCase()); // "HELLO WORLD"

// toLowerCase() - Convert to lowercase
console.log(str.toLowerCase()); // "hello world"

// toLocaleUpperCase() - Locale-aware uppercase
let turkish = "istanbul";
console.log(turkish.toLocaleUpperCase("tr-TR")); // "İSTANBUL"

// toLocaleLowerCase() - Locale-aware lowercase
let str2 = "ISTANBUL";
console.log(str2.toLocaleLowerCase("tr-TR")); // "istanbul"

// ========== STRING PROPERTIES ==========

let str = "Hello";
console.log(str.length); // 5

let emoji = "😀";
console.log(emoji.length); // 2 (emoji takes 2 code units)

// ========== ARRAY SORTING ==========

// Default sort (lexicographical/alphabetical)
let fruits = ["banana", "apple", "cherry", "date"];
fruits.sort();
console.log(fruits); // ["apple", "banana", "cherry", "date"]

// WRONG: Sorting numbers without compare function
let numbers = [10, 5, 40, 25, 1000, 1];
numbers.sort();
console.log(numbers); // [1, 10, 1000, 25, 40, 5] - WRONG!

// CORRECT: Numeric sort ascending
numbers.sort((a, b) => a - b);
console.log(numbers); // [1, 5, 10, 25, 40, 1000]

// Numeric sort descending
numbers.sort((a, b) => b - a);
console.log(numbers); // [1000, 40, 25, 10, 5, 1]

// Sort strings case-insensitively
let words = ["Zebra", "apple", "Banana"];
words.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
console.log(words); // ["apple", "Banana", "Zebra"]

// Sort objects by property
let users = [
  {name: "John", age: 30},
  {name: "Jane", age: 25},
  {name: "Bob", age: 35}
];

// Sort by age ascending
users.sort((a, b) => a.age - b.age);

// Sort by name alphabetically
users.sort((a, b) => a.name.localeCompare(b.name));

// Sort by multiple criteria
let products = [
  {name: "Phone", price: 500, rating: 4.5},
  {name: "Laptop", price: 1200, rating: 4.8},
  {name: "Mouse", price: 20, rating: 4.2}
];

// Sort by rating (desc), then price (asc)
products.sort((a, b) => {
  if (b.rating !== a.rating) {
    return b.rating - a.rating; // Higher rating first
  }
  return a.price - b.price; // Lower price first if ratings equal
});

// reverse() - Reverse array in place
let arr = [1, 2, 3, 4, 5];
arr.reverse();
console.log(arr); // [5, 4, 3, 2, 1]

// ========== COMMON STRING PATTERNS ==========

// Reverse a string
let str = "hello";
let reversed = str.split("").reverse().join("");
console.log(reversed); // "olleh"

// Check palindrome
function isPalindrome(str) {
  let cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  let reversed = cleaned.split("").reverse().join("");
  return cleaned === reversed;
}
console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("A man a plan a canal Panama")); // true

// Count character occurrences
function countChar(str, char) {
  return str.split(char).length - 1;
}
console.log(countChar("hello", "l")); // 2

// Or using reduce
function countChar2(str, char) {
  return str.split("").reduce((count, c) => 
    c === char ? count + 1 : count, 0
  );
}

// Capitalize first letter
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
console.log(capitalize("hello")); // "Hello"

// Title case (capitalize each word)
function titleCase(str) {
  return str.split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}
console.log(titleCase("hello world from javascript")); 
// "Hello World From Javascript"

// Remove duplicates from string
function removeDuplicates(str) {
  return [...new Set(str)].join("");
}
console.log(removeDuplicates("hello")); // "helo"

// Count word occurrences
function countWords(text) {
  return text.split(/\\s+/).reduce((count, word) => {
    count[word] = (count[word] || 0) + 1;
    return count;
  }, {});
}

// Truncate string
function truncate(str, maxLength) {
  return str.length > maxLength 
    ? str.slice(0, maxLength) + "..." 
    : str;
}
console.log(truncate("Hello World", 8)); // "Hello Wo..."

// Check if string contains only digits
function isNumeric(str) {
  return /^\\d+$/.test(str);
}
console.log(isNumeric("12345")); // true
console.log(isNumeric("123a5")); // false

// Extract numbers from string
let text = "Price is $50 and quantity is 10";
let numbers = text.match(/\\d+/g);
console.log(numbers); // ["50", "10"]`,
      keyPoints: [
        'Strings are immutable - all string methods return new strings, never modify original',
        'Template literals (backticks) support interpolation with ${} and multi-line strings',
        'charAt() returns empty string for out of bounds; bracket notation returns undefined',
        'at() method (ES2022) supports negative indices: str.at(-1) gets last character',
        'indexOf() returns -1 if not found; includes() returns boolean (more readable)',
        'slice() supports negative indices; substring() does not',
        'split() converts string to array; join() converts array to string',
        'replace() replaces first occurrence; replaceAll() replaces all (ES2021)',
        'sort() modifies original array and uses lexicographical (string) sort by default',
        'For numeric sort, MUST use compare function: arr.sort((a, b) => a - b)',
        'String length property counts UTF-16 code units (emojis may count as 2)',
        'Use localeCompare() for proper alphabetical sorting with special characters',
      ],
      subTopics: [
        {
          title: 'String Immutability',
          definition: 'Strings in JavaScript are immutable, meaning they cannot be changed after they are created. All string methods return a new string rather than modifying the original one.',
          syntax: `let str = "Hello";
str[0] = "h"; // No effect
let newStr = str.toUpperCase(); // "HELLO"`
        },
        {
          title: 'Common Methods (Split, Join, Replace)',
          definition: '`split` divides a string into an array. `join` concatenates array elements into a string. `replace` swaps the first match (or all matches with `replaceAll`) with a replacement string.',
          syntax: `const words = "a,b,c".split(",");
const str = words.join("-"); // "a-b-c"
"hello".replace("l", "w"); // "hewlo"`
        },
        {
          title: 'Searching (IndexOf, Includes, StartsWith)',
          definition: '`indexOf` returns the position of the first occurrence (-1 if missing). `includes` returns a boolean if found. `startsWith`/`endsWith` check the boundaries of the string.',
          syntax: `"hello".indexOf("e"); // 1
"hello".includes("el"); // true
"hello".startsWith("he"); // true`
        },
        {
          title: 'Extracting (Slice vs Substring)',
          definition: 'Both extraction methods return a part of the string. `slice` allows negative indices (counting from the end), while `substring` treats negative values as 0.',
          syntax: `"hello".slice(-1); // "o"
"hello".substring(1, 3); // "el"`
        },
        {
          title: 'Array Sorting (Sort Method)',
          definition: '`sort()` sorts elements in place and converts elements to strings by default. To sort numbers correctly, a compare function `(a, b) => a - b` must be provided.',
          syntax: `// Alphabetic (Default)
["b", "a"].sort(); // ["a", "b"]

// Numeric
[10, 2].sort(); // [10, 2] (String "10" < "2")
[10, 2].sort((a,b) => a-b); // [2, 10]`
        }
      ],
    },
    examples: [
      {
        title: 'Safe Numeric Sort',
        code: `const prices = [100, 5, 25, 10];

// Wrong: String sort
// prices.sort(); // [10, 100, 25, 5]

// Correct: Numeric sort
prices.sort((a, b) => a - b);
console.log(prices); // [5, 10, 25, 100]

// Descending
prices.sort((a, b) => b - a);`,
        explanation: 'Always provide a comparator function \`(a, b) => a - b\` when sorting numbers, otherwise JS converts them to strings first.',
        difficulty: 'Easy'
      },
      {
        title: 'Check Anagrams',
        code: `function areAnagrams(str1, str2) {
  const clean = str => str.toLowerCase().split('').sort().join('');
  return clean(str1) === clean(str2);
}

console.log(areAnagrams("Listen", "Silent")); // true
console.log(areAnagrams("Hello", "World")); // false`,
        explanation: 'Sorting the characters of both strings makes it easy to compare if they contain the exact same letters.',
        difficulty: 'Medium'
      },
      {
        title: 'Title Case Converter',
        code: `function toTitleCase(sentence) {
  return sentence
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

console.log(toTitleCase("the quick brown fox"));
// "The Quick Brown Fox"`,
        explanation: 'Combining \`split\`, \`map\`, and \`join\` is a powerful pattern for string transformation.',
        difficulty: 'Medium'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is the default behavior of \`sort()\` without a comparator?',
        type: 'multiple-choice',
        options: [
          'Sorts numbers numerically',
          'Sorts based on element size',
          'Converts to strings and sorts alphabetically',
          'Does nothing'
        ],
        correctAnswer: 'Converts to strings and sorts alphabetically',
        explanation: 'By default, elements are converted to strings, causing "10" to come before "2".'
      },
      {
        id: 'q2',
        question: 'Which method supports negative indices to access characters from the end?',
        type: 'multiple-choice',
        options: ['charAt()', 'indexOf()', 'at()', 'substring()'],
        correctAnswer: 'at()',
        explanation: '\`at(-1)\` returns the last character. \`charAt()\` does not support negative indices.'
      },
      {
        id: 'q3',
        question: 'Does \`replace()\` modify the original string?',
        type: 'multiple-choice',
        options: ['Yes', 'No', 'Only if it finds a match', 'Only in strict mode'],
        correctAnswer: 'No',
        explanation: 'Strings are immutable in JavaScript. \`replace()\` returns a NEW string with the changes.'
      }
    ],
    challenges: {
      easy: {
        title: 'Reverse String',
        description: 'Write a function `rev(str)` that reverses a string.',
        starterCode: `function rev(str) {\n  // your code\n}`,
        solution: `function rev(str) {\n  return str.split("").reverse().join("");\n}`,
        testCases: [{ input: 'rev("abc")', expectedOutput: '"cba"' }],
        hints: ['Split the string into an array, reverse it, then join back.']
      },
      medium: {
        title: 'Char Frequency',
        description: 'Count the frequency of each character in a string and return an object.',
        starterCode: `function freq(str) {\n  // your code\n}`,
        solution: `function freq(str) {\n  const res = {};\n  for (let char of str) {\n    res[char] = (res[char] || 0) + 1;\n  }\n  return res;\n}`,
        testCases: [{ input: 'freq("aabbc")["a"]', expectedOutput: '2' }],
        hints: ['Loop through the string and update counts in an object.']
      },
      hard: {
        title: 'String Compression',
        description: 'Compress a string like "aabbbc" to "a2b3c1".',
        starterCode: `function compress(str) {\n  // your code\n}`,
        solution: `function compress(str) {\n  let res = "", count = 1;\n  for (let i = 0; i < str.length; i++) {\n    if (str[i] === str[i+1]) count++;\n    else { res += str[i] + count; count = 1; }\n  }\n  return res;\n}`,
        testCases: [{ input: 'compress("aaabb")', expectedOutput: '"a3b2"' }],
        hints: ['Compare current character with next; increment count if same.']
      }
    },
    interviewQA: [
      {
        question: 'Why are strings called "immutable" in JavaScript?',
        answer: 'Once a string is created, it cannot be changed. Methods like `toUpperCase` or `replace` do not alter the original string in memory; they create and return a completely new string.'
      },
      {
        question: 'What is the time complexity of `sort()` in V8 (Chrome/Node)?',
        answer: 'V8 uses Timsort (a hybrid of Merge Sort and Insertion Sort), which has a time complexity of O(n log n).'
      },
      {
        question: 'How do you reverse a string efficiently?',
        answer: 'The built-in way is `str.split("").reverse().join("")`. For very large strings, a manual loop might be more memory efficient to avoid creating intermediate arrays, though string concatenation in loops can also be costly.'
      }
    ]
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
      subTopics: [
        {
          title: 'Array Destructuring',
          definition: 'A syntax to unpack values from arrays into distinct variables. Values are assigned by position.',
          syntax: `const [a, b] = [10, 20];
const [first, ...rest] = [1, 2, 3]; // rest is [2, 3]`
        },
        {
          title: 'Object Destructuring',
          definition: 'A syntax to unpack properties from objects into variables. Variables must match property names unless aliased.',
          syntax: `const { name, age } = { name: "John", age: 30 };
// Aliasing
const { name: userName } = { name: "John" };`
        },
        {
          title: 'Default Values',
          definition: 'You can assign a default value to a variable during destructuring. It is used if the unpacked value is `undefined`.',
          syntax: `const [x = 1] = []; // x is 1
const { role = "guest" } = { name: "Alice" };`
        },
        {
          title: 'Swapping Variables',
          definition: 'Destructuring allows swapping the values of two variables in a single line without a temporary variable.',
          syntax: `let a = 1, b = 2;
[a, b] = [b, a]; // a is 2, b is 1`
        }
      ],
    },
    examples: [
      {
        title: 'Nested Destructuring',
        code: `const user = {
  id: 1,
  info: {
    name: 'Alice',
    address: { city: 'Wonderland' }
  }
};

const { info: { name, address: { city } } } = user;
console.log(name, city); // "Alice", "Wonderland"`,
        explanation: 'You can unpack deeply nested properties in a single statement by matching the object structure.',
        difficulty: 'Medium'
      },
      {
        title: 'Function Parameter Destructuring',
        code: `function createUser({ name, age, role = 'user' }) {
  return \`User \${name} is \${age} years old and is a \${role}.\`;
}

console.log(createUser({ name: 'Bob', age: 25 }));
// "User Bob is 25 years old and is a user."`,
        explanation: 'Destructuring in function parameters allows for named arguments and cleaner default values.',
        difficulty: 'Easy'
      },
      {
        title: 'Swapping Variables',
        code: `let a = "First";
let b = "Second";

[a, b] = [b, a];

console.log(a); // "Second"
console.log(b); // "First"`,
        explanation: 'Array destructuring provides a concise way to swap variables without a temporary variable.',
        difficulty: 'Easy'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'How do you rename a variable during object destructuring?',
        type: 'multiple-choice',
        options: ['{ name as userName }', '{ name: userName }', '{ name -> userName }', '{ name = userName }'],
        correctAnswer: '{ name: userName }',
        explanation: 'The colon syntax `{ original: newName }` is used for aliasing to a new variable name.'
      },
      {
        id: 'q2',
        question: 'What happens if you destructure a property that does not exist?',
        type: 'multiple-choice',
        options: ['It throws an error', 'It is assigned null', 'It is assigned undefined', 'It skips the assignment'],
        correctAnswer: 'It is assigned undefined',
        explanation: 'Missing properties result in `undefined` unless a default value is provided.'
      },
      {
        id: 'q3',
        question: 'Can you use destructuring with the function return value?',
        type: 'multiple-choice',
        options: ['Yes, if it returns an object or array', 'No, only on variables', 'Only for arrays', 'Only for objects'],
        correctAnswer: 'Yes, if it returns an object or array',
        explanation: 'Destructuring works on any iterable (for arrays) or object returned by a function.'
      }
    ],
    challenges: {
      easy: {
        title: 'Deep Clone',
        description: 'Write a basic deep clone function using `JSON`.',
        starterCode: `function deepClone(obj) {\n  // your code\n}`,
        solution: `function deepClone(obj) {\n  return JSON.parse(JSON.stringify(obj));\n}`,
        testCases: [{ input: 'typeof deepClone({a:1})', expectedOutput: '"object"' }],
        hints: ['Use `JSON.stringify` and `JSON.parse` for a quick (but restricted) deep clone.']
      },
      medium: {
        title: 'Deep Equality',
        description: 'Check if two objects are deeply equal.',
        starterCode: `function areDeepEqual(a, b) {\n  // your code\n}`,
        solution: `function areDeepEqual(a, b) {\n  if (a === b) return true;\n  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;\n  const keysA = Object.keys(a), keysB = Object.keys(b);\n  return keysA.length === keysB.length && keysA.every(k => areDeepEqual(a[k], b[k]));\n}`,
        testCases: [{ input: 'areDeepEqual({a:1}, {a:1})', expectedOutput: 'true' }],
        hints: ['Use recursion to check nested properties.']
      },
      hard: {
        title: 'Flatten Object',
        description: 'Flatten a nested object into a single level (e.g. {a:{b:1}} -> {"a.b": 1}).',
        starterCode: `function flattenObj(obj, parent = "", res = {}) {\n  // your code\n}`,
        solution: `function flattenObj(obj, parent = "", res = {}) {\n  for (let key in obj) {\n    let propName = parent ? parent + "." + key : key;\n    if (typeof obj[key] === "object" && obj[key] !== null) flattenObj(obj[key], propName, res);\n    else res[propName] = obj[key];\n  }\n  return res;\n}`,
        testCases: [{ input: 'flattenObj({a:{b:1}})["a.b"]', expectedOutput: '1' }],
        hints: ['Use recursion and track the parent key names.']
      }
    },
    interviewQA: [
      {
        question: 'What is "Prop Drilling" and how does destructuring help?',
        answer: 'Prop drilling is passing data through many layers of components. While destructuring doesn\'t solve drilling itself (Context API does), it makes unpacking props cleaner at each level, avoiding `props.propName` repetition.'
      },
      {
        question: 'What is the "Rest" operator in destructuring?',
        answer: 'The rest operator (`...rest`) collects all remaining properties or elements into a new object or array. It must be the LAST element in the destructuring pattern.'
      },
      {
        question: 'Can you destructure `null` or `undefined`?',
        answer: 'No, attempting to destructure `null` or `undefined` (e.g. `const {x} = null`) throws a TypeError. Always ensure the source is an object/array or use a fallback (e.g. `const {x} = obj || {}`).'
      }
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
      subTopics: [
        {
          title: 'Object Literals & Shorthand',
          definition: 'Objects are collections of key-value pairs. Property shorthand allows you to define properties using just the variable name if the key matches the variable name.',
          syntax: `const name = "Veera";
const user = { name, age: 30 }; // { name: "Veera", age: 30 }`
        },
        {
          title: 'Computed Property Names',
          definition: 'Allows efficient creation of objects with dynamic keys by using square brackets `[]` inside an object literal.',
          syntax: `const key = "role";
const user = { [key]: "Admin" }; // { role: "Admin" }`
        },
        {
          title: 'Methods: Keys, Values, Entries',
          definition: 'Static methods to iterate over objects. `keys()` returns property names, `values()` returns values, and `entries()` returns pairs of `[key, value]`.',
          syntax: `const obj = { a: 1, b: 2 };
Object.keys(obj); // ["a", "b"]
Object.values(obj); // [1, 2]
Object.entries(obj); // [["a", 1], ["b", 2]]`
        },
        {
          title: 'Immutability: Freeze vs Seal',
          definition: '`Object.freeze()` makes an object completely immutable (no adding, removing, or changing properties). `Object.seal()` prevents adding/removing properties but allows modifying existing values.',
          syntax: `const o = { prop: 42 };
Object.freeze(o);
o.prop = 33; // Fails silently or throws error in strict mode`
        },
        {
          title: 'Merging: Spread vs Assign',
          definition: 'The Spread operator `...` is the modern way to merge objects (shallow copy). `Object.assign()` is the older method that modifies the target object.',
          syntax: `const obj1 = { a: 1 };
const merged = { ...obj1, b: 2 }; // { a: 1, b: 2 }
const assign = Object.assign({}, obj1, { b: 2 });`
        }
      ],
    },
    examples: [
      {
        title: 'Iterating with Object.entries',
        code: `const scores = { math: 90, english: 85, history: 88 };

// Transform object into an array of strings
const report = Object.entries(scores)
  .map(([subject, score]) => \`\${subject.toUpperCase()}: \${score}\`);

console.log(report);
// ["MATH: 90", "ENGLISH: 85", "HISTORY: 88"]`,
        explanation: '\`Object.entries()\` is incredibly useful when combined with Array methods like map, filter, and reduce.',
        difficulty: 'Medium'
      },
      {
        title: 'Safe Deep Copy (Structured Clone)',
        code: `const user = {
  details: { age: 30 },
  date: new Date()
};

// New standard way
const deepCopy = structuredClone(user);
deepCopy.details.age = 40;

console.log(user.details.age); // 30 (Original is safe)
console.log(deepCopy.details.age); // 40`,
        explanation: 'Spread \`{...obj}\` only does a shallow copy. \`structuredClone\` (available in modern environments) creates a true deep copy including Dates.',
        difficulty: 'Medium'
      },
      {
        title: 'Dynamic Property Keys',
        code: `const prefix = 'status';
const type = 'active';

const state = {
  [prefix + '_' + type]: true, // Computed property
  id: 1
};

console.log(state.status_active); // true`,
        explanation: 'Computed properties allow you to build keys dynamically at runtime.',
        difficulty: 'Easy'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is the effect of `Object.freeze()` on a nested object?',
        type: 'multiple-choice',
        options: ['It freezes all levels deeply', 'It only freezes the top-level properties', 'It throws an error', 'It converts it to JSON'],
        correctAnswer: 'It only freezes the top-level properties',
        explanation: '`Object.freeze()` is shallow. Nested objects can still be mutated unless you recursively freeze them.'
      },
      {
        id: 'q2',
        question: 'Which method returns an array of an object\'s Key-Value pairs?',
        type: 'multiple-choice',
        options: ['Object.keys()', 'Object.values()', 'Object.entries()', 'Object.map()'],
        correctAnswer: 'Object.entries()',
        explanation: '`Object.entries(obj)` returns an array of `[key, value]` pairs, useful for iteration.'
      },
      {
        id: 'q3',
        question: 'What happens when you destructure a property that doesn\'t exist?',
        type: 'multiple-choice',
        options: ['It throws an error', 'It is assigned `undefined`', 'It is assigned `null`', 'It skips the variable'],
        correctAnswer: 'It is assigned `undefined`',
        explanation: 'Like accessing a missing property, destructuring assigns `undefined` unless a default value is provided.'
      },
      {
        id: 'q4',
        question: 'How do you merge two objects without mutating them?',
        type: 'multiple-choice',
        options: ['Object.assign(obj1, obj2)', '{ ...obj1, ...obj2 }', 'obj1.merge(obj2)', 'obj1 + obj2'],
        correctAnswer: '{ ...obj1, ...obj2 }',
        explanation: 'The spread syntax `{...}` or `Object.assign({}, obj1, obj2)` creates a new merged object. `Object.assign(obj1)` would mutate obj1.'
      }
    ],
    challenges: {
      easy: {
        title: 'Count Properties',
        description: 'Count how many properties an object has.',
        starterCode: `function countProps(obj) {\n  // your code\n}`,
        solution: `function countProps(obj) {\n  return Object.keys(obj).length;\n}`,
        testCases: [{ input: 'countProps({a:1, b:2})', expectedOutput: '2' }],
        hints: ['Use `Object.keys()` and get the length.']
      },
      medium: {
        title: 'Merge Objects',
        description: 'Merge two objects into one. If properties collide, take the second one.',
        starterCode: `function merge(o1, o2) {\n  // your code\n}`,
        solution: `function merge(o1, o2) {\n  return { ...o1, ...o2 };\n}`,
        testCases: [{ input: 'merge({a:1}, {b:2}).b', expectedOutput: '2' }],
        hints: ['Use the spread operator `...`.']
      },
      hard: {
        title: 'Object GroupBy',
        description: 'Group an array of objects by a property (e.g. by `age`).',
        starterCode: `function groupBy(arr, prop) {\n  // your code\n}`,
        solution: `function groupBy(arr, prop) {\n  return arr.reduce((res, obj) => {\n    const key = obj[prop];\n    if (!res[key]) res[key] = [];\n    res[key].push(obj);\n    return res;\n  }, {});\n}`,
        testCases: [{ input: 'groupBy([{v:1}, {v:1}], "v")[1].length', expectedOutput: '2' }],
        hints: ['Use `.reduce()` to build the result object.']
      }
    },
    interviewQA: [
      {
        question: 'Object.seal() vs Object.freeze()?',
        answer: '`Object.freeze()` makes an object completely immutable (cannot add, delete, or modify properties). `Object.seal()` prevents adding/deleting properties but allows modifying *existing* property values.'
      },
      {
        question: 'How to check if an object is empty?',
        answer: '`Object.keys(obj).length === 0` (and ensuring it is actually an object). `JSON.stringify(obj) === "{}"` is slower but also works.'
      },
      {
        question: 'Explain Object Destructuring aliases.',
        answer: 'You can rename variables during destructuring: `const { name: fullName } = user;`. This extracts `user.name` into a variable named `fullName`.'
      },
      {
        question: 'What are Computed Property Names?',
        answer: 'ES6 allows dynamic keys in object literals using square brackets: `const key = "id"; const obj = { [key]: 10 };`.'
      },
      {
        question: 'Mock Interview: Iterating Objects',
        answer: 'Interviewer: "How do you iterate over an object?"\nYou: "For keys, I use `Object.keys()` or `for...in` (with caution). For values, `Object.values()`. For both, `Object.entries()` is best as it works with `for...of` loops."'
      }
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
      subTopics: [
        {
          title: 'Implicit Binding',
          definition: 'The most common rule: when a function is called as a method of an object (e.g., `obj.func()`), `this` refers to that object.',
          syntax: `const user = {
  name: "Veera",
  greet() { console.log(this.name); }
};
user.greet(); // "Veera"`
        },
        {
          title: 'Explicit Binding (Call, Apply, Bind)',
          definition: 'Allows manual setting of `this`. `call` and `apply` invoke the function immediately (comma-separated vs array args). `bind` returns a new function with `this` permanently set.',
          syntax: `function greet() { console.log(this.name); }
const obj = { name: "Alice" };
greet.call(obj); // "Alice"`
        },
        {
          title: 'New Binding',
          definition: 'When a function is invoked with the `new` keyword (constructor), `this` refers to the newly created instance.',
          syntax: `function User(name) {
  this.name = name;
}
const u = new User("Bob"); // u.name is "Bob"`
        },
        {
          title: 'Arrow Functions (Lexical Scope)',
          definition: 'Arrow functions do not have their own `this`; they inherit it from the surrounding (lexical) scope. They are useful for callbacks to preserve context.',
          syntax: `const obj = {
  data: [1, 2],
  show() {
    this.data.forEach(val => console.log(this)); // 'this' is obj
  }
}`
        }
      ],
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
        title: 'Losing "this" in Callbacks',
        code: `const user = {
  name: 'Alice',
  greet() {
    console.log('Hello ' + this.name);
  },
  delayedGreet() {
    // Problem: 'this' is lost in setTimeout
    setTimeout(function() {
      console.log('Delayed: See console'); // this.name is undefined
    }, 100);
    
    // Fix: Arrow function preserves lexical context
    setTimeout(() => {
      console.log('Fixed: ' + this.name);
    }, 100);
  }
};

user.delayedGreet();`,
        explanation: 'Standard functions create their own "this" binding. Arrow functions capture "this" from the surrounding scope.',
        difficulty: 'Medium'
      },
      {
        title: 'Explicit Binding & Borrowing',
        code: `const admin = { name: 'Admin', role: 'Superuser' };
const user = { name: 'Bob' };

function describe(action) {
  console.log(\`\${this.name} is \${action}\`);
}

describe.call(admin, 'logging in'); // "Admin is logging in"
describe.apply(user, ['signing out']); // "Bob is signing out"`,
        explanation: '\`call\` accepts arguments individually, while \`apply\` accepts them as an array. Both set the value of \`this\`.',
        difficulty: 'Easy'
      },
      {
        title: 'Method Chaining',
        code: `const calculator = {
  value: 0,
  add(n) {
    this.value += n;
    return this; // Return context for chaining
  },
  subtract(n) {
    this.value -= n;
    return this;
  },
  print() {
    console.log(this.value);
    return this;
  }
};

calculator.add(10).subtract(2).print(); // 8`,
        explanation: 'Returning \`this\` allows multiple methods to be called in a single chain.',
        difficulty: 'Medium'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is the value of `this` in a standalone function call in Strict Mode (`"use strict"`)?',
        type: 'multiple-choice',
        options: ['Global Object (window)', 'undefined', 'null', 'The function itself'],
        correctAnswer: 'undefined',
        explanation: 'In strict mode, the default binding is `undefined` instead of the global object to prevent accidental globals.'
      },
      {
        id: 'q2',
        question: 'Which method invokes the function IMMEDIATELY?',
        type: 'multiple-choice',
        options: ['bind()', 'call()', 'Both call() and apply()', 'None'],
        correctAnswer: 'Both call() and apply()',
        explanation: '`call()` and `apply()` execute the function immediately. `bind()` returns a NEW function to be called later.'
      },
      {
        id: 'q3',
        question: 'Does an arrow function `() => {}` create its own execution context for `this`?',
        type: 'multiple-choice',
        options: ['Yes, always', 'No, it uses lexical scope', 'Only if using `new`', 'Only in objects'],
        correctAnswer: 'No, it uses lexical scope',
        explanation: 'Arrow functions do not bind their own `this`; they inherit it from the nearest non-arrow parent scope.'
      }
    ],
    challenges: {
      easy: {
        title: 'Basic Bind',
        description: 'Bind the function `greet` to the object `user` so it always uses user\'s name.',
        starterCode: `const user = { name: "Veera" };\nfunction greet() { return this.name; }\n// bind here\nconst boundGreet = // your code`,
        solution: `const user = { name: "Veera" };\nfunction greet() { return this.name; }\nconst boundGreet = greet.bind(user);\nreturn boundGreet;`,
        testCases: [{ input: 'boundGreet()', expectedOutput: '"Veera"' }],
        hints: ['Use the `.bind()` method.']
      },
      medium: {
        title: 'Custom Call',
        description: 'Implement a function `myCall(fn, context, ...args)` that behaves like `fn.call(context, ...args)`.',
        starterCode: `function myCall(fn, context, ...args) {\n  // your code\n}`,
        solution: `function myCall(fn, context, ...args) {\n  const sym = Symbol();\n  context[sym] = fn;\n  const res = context[sym](...args);\n  delete context[sym];\n  return res;\n}`,
        testCases: [{ input: 'myCall(function(){return this.a}, {a:1})', expectedOutput: '1' }],
        hints: ['Attach the function to the context temporarily.']
      },
      hard: {
        title: 'Bind Polyfill',
        description: 'Implement a polyfill for the `bind` method.',
        starterCode: `Function.prototype.myBind = function(context, ...args) {\n  const fn = this;\n  return function(...newArgs) {\n    return fn.apply(context, [...args, ...newArgs]);\n  };\n};`,
        solution: `Function.prototype.myBind = function(context, ...args) {\n  const fn = this;\n  return function(...newArgs) {\n    return fn.apply(context, [...args, ...newArgs]);\n  };\n};`,
        testCases: [{ input: '(function(){ return (function(){return this.a}).myBind({a:1})() })()', expectedOutput: '1' }],
        hints: ['Return a new function that calls the original with `apply`.']
      }
    },
    interviewQA: [
      {
        question: 'What is the main difference between `call()` and `apply()`?',
        answer: 'The way they handle arguments. `call(thisArg, arg1, arg2)` takes arguments separately. `apply(thisArg, [args])` takes arguments as a single array. (Mnemonic: C for Comma, A for Array).'
      },
      {
        question: 'Can you change the `this` context of an Arrow Function using `bind()`?',
        answer: 'No. Arrow functions are lexically bound at declaration time. `call` / `apply` / `bind` have NO effect on `this` inside an arrow function.'
      },
      {
        question: 'What connects the "default binding" rule to `window`?',
        answer: 'In non-strict mode, if a function is called without a context (e.g. `func()`), `this` defaults to the global object (`window` in browsers). In strict mode, it is `undefined`.'
      }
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
      subTopics: [
        {
          title: 'Prototype Chain',
          definition: 'A mechanism where objects inherit properties/methods from other objects. When accessing a property, JS checks the object, then its `__proto__`, then that object\'s `__proto__`, until it hits `null`.',
          syntax: `const parent = { greet: "hello" };
const child = Object.create(parent);
console.log(child.greet); // "hello"`
        },
        {
          title: 'Constructor Functions',
          definition: 'Functions used to create multiple objects with the same structure using the `new` keyword. By convention, they are capitalized.',
          syntax: `function Dog(name) {
  this.name = name;
}
const pet = new Dog("Rex");`
        },
        {
          title: 'The ".prototype" Property',
          definition: 'Every function has a `.prototype` property used to attach shared methods. This saves memory because all instances share the same function reference instead of creating a copy.',
          syntax: `Dog.prototype.bark = function() {
  console.log("Woof!");
};
pet.bark(); // "Woof!"`
        },
        {
          title: 'Object.create()',
          definition: 'A method to create a new object with a specified prototype object. It is a cleaner way to implement inheritance without constructor functions.',
          syntax: `const proto = { move: true };
const obj = Object.create(proto);
console.log(obj.move); // true`
        }
      ],
      keyPoints: [
        'Methods defined on the prototype are shared, saving memory',
        '__proto__ is the link; .prototype is the blueprint',
        'New keyword creates a new object and links its prototype',
        'Prototype chain: Object -> prototype -> null',
      ],
    },
    examples: [
      {
        title: 'Adding a Polyfill',
        code: `if (!String.prototype.shout) {
  String.prototype.shout = function() {
    return this.toUpperCase() + "!";
  };
}

console.log("hello".shout()); // "HELLO!"`,
        explanation: 'Polyfills extend native objects with new functionality. This simulates how features are added to older browsers.',
        difficulty: 'Medium'
      },
      {
        title: 'Checking Relationships',
        code: `function Animal() {}
const dog = new Animal();

console.log(dog instanceof Animal); // true
console.log(Animal.prototype.isPrototypeOf(dog)); // true
console.log(Object.getPrototypeOf(dog) === Animal.prototype); // true`,
        explanation: 'There are multiple ways to check the prototype linkage. \`instanceof\` checks if the constructor\'s prototype property appears anywhere in the object\'s chain.',
        difficulty: 'Easy'
      },
      {
        title: 'Pure Prototypal Inheritance',
        code: `const vehicle = {
  move() { console.log(\`\${this.type} is moving\`); }
};

const car = Object.create(vehicle);
car.type = "Car";
car.move(); // "Car is moving"`,
        explanation: '\`Object.create\` creates a new object with the specified prototype object, without using a constructor function.',
        difficulty: 'Medium'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is the top of the prototype chain in JavaScript?',
        type: 'multiple-choice',
        options: ['Object.prototype', 'null', 'undefined', 'Function.prototype'],
        correctAnswer: 'null',
        explanation: 'The chain ends when a prototype is `null`. `Object.prototype` is usually the last object before `null`.'
      },
      {
        id: 'q2',
        question: 'Does changing the prototype affect object instances already created?',
        type: 'multiple-choice',
        options: ['Yes, immediately', 'No, never', 'Only if using Object.setPrototypeOf', 'Only for new instances'],
        correctAnswer: 'Yes, immediately',
        explanation: 'Since Objects reference their prototype by reference (live link), changes to the prototype object are visible to all existing instances immediately.'
      },
      {
        id: 'q3',
        question: 'Why avoid modifying native prototypes (like Array.prototype)?',
        type: 'multiple-choice',
        options: ['Performance', 'Compatibility collisions', 'It throws an error', 'Memory leaks'],
        correctAnswer: 'Compatibility collisions',
        explanation: 'If a future JS version adds a method with the same name but different behavior, your code will break (or break the native feature).'
      }
    ],
    challenges: {
      easy: {
        title: 'Prototype Greet',
        description: 'Add a method `sayHello` to the `Person.prototype` so every person can say hello.',
        starterCode: `function Person(name) { this.name = name; }\n// your code here`,
        solution: `function Person(name) { this.name = name; }\nPerson.prototype.sayHello = function() {\n  return "Hello from " + this.name;\n};`,
        testCases: [{ input: 'new Person("A").sayHello()', expectedOutput: '"Hello from A"' }],
        hints: ['Add functions to `Function.prototype`.']
      },
      medium: {
        title: 'Prototype Inheritance',
        description: 'Make `Student` inherit from `Person` using `Object.create`.',
        starterCode: `function Person(name) { this.name = name; }\nfunction Student(name, grade) { Person.call(this, name); this.grade = grade; }\n// inherit here`,
        solution: `function Person(name) { this.name = name; }\nfunction Student(name, grade) { Person.call(this, name); this.grade = grade; }\nStudent.prototype = Object.create(Person.prototype);\nStudent.prototype.constructor = Student;`,
        testCases: [{ input: 'new Student("S", 10) instanceof Person', expectedOutput: 'true' }],
        hints: ['Use `Object.create(Parent.prototype)`.']
      },
      hard: {
        title: 'Object Relationship',
        description: 'Implement a function that checks if `child` is in the prototype chain of `parent`.',
        starterCode: `function isProtoOf(parent, child) {\n  // your code\n}`,
        solution: `function isProtoOf(parent, child) {\n  return parent.isPrototypeOf(child);\n}`,
        testCases: [{ input: 'isProtoOf(Object.prototype, {})', expectedOutput: 'true' }],
        hints: ['Use `.isPrototypeOf()`.']
      }
    },
    interviewQA: [
      {
        question: 'Explain difference between `__proto__` and `prototype`?',
        answer: '`__proto__` is the actual object property (accessor) on every instance that points to its prototype. `prototype` is the property on a FUNCTIONS (constructor) that will be assigned as the `__proto__` for objects created with `new`.'
      },
      {
        question: 'What happens if you return an object from a constructor function?',
        answer: 'If a constructor returns a non-primitive object, that object overrides the instance that was being created. `this` is discarded. If it returns a primitive, the primitive is ignored and `this` is returned.'
      },
      {
        question: 'How do you create an object with NO prototype?',
        answer: '`Object.create(null)`. This creates a dictionary-like object that doesn\'t inherit from `Object.prototype` (so no `toString`, `hasOwnProperty`, etc).'
      }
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
      subTopics: [
        {
          title: 'Class Declaration',
          definition: 'A blueprint for creating objects with shared properties and methods. Classes are syntactic sugar over JavaScript\'s existing prototype-based inheritance.',
          syntax: `class User {
  constructor(name) {
    this.name = name;
  }
}
const u = new User("Veera");`
        },
        {
          title: 'Inheritance (Extends & Super)',
          definition: 'The `extends` keyword is used to create a child class. The `super()` method calls the parent class\'s constructor and must be called before using `this`.',
          syntax: `class Admin extends User {
  constructor(name) {
    super(name);
    this.role = "admin";
  }
}`
        },
        {
          title: 'Private Fields (#)',
          definition: 'Fields prefixed with `#` are truly private to the class and cannot be accessed from outside. This enforces encapsulation.',
          syntax: `class Bank {
  #balance = 0;
  deposit(amount) {
    this.#balance += amount;
  }
}`
        },
        {
          title: 'Getters & Setters',
          definition: 'Special methods that allow you to define how a property is accessed or assigned, often used for validation or computed values.',
          syntax: `class Person {
  constructor(first, last) { this.first = first; this.last = last; }
  get full() { return \`\${this.first} \${this.last}\`; }
}`
        },
        {
          title: 'Static Methods',
          definition: 'Methods defined with the `static` keyword belong to the class itself, not to instances. They are often used for utility functions.',
          syntax: `class MathHelper {
  static add(a, b) { return a + b; }
}
MathHelper.add(1, 2);`
        }
      ],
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
        title: 'Polymorphism (Method Overriding)',
        code: `class Animal {
  speak() { return "Generic noise"; }
}

class Dog extends Animal {
  speak() { return "Woof!"; }
}

class Cat extends Animal {
  speak() { return "Meow!"; }
}

const animals = [new Dog(), new Cat()];
animals.forEach(a => console.log(a.speak())); 
// "Woof!", "Meow!"`,
        explanation: 'Polymorphism allows objects of different classes to be treated as instances of the parent class, while using their specific implementations.',
        difficulty: 'Medium'
      },
      {
        title: 'Static Factory Method',
        code: `class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  static fromArray([x, y]) {
    return new Point(x, y);
  }
}

const p = Point.fromArray([10, 20]);
console.log(p.x, p.y); // 10, 20`,
        explanation: 'Static methods are often used as "Factories" to create instances in different ways.',
        difficulty: 'Medium'
      },
      {
        title: 'Private Fields & Encapsulation',
        code: `class Wallet {
  #balance = 0; // Private field

  deposit(amount) {
    this.#balance += amount;
  }

  getBalance() {
    return this.#balance;
  }
}

const w = new Wallet();
w.deposit(50);
console.log(w.getBalance()); // 50
// console.log(w.#balance); // Error! Private`,
        explanation: 'Private fields (prefixed with #) enforce encapsulation by preventing external access to internal state.',
        difficulty: 'Medium'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which keyword is used to call a parent constructor?',
        type: 'multiple-choice',
        options: ['parent()', 'super()', 'this.parent()', 'base()'],
        correctAnswer: 'super()',
        explanation: 'super() refers to the superclass (parent) constructor. It must be called before using `this` in a subclass.'
      },
      {
        id: 'q2',
        question: 'How do you define a static method in a class?',
        type: 'multiple-choice',
        options: ['static methodName() {}', 'methodName() static {}', 'function static methodName() {}', 'class.methodName = function() {}'],
        correctAnswer: 'static methodName() {}',
        explanation: 'The `static` keyword defines a method on the class itself, not on instances.'
      },
      {
        id: 'q3',
        question: 'Can a class extend multiple classes in JavaScript?',
        type: 'multiple-choice',
        options: ['Yes, comma separated', 'No, single inheritance only', 'Only if they are interfaces', 'Yes, using mixins natively'],
        correctAnswer: 'No, single inheritance only',
        explanation: 'JavaScript classes only support single inheritance (one `extends`). Mixins can be used to simulate multiple inheritance.'
      }
    ],
    challenges: {
      easy: {
        title: 'Car Class',
        description: 'Create a `Car` class with a `drive` method that returns "Driving...".',
        starterCode: `class Car {\n  // your code\n}`,
        solution: `class Car {\n  drive() { return "Driving..."; }\n}`,
        testCases: [{ input: 'new Car().drive()', expectedOutput: '"Driving..."' }],
        hints: ['Use the `class` keyword and define the method inside.']
      },
      medium: {
        title: 'Electric Car',
        description: 'Create an `ElectricCar` class that extends `Car` and adds a `charge` method.',
        starterCode: `class Car { drive() { return "Driving..."; } }\nclass ElectricCar extends Car {\n  // your code\n}`,
        solution: `class Car { drive() { return "Driving..."; } }\nclass ElectricCar extends Car {\n  charge() { return "Charging..."; }\n}`,
        testCases: [{ input: 'new ElectricCar().drive()', expectedOutput: '"Driving..."' }],
        hints: ['Use `extends Car`.']
      },
      hard: {
        title: 'Private Wallet',
        description: 'Use a private field `#balance` to store a value that can only be accessed via `getBalance` and `deposit`.',
        starterCode: `class Wallet {\n  // your code\n}`,
        solution: `class Wallet {\n  #balance = 0;\n  deposit(n) { this.#balance += n; }\n  getBalance() { return this.#balance; }\n}`,
        testCases: [{ input: 'const w = new Wallet(); w.deposit(100); w.getBalance()', expectedOutput: '100' }],
        hints: ['Use the `#` prefix for private fields.']
      }
    },
    interviewQA: [
      {
        question: 'What are the 4 main principles of OOP?',
        answer: 'Encapsulation (hiding data), Abstraction (hiding complexity), Inheritance (reusing code), and Polymorphism (methods having same name but different behaviors).'
      },
      {
        question: 'Difference between `class` and `function` constructors?',
        answer: 'Classes are syntax sugar but have some differences: Classes are not hoisted, must be called with `new`, and methods are non-enumerable by default. Code inside classes runs in strict mode.'
      },
      {
        question: 'How do private fields (`#`) differ from using underscore `_` prefix?',
        answer: 'The underscore prefix (e.g., `_id`) is just a convention and provides no actual protection. `#` fields are enforced by the engine and throw an error if accessed privately from outside.'
      }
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
      subTopics: [
        {
          title: 'Lexical Scope',
          definition: 'Determines variable access based on where variables and blocks of scope are authored in code. Inner functions have access to variables in their outer scope.',
          syntax: `const outer = "I am outer";
function show() {
  console.log(outer); // Works because of lexical scope
}`
        },
        {
          title: 'Closure Definition',
          definition: 'A closure is created when an inner function accesses variables from its outer function. The inner function "closes over" the variables, preserving them even after the outer function has finished execution.',
          syntax: `function makeCounter() {
  let count = 0;
  return () => count++; // Closure over 'count'
}
const inc = makeCounter();
inc(); // 0 (count is preserved)`
        },
        {
          title: 'Practical Use: Data Privacy',
          definition: 'Closures allow data encapsulation (emulating private methods) by hiding variables inside a function scope and only exposing specific methods to interact with them.',
          syntax: `function createBank() {
  let balance = 0; // Private
  return {
    deposit: (n) => balance += n
  };
}`
        },
        {
          title: 'Practical Use: Function Factiories',
          definition: 'Closures allow creating functions that are pre-configured with specific arguments (partial application).',
          syntax: `function multiplier(factor) {
  return (n) => n * factor;
}
const double = multiplier(2);
double(5); // 10`
        }
      ],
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
        title: 'Memoization (Caching)',
        code: `function expensiveOp() {
  const cache = {};
  return (n) => {
    if (n in cache) {
      console.log('Fetching from cache');
      return cache[n];
    }
    console.log('Calculating...');
    const result = n * 2; // Simulate work
    cache[n] = result;
    return result;
  };
}

const calc = expensiveOp();
calc(10); // Calculating... 20
calc(10); // Fetching from cache... 20`,
        explanation: 'Closures are used to persist the `cache` object between function calls without polluting the global scope.',
        difficulty: 'Medium'
      },
      {
        title: 'Encapsulation with Clean API',
        code: `function createCounter() {
  let count = 0;
  return {
    increment() { count++; },
    decrement() { count--; },
    getValue() { return count; }
  };
}

const c = createCounter();
c.increment();
console.log(c.getValue()); // 1
// c.count is not accessible directly`,
        explanation: 'This pattern mimics private variables in Object-Oriented Programming.',
        difficulty: 'Easy'
      },
      {
        title: 'The "var" Loop Trap',
        code: `// Problem (prints 3, 3, 3)
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}

// Fix 1: Use 'let' (Block Scope)
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(j), 100);
}

// Fix 2: Closure (IIFE)
for (var k = 0; k < 3; k++) {
  ((index) => {
    setTimeout(() => console.log(index), 100);
  })(k);
}`,
        explanation: '\`var\` has function scope, sharing the same variable across loop iterations. \`let\` creates a new binding for each iteration.',
        difficulty: 'Medium'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is the "Temporal Dead Zone" (TDZ)?',
        type: 'multiple-choice',
        options: ['Time between function call and execution', 'Time before a `let`/`const` variable is declared', 'Time when a variable is null', 'A deprecated feature'],
        correctAnswer: 'Time before a `let`/`const` variable is declared',
        explanation: 'Accessing a `let` or `const` variable before its declaration line throws a ReferenceError. This window is the TDZ.'
      },
      {
        id: 'q2',
        question: 'Does a closure hold a copy of the variable or a reference?',
        type: 'multiple-choice',
        options: ['Copy of the value', 'Live Reference', 'It depends on the type', 'Snapshot at creation'],
        correctAnswer: 'Live Reference',
        explanation: 'Closures hold a reference to the variable, meaning if the outer variable changes, the closure sees the new value.'
      },
      {
        id: 'q3',
        question: 'What is "Lexical Scope"?',
        type: 'multiple-choice',
        options: ['Scope determined at runtime', 'Scope determined by where code is written', 'Scope determined by `this`', 'Scope determined by the caller'],
        correctAnswer: 'Scope determined by where code is written',
        explanation: 'Lexical (or static) scope means variable accessibility is determined by the physical nesting of functions in the source code.'
      },
      {
        id: 'q4',
        question: 'What happens to local variables when a function finishes executing?',
        type: 'multiple-choice',
        options: ['They are always destroyed', 'They are kept in memory forever', 'They are destroyed unless a closure references them', 'They become global'],
        correctAnswer: 'They are destroyed unless a closure references them',
        explanation: 'Garbage Collection cleans them up unless there is a live reference (like a closure).'
      }
    ],
    challenges: {
      easy: {
        title: 'Basic Counter',
        description: 'Create a function `makeCounter` that returns a function. The returned function should return an incremented count each time it is called.',
        starterCode: `function makeCounter() {\n  let count = 0;\n  return function() {\n    // your code\n  };\n}`,
        solution: `function makeCounter() {\n  let count = 1;\n  return function() {\n    return count++;\n  };\n}`,
        testCases: [{ input: 'const c=makeCounter(); c(); c()', expectedOutput: '2' }],
        hints: ['Use a variable in the outer scope to store the count.']
      },
      medium: {
        title: 'Secret Keeper',
        description: 'Implement a function `createSecretKeeper(secret)` that returns an object with `getSecret` and `setSecret` methods. The `secret` should not be directly accessible.',
        starterCode: `function createSecretKeeper(secret) {\n  // your code\n}`,
        solution: `function createSecretKeeper(secret) {\n  let _secret = secret;\n  return {\n    getSecret: () => _secret,\n    setSecret: (newSecret) => { _secret = newSecret; }\n  };\n}`,
        testCases: [{ input: 'const sk = createSecretKeeper("top"); sk.setSecret("new"); sk.getSecret()', expectedOutput: '"new"' }],
        hints: ['This is a classic use of closures for data privacy.']
      },
      hard: {
        title: 'Implement "Once"',
        description: 'Create a higher-order function `once(fn)` that ensures `fn` can only be called ONE time.',
        starterCode: `function once(fn) {\n  let called = false;\n  let result;\n  return function(...args) {\n    if (!called) {\n      called = true;\n      result = fn.apply(this, args);\n    }\n    return result;\n  };\n}`,
        solution: `function once(fn) {\n  let called = false;\n  let result;\n  return function(...args) {\n    if (!called) {\n      called = true;\n      result = fn.apply(this, args);\n    }\n    return result;\n  };\n}`,
        testCases: [{ input: 'let c=0; const f=once(()=>++c); f(); f(); c', expectedOutput: '1' }],
        hints: ['Use a boolean flag to track if the function has been called.']
      }
    },
    interviewQA: [
      {
        question: 'What is a Closure?',
        answer: 'A closure is a function that remembers its outer variables and can access them even when the outer function has finished executing.'
      },
      {
        question: 'Explain the Module Pattern.',
        answer: 'A design pattern that uses IIFEs and Closures to create private scope and return a public API object, keeping the global namespace clean.'
      },
      {
        question: 'Can closures cause memory leaks?',
        answer: 'Yes. If a closure holds a reference to a large object (like a DOM element) that is no longer needed, it prevents the Garbage Collector from freeing that memory.'
      },
      {
        question: 'What is the Scope Chain?',
        answer: 'The hierarchy of scopes that JS looks through to find a variable. It starts at the local scope, moves up to outer scopes, and ends at the global scope.'
      },
      {
        question: 'Mock Interview: Closure Practical Use',
        answer: 'Interviewer: "Give me a practical use case for closures."\nYou: "Closures are essential for data privacy (emulating private methods), partial application (currying), and event handlers that need to remember specific state (like an loop index)."'
      }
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
      subTopics: [
        {
          title: 'Higher-Order Functions (HOF)',
          definition: 'A function that either takes one or more functions as arguments (like `map`, `filter`) or returns a function as its result.',
          syntax: `function operate(fn, a, b) {
  return fn(a, b);
}
operate((x, y) => x + y, 5, 10); // 15`
        },
        {
          title: 'Currying',
          definition: 'A technique of transforming a function that takes multiple arguments into a sequence of functions that each take a single argument.',
          syntax: `const add = (a) => (b) => a + b;
const add5 = add(5);
add5(10); // 15`
        },
        {
          title: 'Function Composition',
          definition: 'The process of combining two or more functions to produce a new function. `f(g(x))` - the output of one function becomes the input of the next.',
          syntax: `const double = x => x * 2;
const square = x => x * x;
const doubleThenSquare = x => square(double(x));`
        },
        {
          title: 'Pure Functions',
          definition: 'A function where the return value is determined only by its input values, without observable side effects. This makes code predictable and easier to test.',
          syntax: `// Pure
const add = (a, b) => a + b;
// Impure (Side effect)
let total = 0;
const addToTotal = (a) => total += a;`
        }
      ],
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
        title: 'Generic Pipe Function',
        code: `const pipe = (...functions) => (initialValue) => 
  functions.reduce((acc, fn) => fn(acc), initialValue);

const double = x => x * 2;
const addTen = x => x + 10;
const toString = x => \`Result: \${x}\`;

const pipeline = pipe(double, addTen, toString);
console.log(pipeline(5)); // "Result: 20" (5*2=10 +10=20)`,
        explanation: 'Pipe composes functions from left to right (or top to bottom), passing the result of one as the input to the next.',
        difficulty: 'Hard'
      },
      {
        title: 'Currying for Configuration',
        code: `const filterBy = (prop) => (value) => (array) =>
  array.filter(item => item[prop] === value);

const users = [
  { name: 'Alice', role: 'admin' },
  { name: 'Bob', role: 'user' }
];

const getAdmins = filterBy('role')('admin');
console.log(getAdmins(users)); // [{ name: 'Alice'... }]`,
        explanation: 'Currying allows us to Create specialized functions (like `getAdmins`) from generic ones.',
        difficulty: 'Medium'
      },
      {
        title: 'Point-free Style',
        code: `const numbers = [1, 2, 3, 4];
const isEven = n => n % 2 === 0;

// Explicit (Points are visible: 'n')
// numbers.filter(n => isEven(n));

// Point-free (Points are hidden)
const evens = numbers.filter(isEven);
console.log(evens); // [2, 4]`,
        explanation: 'Point-free style refers to passing functions directly without defining an intermediate arrow function wrapper.',
        difficulty: 'Easy'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is a "Pure Function"?',
        type: 'multiple-choice',
        options: ['A function with no arguments', 'A function that always returns the same output for same input and has no side effects', 'A function written in functional style', 'A function involving Promises'],
        correctAnswer: 'A function that always returns the same output for same input and has no side effects',
        explanation: 'Purity is key to functional programming, ensuring predictability and testability.'
      },
      {
        id: 'q2',
        question: 'What does `Array.prototype.map` expect as an argument?',
        type: 'multiple-choice',
        options: ['An array', 'A value', 'A generic object', 'A function (callback)'],
        correctAnswer: 'A function (callback)',
        explanation: '`map` is a Higher-Order Function because it takes a function as an argument.'
      },
      {
        id: 'q3',
        question: 'What is the main benefit of Currying?',
        type: 'multiple-choice',
        options: ['Performance speed', 'Partial application / Reusability', 'Memory savings', 'Less code lines'],
        correctAnswer: 'Partial application / Reusability',
        explanation: 'Currying allows you to fix some arguments upfront and reuse the returned function with different remaining arguments.'
      }
    ],
    challenges: {
      easy: {
        title: 'Simple HOF',
        description: 'Create a function `apply(f, val)` that takes a function `f` and a value `val`, and returns the result of `f(val)`.',
        starterCode: `function apply(f, val) {\n  // your code\n}`,
        solution: `function apply(f, val) {\n  return f(val);\n}`,
        testCases: [{ input: 'apply(x => x + 1, 5)', expectedOutput: '6' }],
        hints: ['Just call the function `f` with `val`.']
      },
      medium: {
        title: 'Curried Adder',
        description: 'Write a curried function `add(a)(b)` that returns the sum of `a` and `b`.',
        starterCode: `function add(a) {\n  // return an inner function\n}`,
        solution: `function add(a) {\n  return function(b) {\n    return a + b;\n  };\n}`,
        testCases: [{ input: 'add(5)(10)', expectedOutput: '15' }],
        hints: ['The outer function takes `a` and returns a function that takes `b`.']
      },
      hard: {
        title: 'The Composer',
        description: 'Implement a function `compose(...fns)` that behaves like `pipe` but Right-to-Left (mathematical f(g(x))).',
        starterCode: `const compose = (...fns) => (x) => {\n  return fns.reduceRight((acc, fn) => fn(acc), x);\n};`,
        solution: `const compose = (...fns) => (x) => {\n  return fns.reduceRight((acc, fn) => fn(acc), x);\n};`,
        testCases: [{ input: 'const f = compose(x=>x*2, x=>x+1); f(5)', expectedOutput: '12' }],
        hints: ['Use `fns.reduceRight()`.']
      }
    },
    interviewQA: [
      {
        question: 'What is a "Side Effect"?',
        answer: 'Any interaction with the outside world from within a function (e.g., modifying a global variable, DOM manipulation, console.log, network requests). Pure functions avoid side effects.'
      },
      {
        question: 'Is JavaScript a functional programming language?',
        answer: 'JS is a multi-paradigm language. It supports functional programming (first-class functions, closures, HOFs) but also OOP and imperative styles.'
      },
      {
        question: 'Difference between Imperative and Declarative programming?',
        answer: 'Imperative describes HOW to do things (loops, state mutation). Declarative describes WHAT to do (map, filter, reduce), delegating the control flow to the language.'
      }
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
    return(...args) => {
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
} `,
      subTopics: [
        {
          title: 'Debounce',
          definition: 'A technique that ensures a function is not called again until a certain amount of time has passed since the last call. It resets the timer on each new call.',
          syntax: `function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
} `
        },
        {
          title: 'Throttle',
          definition: 'A technique that ensures a function is called at most once in a specified time interval, regardless of how many times the user "triggers" it.',
          syntax: `function throttle(fn, limit) {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
} `
        },
        {
          title: 'Use Cases',
          definition: 'Debounce is best for "end of action" like search inputs or window resizing stop. Throttle is best for "continuous action" like game loops, scrolling, or drag-and-drop events.',
          syntax: `// Search Input -> Debounce (wait for typing to stop)
// Scroll Event -> Throttle (update every 100ms)`
        },
        {
          title: 'Memory Leaks',
          definition: 'Performance patterns often use closures which hold references to variables. It is crucial to clean up event listeners when components unmount to avoid memory leaks.',
          syntax: `element.removeEventListener('scroll', throttledFn);
// Always clean up!`
        }
      ],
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
        title: 'Real-World: Search Autocomplete (Debounce)',
        code: `const fetchResults = (query) => console.log(\`Searching for \${query}...\`);
const debouncedSearch = debounce(fetchResults, 300);

// User types "React" quickly
debouncedSearch('R');
debouncedSearch('Re');
debouncedSearch('Rea');
debouncedSearch('Reac');
debouncedSearch('React');

// Only ONE log appears after 300ms: "Searching for React..."`,
        explanation: 'Debouncing prevents api calls for every keystroke, saving bandwidth and server load.',
        difficulty: 'Medium'
      },
      {
        title: 'Visual Smoothness: RAF Throttle',
        code: `function throttleRAF(fn) {
  let queued = false;
  return (...args) => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(() => {
        fn(...args);
        queued = false;
      });
    }
  };
}
// Best for animations/scroll`,
        explanation: 'Using requestAnimationFrame ensures the function runs in sync with the browser refresh rate (usually 60fps), preventing frame drops.',
        difficulty: 'Hard'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which pattern ensures a function runs exactly once *after* a burst of events?',
        type: 'multiple-choice',
        options: ['Throttle', 'Debounce', 'SetInterval', 'Immediate'],
        correctAnswer: 'Debounce',
        explanation: 'Debounce waits for silence. Throttle allows intermediate execution.'
      },
      {
        id: 'q2',
        question: 'What is a memory leak in this context?',
        type: 'multiple-choice',
        options: ['Using too many variables', 'Forgetting to clear timers or remove listeners', 'The browser running out of RAM', 'Infinite recursion'],
        correctAnswer: 'Forgetting to clear timers or remove listeners',
        explanation: 'If a component unmounts but the debounced function still holds a reference to it via a closure/timer, it causes a leak.'
      },
      {
        id: 'q3',
        question: 'When would you use "Leading Edge" debounce?',
        type: 'multiple-choice',
        options: ['For search suggestions', 'For a "Submit" button to prevent double clicks', 'For scroll events', 'Never'],
        correctAnswer: 'For a "Submit" button to prevent double clicks',
        explanation: 'Leading edge fires immediately on the first click, then ignores subsequent clicks for the duration.'
      }
    ],
    challenges: {
      easy: {
        title: 'Delayed Execution',
        description: 'Complete the function `delayLog(msg)` so it logs the message after exactly 500ms using `setTimeout`.',
        starterCode: `function delayLog(msg) {\n  // your code\n}`,
        solution: `function delayLog(msg) {\n  setTimeout(() => console.log(msg), 500);\n}`,
        testCases: [{ input: 'typeof delayLog', expectedOutput: '"function"' }],
        hints: ['Use `setTimeout(callback, 500)`.']
      },
      medium: {
        title: 'Simple Debounce',
        description: 'Implement a trailing-edge `debounce` function.',
        starterCode: `function debounce(fn, delay) {\n  let timer;\n  return (...args) => {\n    // clear and set timer\n  };\n}`,
        solution: `function debounce(fn, delay) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn.apply(this, args), delay);\n  };\n}`,
        testCases: [{ input: 'typeof debounce', expectedOutput: '"function"' }],
        hints: ['Clear the existing timer before setting a new one.']
      },
      hard: {
        title: 'Leading Edge Debounce',
        description: 'Implement `debounce(fn, delay, immediate)` where if `immediate` is true, the function triggers on the Leading Edge.',
        starterCode: `function debounce(fn, delay, immediate = false) {\n  let timer;\n  return function(...args) {\n    const callNow = immediate && !timer;\n    clearTimeout(timer);\n    timer = setTimeout(() => {\n      timer = null;\n      if (!immediate) fn.apply(this, args);\n    }, delay);\n    if (callNow) fn.apply(this, args);\n  };\n}`,
        solution: `function debounce(fn, delay, immediate = false) {\n  let timer;\n  return function(...args) {\n    const callNow = immediate && !timer;\n    clearTimeout(timer);\n    timer = setTimeout(() => {\n      timer = null;\n      if (!immediate) fn.apply(this, args);\n    }, delay);\n    if (callNow) fn.apply(this, args);\n  };\n}`,
        testCases: [{ input: 'let c=0; const d=debounce(()=>c++, 100, true); d(); d(); c', expectedOutput: '1' }],
        hints: ['If immediate is true and timer is null, call fn immediately.']
      }
    },
    interviewQA: [
      {
        question: 'Reflow vs Repaint?',
        answer: 'Reflow (Layout) calculates positions and geometry. Repaint (Draw) applies colors and visibility. Reflow is much more expensive and triggers a Repaint.'
      },
      {
        question: 'What is "Layout Thrashing"?',
        answer: 'Happens when you read and write DOM properties (like `offsetWidth` then `style.width`) in a loop, forcing the browser to recalculate layout repeatedly synchronously.'
      },
      {
        question: 'What is `requestIdleCallback`?',
        answer: 'An API that allows execution of background tasks during the browser\'s idle periods, ensuring low priority work doesn\'t block critical events.'
      }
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
      subTopics: [
        {
          title: 'Selectors',
          definition: 'Methods used to select one or more elements from the DOM tree. `querySelector` is the most versatile as it accepts any CSS selector string.',
          syntax: `const id = document.getElementById("app");
const allItems = document.querySelectorAll(".item"); // NodeList
const first = document.querySelector(".item"); // Single Element`
        },
        {
          title: 'Manipulation (Content & Style)',
          definition: 'Once selected, you can modify an element\'s content (`textContent`, `innerHTML`) or style (`style` property, `classList`).',
          syntax: `const el = document.querySelector("h1");
el.textContent = "New Title";
el.style.backgroundColor = "red";
el.classList.toggle("active");`
        },
        {
          title: 'Traversal',
          definition: 'Moving through the DOM tree relative to a selected element. Common properties include `parentNode`, `children`, `nextElementSibling`, etc.',
          syntax: `const child = document.querySelector(".child");
const parent = child.parentElement;
const next = child.nextElementSibling;`
        },
        {
          title: 'Creation & Insertion',
          definition: 'Creating new nodes and adding them to the DOM. `createElement` creates a node in memory, and `appendChild` or `append` adds it to the page.',
          syntax: `const btn = document.createElement("button");
btn.textContent = "Click Me";
document.body.appendChild(btn);`
        }
      ],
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
        title: 'Efficient Bulk Updates (Fragments)',
        code: `const fragment = document.createDocumentFragment();
for (let i = 0; i < 1000; i++) {
  const div = document.createElement('div');
  div.textContent = \`Item \${i}\`;
  fragment.appendChild(div);
}
// Single Reflow for all 1000 items
document.body.appendChild(fragment);`,
        explanation: 'DocumentFragment is a lightweight container. Appending it to the DOM moves its children without checking reflow for each child.',
        difficulty: 'Medium'
      },
      {
        title: 'Cloning Nodes (Templates)',
        code: `const template = document.querySelector('#card-template');
// Clone deep (true) to include children
const clone = template.cloneNode(true);
clone.id = 'new-card';
clone.querySelector('.title').textContent = 'Cloned Card';
document.body.appendChild(clone);`,
        explanation: 'cloning is often faster than creating complex structures from scratch using `createElement`.',
        difficulty: 'Medium'
      },
      {
        title: 'Smart Traversal: closest()',
        code: `const btn = document.querySelector('.delete-btn');
// Finds the nearest ancestor matching the selector
const card = btn.closest('.user-card');
card.remove();`,
        explanation: '`closest()` acts like a reverse `querySelector`, searching up the DOM tree.',
        difficulty: 'Easy'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is the main difference between `NodeList` and `HTMLCollection`?',
        type: 'multiple-choice',
        options: ['HTMLCollection is live, NodeList is usually static', 'NodeList is live, HTMLCollection is static', 'NodeList can only hold Elements', 'They are identical'],
        correctAnswer: 'HTMLCollection is live, NodeList is usually static',
        explanation: '`getElementsByClassName` returns a live HTMLCollection (updates automatically). `querySelectorAll` returns a static NodeList (snapshot).'
      },
      {
        id: 'q2',
        question: 'Which property is safer to use to preventing XSS attacks?',
        type: 'multiple-choice',
        options: ['innerHTML', 'textContent', 'outerHTML', 'write()'],
        correctAnswer: 'textContent',
        explanation: '`textContent` inserts text as raw text, escaping HTML characters. `innerHTML` parses string as HTML, allowing script injection.'
      },
      {
        id: 'q3',
        question: 'What happens if you append an element that is already in the DOM?',
        type: 'multiple-choice',
        options: ['It is cloned', 'It is moved to the new location', 'It throws an error', 'It disappears'],
        correctAnswer: 'It is moved to the new location',
        explanation: 'DOM nodes are references. Appending an existing node removes it from its previous parent and adds it to the new one.'
      },
      {
        id: 'q4',
        question: 'Which method is most efficient for inserting multiple elements?',
        type: 'multiple-choice',
        options: ['Loop and appendChild', 'DocumentFragment', 'innerHTML += string', 'write()'],
        correctAnswer: 'DocumentFragment',
        explanation: 'Appending to a `DocumentFragment` happens in memory. Appending the fragment to the DOM triggers only one reflow.'
      }
    ],
    challenges: {
      easy: {
        title: 'ID Selector',
        description: 'Complete the function `getAppElement` so it returns the element with ID "app" from the document.',
        starterCode: `function getAppElement() {\n  // your code\n}`,
        solution: `function getAppElement() {\n  return document.getElementById("app");\n}`,
        testCases: [{ input: 'typeof getAppElement', expectedOutput: '"function"' }],
        hints: ['Use `document.getElementById("app")`.']
      },
      medium: {
        title: 'List Item Adder',
        description: 'Create a function `addListItem(text)` that creates a new `<li>` element with the given text and appends it to a `<ul>` with ID "my-list".',
        starterCode: `function addListItem(text) {\n  const ul = document.getElementById("my-list");\n  // create li and append\n}`,
        solution: `function addListItem(text) {\n  const ul = document.getElementById("my-list");\n  const li = document.createElement("li");\n  li.textContent = text;\n  ul.appendChild(li);\n}`,
        testCases: [{ input: 'typeof addListItem', expectedOutput: '"function"' }],
        hints: ['Use `document.createElement("li")` and `appendChild`.']
      },
      hard: {
        title: 'Recursive Text Replacer',
        description: 'Write a function `censor(node, forbiddenWord)` that recursively replaces all occurrences of `forbiddenWord` in every text node.',
        starterCode: `function censor(node, word) {\n  if (node.nodeType === 3) {\n    node.textContent = node.textContent.replace(new RegExp(word, "g"), "****");\n  } else {\n    for (let child of node.childNodes) censor(child, word);\n  }\n}`,
        solution: `function censor(node, word) {\n  if (node.nodeType === 3) {\n    node.textContent = node.textContent.replace(new RegExp(word, "g"), "****");\n  } else {\n    for (let child of node.childNodes) censor(child, word);\n  }\n}`,
        testCases: [{ input: '/* setup vars */ "logic check"', expectedOutput: '"logic check"' }],
        hints: ['Node.TEXT_NODE is 3. Use recursion for children.']
      }
    },
    interviewQA: [
      {
        question: 'What is the "DOM"?',
        answer: 'The Document Object Model is a tree-like representation of the web page structure, allowing JavaScript to select, modify, and manipulate HTML elements and styles dynamically.'
      },
      {
        question: 'Difference between `window` and `document`?',
        answer: '`window` represents the browser window/global scope. `document` represents the HTML page loaded inside that window.'
      },
      {
        question: 'Why is modifying the DOM expensive?',
        answer: 'DOM updates force the browser to recalculate layout (Reflow) and redraw pixels (Repaint), which are computationally heavy operations. Frequent updates can cause performance stuttering.'
      },
      {
        question: 'What is a "Reflow"?',
        answer: 'Reflow is when the browser calculates the positions and dimensions of elements. It happens when you change layout-affecting properties like width, height, or margin.'
      },
      {
        question: 'Mock Interview: Selecting Elements',
        answer: 'Interviewer: "How do you select all elements with class `active`?"\nYou: "I use `document.querySelectorAll(\'.active\')`. It returns a static NodeList. If I needed a live collection, I would use `document.getElementsByClassName(\'active\')`."'
      }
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
      subTopics: [
        {
          title: 'Event Listeners',
          definition: '`addEventListener` attaches an event handler to an element without overwriting existing handlers. It takes the event name, a callback function, and optional options.',
          syntax: `const btn = document.querySelector("button");
btn.addEventListener("click", () => {
  console.log("Clicked!");
});`
        },
        {
          title: 'Event Bubbling (Propagation)',
          definition: 'The process where an event triggered on the deepest target element bubbles up through its parents to the root. This is the default behavior in modern browsers.',
          syntax: `// Clicking button -> Click div -> Click body
div.addEventListener("click", () => console.log("Div clicked"));`
        },
        {
          title: 'Event Capturing',
          definition: 'The opposite of bubbling: the event goes down from the root to the target. Enabled by passing `{ capture: true }` (or just `true`) as the third argument.',
          syntax: `div.addEventListener("click", fn, true); // Capturing phase`
        },
        {
          title: 'Event Delegation',
          definition: 'A pattern where a single event listener is attached to a parent element to manage events for all its children (including those added dynamically). It leverages bubbling.',
          syntax: `document.getElementById("list").addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    console.log("Item clicked:", e.target.textContent);
  }
});`
        },
        {
          title: 'Default Actions',
          definition: '`preventDefault()` prevents the browser\'s default behavior for an event (e.g., stopping a form from submitting or a link from navigating).',
          syntax: `form.addEventListener("submit", (e) => {
  e.preventDefault(); // Stop page reload
});`
        }
      ],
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
        title: 'Event Delegation for Dyanmic Lists',
        code: `document.querySelector('#todo-list').addEventListener('click', (e) => {
  // Check if the clicked element (or one of its parents) is a delete button
  const start = e.target.closest('.delete-btn');
  if (start) {
    const todoId = start.dataset.id;
    deleteTodo(todoId);
  }
});
// Works for buttons added NOW and in the FUTURE`,
        explanation: 'Delegation relies on Bubbling. We catch the event at a higher level common ancestor.',
        difficulty: 'Medium'
      },
      {
        title: 'Custom Events',
        code: `const btn = document.querySelector('button');

// Dispatch
btn.addEventListener('click', () => {
  const event = new CustomEvent('login-success', { 
    detail: { user: 'Veera' },
    bubbles: true
  });
  btn.dispatchEvent(event);
});

// Listen higher up
document.body.addEventListener('login-success', (e) => {
  console.log('User logged in:', e.detail.user);
});`,
        explanation: 'CustomEvents allow components to communicate changes without being tightly coupled.',
        difficulty: 'Hard'
      },
      {
        title: 'One-Time Listener',
        code: `const btn = document.querySelector('#modal-close');
// Listener removes itself after first invocation
btn.addEventListener('click', () => {
  modal.close();
}, { once: true });`,
        explanation: 'The `{ once: true }` option is cleaner than manually calling `removeEventListener` inside the handler.',
        difficulty: 'Easy'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is the default event propagation phase in modern browsers?',
        type: 'multiple-choice',
        options: ['Bubbling', 'Capturing', 'Targeting', 'None'],
        correctAnswer: 'Bubbling',
        explanation: 'Events triggered on an element bubble up to its parents by default (unless `capture: true` is used).'
      },
      {
        id: 'q2',
        question: 'What does `event.stopPropagation()` do?',
        type: 'multiple-choice',
        options: ['Prevents default browser action', 'Stops the event from traveling further up/down the DOM', 'Cancels the event entirely', 'Refreshes the page'],
        correctAnswer: 'Stops the event from traveling further up/down the DOM',
        explanation: 'It prevents the event from reaching parent elements (bubbling) or children (capturing), but does not prevent default actions.'
      },
      {
        id: 'q3',
        question: 'Why uses Event Delegation?',
        type: 'multiple-choice',
        options: ['To reduce memory usage by having fewer listeners', 'To handle events on elements that don\'t exist yet', 'All of the above', 'None of the above'],
        correctAnswer: 'All of the above',
        explanation: 'Delegation attaches one listener to a parent to handle unlimited children (existing or future), saving memory and setup time.'
      },
      {
        id: 'q4',
        question: 'What is the difference between `target` and `currentTarget`?',
        type: 'multiple-choice',
        options: ['target is the element clicked; currentTarget is the element with the listener', 'They are always the same', 'target is the parent; currentTarget is the child', 'target is deprecated'],
        correctAnswer: 'target is the element clicked; currentTarget is the element with the listener',
        explanation: 'In delegation, `currentTarget` is the container (e.g., list), while `target` is the actual item clicked.'
      }
    ],
    challenges: {
      easy: {
        title: 'Click Alert',
        description: 'Attach a click event listener to `document.body` that logs "Clicked!".',
        starterCode: `function attachListener() {\n  // your code\n}`,
        solution: `function attachListener() {\n  document.body.addEventListener("click", () => console.log("Clicked!"));\n}`,
        testCases: [{ input: 'typeof attachListener', expectedOutput: '"function"' }],
        hints: ['Use `addEventListener("click", callback)`.']
      },
      medium: {
        title: 'Bubble Stopper',
        description: 'Attach a click listener to an element with ID "child" that stops the event from bubbling up to its parent.',
        starterCode: `function stopBubble() {\n  const child = document.getElementById("child");\n  // add listener and stop propagation\n}`,
        solution: `function stopBubble() {\n  const child = document.getElementById("child");\n  child.addEventListener("click", (e) => {\n    e.stopPropagation();\n  });\n}`,
        testCases: [{ input: 'typeof stopBubble', expectedOutput: '"function"' }],
        hints: ['Use `event.stopPropagation()`.']
      },
      hard: {
        title: 'Click Outside Directive',
        description: 'Implement a function that triggers a callback when the user clicks OUTSIDE of the provided element.',
        starterCode: `function onClickOutside(element, callback) {\n  document.addEventListener("click", (e) => {\n    if (!element.contains(e.target)) callback();\n  });\n}`,
        solution: `function onClickOutside(element, callback) {\n  document.addEventListener("click", (e) => {\n    if (!element.contains(e.target)) callback();\n  });\n}`,
        testCases: [{ input: '/* setup vars */ "logic check"', expectedOutput: '"logic check"' }],
        hints: ['Use `element.contains(event.target)` to check if the click was inside.']
      }
    },
    interviewQA: [
      {
        question: 'Explain Event Delegation.',
        answer: 'Delegation is a pattern where we add a single event listener to a parent element to manage events for all its children. It works because of Event Bubbling (events propagate up). This is efficient for dynamic content.'
      },
      {
        question: 'What is the difference between `stopPropagation` and `stopImmediatePropagation`?',
        answer: '`stopPropagation` stops the event from bubbling to parents. `stopImmediatePropagation` prevents bubbling AND stops any other listeners attached to the SAME element from running.'
      },
      {
        question: 'What is `e.preventDefault()` used for?',
        answer: 'It prevents the browser\'s default behavior for that event, such as submitting a form, following a link, or selecting text.'
      },
      {
        question: 'Can you listen to events in the Capturing phase?',
        answer: 'Yes, by passing `{ capture: true }` or `true` as the third argument to `addEventListener`. Capturing happens before Bubbling.'
      },
      {
        question: 'Mock Interview: Why is Delegation better?',
        answer: 'Interviewer: "Why attach a listener to a form instead of every input?"\nYou: "Performance. Attaching 100 listeners works but consumes more memory. One listener on the form handles inputs via `e.target`, and it automatically works for inputs added later via AJAX."'
      }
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
      subTopics: [
        {
          title: 'JSON (Serialization)',
          definition: 'JSON (JavaScript Object Notation) is a text-based format for representing structured data. `JSON.stringify()` converts objects to strings, and `JSON.parse()` converts strings back to objects.',
          syntax: `const user = { id: 1, name: "Veera" };
const jsonStr = JSON.stringify(user); // '{"id":1,"name":"Veera"}'
const original = JSON.parse(jsonStr);`
        },
        {
          title: 'LocalStorage',
          definition: 'A web storage mechanism that allows saving key-value pairs in a web browser. Data persists even after the browser window is closed.',
          syntax: `localStorage.setItem("theme", "dark");
const val = localStorage.getItem("theme");
localStorage.removeItem("theme");
localStorage.clear();`
        },
        {
          title: 'SessionStorage',
          definition: 'Similar to LocalStorage, but data is cleared when the page session ends (i.e., when the tab is closed). Useful for single-session data like temporary form inputs.',
          syntax: `sessionStorage.setItem("isLoggedIn", "true");
// Cleared when tab closes`
        },
        {
          title: 'Cookies vs Storage',
          definition: 'Cookies are small pieces of data (4KB) sent with every HTTP request, used for auth tokens. Storage is larger (5MB), client-side only, and never sent to the server automatically.',
          syntax: `document.cookie = "username=John; expires=...";`
        },
        {
          title: 'Storage Limits & Security',
          definition: 'Storage is limited (usually 5-10MB). It is synchronous, so large operations can block the main thread. Never store sensitive info (passwords) in client storage as it is accessible via JS (XSS attacks).',
          syntax: `// Bad Idea
localStorage.setItem("password", "12345"); // Vulnerable!`
        }
      ],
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
        title: 'Auto-Expiring Storage',
        code: `function setWithExpiry(key, value, ttl) {
  const item = {
    value: value,
    expiry: Date.now() + ttl,
  };
  localStorage.setItem(key, JSON.stringify(item));
}

function getWithExpiry(key) {
  const itemStr = localStorage.getItem(key);
  if (!itemStr) return null;
  
  const item = JSON.parse(itemStr);
  if (Date.now() > item.expiry) {
    localStorage.removeItem(key);
    return null;
  }
  return item.value;
}`,
        explanation: 'LocalStorage creates permanent data. This pattern adds a "Time To Live" (TTL) feature manually.',
        difficulty: 'Hard'
      },
      {
        title: 'Cross-Tab Sync',
        code: `// Tab A
localStorage.setItem('theme', 'dark');

// Tab B (Listen for changes from OTHER tabs)
window.addEventListener('storage', (e) => {
  if (e.key === 'theme') {
    applyTheme(e.newValue);
    console.log('Theme changed to', e.newValue);
  }
});`,
        explanation: 'The `storage` event fires on the `window` object whenever localStorage changes in *another* document from the same origin.',
        difficulty: 'Medium'
      },
      {
        title: 'Handling JSON Errors',
        code: `const safeParse = (str, fallback) => {
  try {
    return JSON.parse(str);
  } catch (e) {
    return fallback;
  }
};
const data = safeParse("I am not JSON", {}); 
console.log(data); // {} (fallback)`,
        explanation: 'Always wrap `JSON.parse` in a try/catch block if the input is untrusted or potentially malformed.',
        difficulty: 'Easy'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is the main difference between LocalStorage and SessionStorage?',
        type: 'multiple-choice',
        options: [
          'LocalStorage has a larger limit',
          'SessionStorage persists only as long as the tab/window is open',
          'LocalStorage sends data to the server',
          'There is no difference'
        ],
        correctAnswer: 'SessionStorage persists only as long as the tab/window is open',
        explanation: 'LocalStorage persists until explicitly deleted. SessionStorage is cleared when the page session ends.'
      },
      {
        id: 'q2',
        question: 'How do you store a JavaScript Object in LocalStorage?',
        type: 'multiple-choice',
        options: [
          'localStorage.setItem("key", obj)',
          'localStorage.setItem("key", obj.toString())',
          'localStorage.setItem("key", JSON.stringify(obj))',
          'localStorage.store("key", obj)'
        ],
        correctAnswer: 'localStorage.setItem("key", JSON.stringify(obj))',
        explanation: 'Storage only accepts strings. Storing an object directly results in "[object Object]". You must serialize it first.'
      },
      {
        id: 'q3',
        question: 'Why avoid storing sensitive data (like JWTs or passwords) in LocalStorage?',
        type: 'multiple-choice',
        options: [
          'It is too small',
          'It slows down the browser',
          'It is accessible to any JavaScript running on the page (XSS vulnerability)',
          'The data expires too quickly'
        ],
        correctAnswer: 'It is accessible to any JavaScript running on the page (XSS vulnerability)',
        explanation: 'If an attacker injects a script (XSS), they can easily read `localStorage` and steal tokens.'
      }
    ],
    challenges: {
      easy: {
        title: 'Basic Storage',
        description: 'Save the string `"Hello"` to `localStorage` under the key `"msg"`. Then read it back.',
        starterCode: `function storageTask() {\n  // your code\n}`,
        solution: `function storageTask() {\n  localStorage.setItem("msg", "Hello");\n  return localStorage.getItem("msg");\n}`,
        testCases: [{ input: 'storageTask()', expectedOutput: '"Hello"' }],
        hints: ['Use `localStorage.setItem(key, value)` and `getItem(key)`.']
      },
      medium: {
        title: 'Object Serialization',
        description: 'Store an object `{ id: 1 }` in `localStorage`. Remember that storage only accepts strings!',
        starterCode: `function saveObj(obj) {\n  // your code\n}`,
        solution: `function saveObj(obj) {\n  localStorage.setItem("user", JSON.stringify(obj));\n  return JSON.parse(localStorage.getItem("user")).id;\n}`,
        testCases: [{ input: 'saveObj({id: 1})', expectedOutput: '1' }],
        hints: ['Use `JSON.stringify` to save and `JSON.parse` to read.']
      },
      hard: {
        title: 'TTL Wrapper',
        description: 'Create a function that saves a value with an expiry timestamp. If `Date.now() > expiry`, the value is considered stale.',
        starterCode: `function setWithExpiry(key, value, ttl) {\n  // your code\n}`,
        solution: `function setWithExpiry(key, value, ttl) {\n  const item = { value, expiry: Date.now() + ttl };\n  localStorage.setItem(key, JSON.stringify(item));\n}`,
        testCases: [{ input: 'setWithExpiry("t", 1, 1000); JSON.parse(localStorage.getItem("t")).value', expectedOutput: '1' }],
        hints: ['Store an object containing both the value and the calculated expiry time.']
      }
    },
    interviewQA: [
      {
        question: 'Cookies vs LocalStorage vs SessionStorage?',
        answer: 'Cookies: Small (4KB), sent with every HTTP request (good for Auth), expire manually. LocalStorage: Large (5MB), client-side only, persistent. SessionStorage: Large (5MB), client-side only, clears on tab close.'
      },
      {
        question: 'What are the storage limits?',
        answer: 'Browsers typically limit LocalStorage and SessionStorage to about 5MB-10MB per origin. Cookies are limited to 4KB.'
      },
      {
        question: 'How to handle "QuotaExceededError"?',
        answer: 'Wrap `setItem` calls in a try-catch block. If storage is full, you might need to implement a cleanup strategy (e.g., removing old cache items) or warn the user.'
      }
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
      subTopics: [
        {
          title: 'The Call Stack',
          definition: 'A synchronous data structure that tracks function calls. It follows LIFO (Last In, First Out). Since JS is single-threaded, it has only one call stack.',
          syntax: `function first() { second(); }
function second() { console.log("Hi"); }
first();
// Stack: first() -> second() -> log() -> pop -> pop`
        },
        {
          title: 'The Event Loop',
          definition: 'The "traffic controller" of JavaScript. It constantly acts as a bridge between the Call Stack and the Callback Queue. If the Stack is empty, it moves the next task from the Queue to the Stack.',
          syntax: `// Loop logic pseudocode:
while (true) {
  if (stack.isEmpty() && !queue.isEmpty()) {
    stack.push(queue.shift());
  }
}`
        },
        {
          title: 'Macrotasks (Task Queue)',
          definition: 'Includes generic asynchronous tasks like `setTimeout`, `setInterval`, `setImmediate`, and I/O operations. These run AFTER the stack is empty and AFTER microtasks.',
          syntax: `setTimeout(() => console.log("Macro"), 0);`
        },
        {
          title: 'Microtasks (Job Queue)',
          definition: 'High-priority tasks that run immediately after the current operation finishes and BEFORE any macrotask. Includes `Promise.then`, `queueMicrotask`, and `MutationObserver`.',
          syntax: `Promise.resolve().then(() => console.log("Micro"));`
        },
        {
          title: 'Blocking the Loop',
          definition: 'If the Call Stack executes a slow synchronous loop, the Event Loop is "blocked", meaning interaction (clicks, scroll) and rendering freeze. This is why complex logic should be async.',
          syntax: `// FREEZES BROWSER
while(true) {}`
        }
      ],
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
        title: 'Macro vs Micro Tasks',
        code: `console.log('1. Script Start');

setTimeout(() => {
  console.log('4. Macrotask (Timeout)');
}, 0);

Promise.resolve().then(() => {
  console.log('3. Microtask (Promise)');
});

console.log('2. Script End');
// Output Order: 1, 2, 3, 4`,
        explanation: 'Synchronous code runs first. Then the Microtask queue (Promises) is drained completely. Finally, the Event Loop picks one task from the Macrotask queue.',
        difficulty: 'Hard'
      },
      {
        title: 'Scheduling with queueMicrotask',
        code: `console.log('Start');

queueMicrotask(() => {
  console.log('Microtask run');
});

console.log('End'); 
// Logs: Start -> End -> Microtask run`,
        explanation: '`queueMicrotask` allows you to schedule a function to run immediately after the current synchronous code finishes, before any rendering or timers.',
        difficulty: 'Medium'
      },
      {
        title: 'Blocking the Stack (Don\'t do this)',
        code: `const start = Date.now();
// Blocks the main thread for 1 second
while (Date.now() - start < 1000) {
  // Do nothing
}
console.log('Done waiting');`,
        explanation: 'This synchronous loop holds the Call Stack hostage. The browser cannot render or handle clicks during this time.',
        difficulty: 'Easy'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What happens if a Microtask schedules another Microtask recursively?',
        type: 'multiple-choice',
        options: ['The browser crashes/freezes', 'The Macrotask queue runs in between', 'The loop stops', 'It runs only once'],
        correctAnswer: 'The browser crashes/freezes',
        explanation: 'The Event Loop cannot move to the next Macrotask or Render until the Microtask queue is EMPTY. Infinite microtasks block the loop forever.'
      },
      {
        id: 'q2',
        question: 'Which of these has the lowest priority?',
        type: 'multiple-choice',
        options: ['Call Stack', 'Microtasks', 'Macrotasks (setTimeout)', 'Process.nextTick (Node)'],
        correctAnswer: 'Macrotasks (setTimeout)',
        explanation: 'Macrotasks run only after the Stack comes clear AND the Microtask queue is fully drained.'
      },
      {
        id: 'q3',
        question: 'Why is `setTimeout(fn, 0)` not actually 0ms?',
        type: 'multiple-choice',
        options: ['Browser minimum delay is ~4ms', 'It waits for Stack + Microtasks', 'It depends on CPU speed', 'All of the above'],
        correctAnswer: 'All of the above',
        explanation: 'It must wait for the stack to clear, microtasks to finish, and browsers enforce a minimum clamp (usually 4ms for nested timers).'
      }
    ],
    challenges: {
      easy: {
        title: 'Call Stack Sequence',
        description: 'Return a string representing the order of standard sync console logs: "A" then "B".',
        starterCode: `function getOrder() {\n  return "";\n}`,
        solution: `function getOrder() {\n  return "A, B";\n}`,
        testCases: [{ input: 'getOrder()', expectedOutput: '"A, B"' }],
        hints: ['Sync code executes top-to-bottom on the call stack.']
      },
      medium: {
        title: 'Microtask vs Macrotask',
        description: 'Complete the string sequence: 1 (Sync), 2 (Timeout), 3 (Promise). What is the order?',
        starterCode: `function getOrder() {\n  return "";\n}`,
        solution: `function getOrder() {\n  return "1, 3, 2";\n}`,
        testCases: [{ input: 'getOrder()', expectedOutput: '"1, 3, 2"' }],
        hints: ['Microtasks (Promises) run before Macrotasks (Timeout).']
      },
      hard: {
        title: 'Event Loop Predictor',
        description: 'Predict the output: Sync log "Start", Timeout "Timer", Promise "Micro", then Sync log "End".',
        starterCode: `function getOutput() {\n  return "";\n}`,
        solution: `function getOutput() {\n  return "Start, End, Micro, Timer";\n}`,
        testCases: [{ input: 'getOutput()', expectedOutput: '"Start, End, Micro, Timer"' }],
        hints: ['Even with 0ms, setTimeouts must wait for the current script and microtasks to finish.']
      }
    },
    interviewQA: [
      {
        question: 'What is the "Call Stack"?',
        answer: 'A LIFO (Last In, First Out) data structure that records where in the program we are. If we step into a function, we push it to the stack. If we return, we pop it off.'
      },
      {
        question: 'Does JavaScript run in parallel?',
        answer: 'No, the JS runtime (V8) is single-threaded. Concurrency is achieved via the Event Loop managing asynchronous callbacks, but code execution is always sequential on the main thread.'
      },
      {
        question: 'Why does the UI freeze?',
        answer: 'Because the Browser Renderer and JS execution share the same main thread. If JS is busy processing a long loop (blocking stack), the renderer cannot paint updates.'
      }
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
      subTopics: [
        {
          title: 'Promise States',
          definition: 'A Promise can be in one of three states: "pending" (initial), "fulfilled" (success), or "rejected" (failure). Once settled, it cannot change state.',
          syntax: `const p = new Promise((resolve, reject) => {
  // Pending...
  resolve("Success"); // Fulfilled
  // reject("Error"); // Rejected
});`
        },
        {
          title: 'Chaining (.then)',
          definition: 'Method used to handle the resolved value. It returns a NEW Promise, allowing for chaining. If you return a value, the next `.then` receives it.',
          syntax: `fetchData()
  .then(data => data.id)
  .then(id => fetchUser(id))
  .then(user => console.log(user));`
        },
        {
          title: 'Error Handling (.catch)',
          definition: 'Catches any rejection that occurs in the chain above it. It acts like a "catch" block in a try/catch statement.',
          syntax: `doWork()
  .then(result => process(result))
  .catch(error => {
    // Handles errors from doWork OR process
    console.error(error);
  });`
        },
        {
          title: 'Cleanup (.finally)',
          definition: 'A callback that executes when the promise is settled, regardless of outcome. useful for cleanup (e.g., hiding a loading spinner).',
          syntax: `loadData()
  .finally(() => setIsLoading(false));`
        }
      ],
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
        title: 'Parallel vs Fail-Fast (Promise.all)',
        code: `const p1 = new Promise(r => setTimeout(() => r('One'), 1000));
const p2 = new Promise(r => setTimeout(() => r('Two'), 2000));
const pFail = new Promise((_, r) => setTimeout(() => r('Boom!'), 500));

// Fails immediately at 500ms
Promise.all([p1, p2, pFail])
  .then(console.log)
  .catch(err => console.log('Error:', err));

// Waits for ALL (even failures)
Promise.allSettled([p1, p2, pFail])
  .then(results => console.log(results));
// [{status: 'fulfilled', ...}, {status: 'fulfilled', ...}, {status: 'rejected', reason: 'Boom'}]`,
        explanation: '`Promise.all` fails fast if ANY promise rejects. `Promise.allSettled` waits for all to finish, providing a status report.',
        difficulty: 'Medium'
      },
      {
        title: 'Promise.race (Timeout Pattern)',
        code: `const fetchData = () => new Promise(r => setTimeout(() => r('Data'), 5000));
const timeout = () => new Promise((_, r) => setTimeout(() => r('Timeout!'), 1000));

Promise.race([fetchData(), timeout()])
  .then(console.log)
  .catch(console.error); // "Timeout!"`,
        explanation: '`Promise.race` settles with the result of the FIRST promise to settle (resolve or reject). Useful for adding timeouts to network requests.',
        difficulty: 'Medium'
      },
      {
        title: 'Promisification',
        code: `// Converting standard callback-style to Promise
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

wait(1000).then(() => console.log("1s later"));`,
        explanation: 'Wrapping old callback-based APIs (like setTimeout or fs.readFile) in a Promise constructor makes them easier to use.',
        difficulty: 'Easy'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What happens if you call `resolve("A")` and then `reject("B")` in the same Promise?',
        type: 'multiple-choice',
        options: ['It resolves with "A" and ignores "B"', 'It rejects with "B" and ignores "A"', 'It returns both', 'It throws a Race Condition error'],
        correctAnswer: 'It resolves with "A" and ignores "B"',
        explanation: 'A Promise state is settled once resolved or rejected. Subsequent calls to resolve/reject are ignored.'
      },
      {
        id: 'q2',
        question: 'What is the return value of `.catch()`?',
        type: 'multiple-choice',
        options: ['undefined', 'The error object', 'A new Promise', 'The original Promise'],
        correctAnswer: 'A new Promise',
        explanation: '`.catch()` is just like `.then()`, but handles rejections. It returns a new Promise that resolves (unless you throw inside it).'
      },
      {
        id: 'q3',
        question: 'Which static method takes an array of Promises and returns a single Promise that fulfills when ALL fulfill?',
        type: 'multiple-choice',
        options: ['Promise.all()', 'Promise.race()', 'Promise.any()', 'Promise.allSettled()'],
        correctAnswer: 'Promise.all()',
        explanation: '`Promise.all` waits for everyone to succeed. If one fails, the whole thing fails immediately.'
      }
    ],
    challenges: {
      easy: {
        title: 'Promise State',
        description: 'Update the function to resolve with "Success" and reject with "Error".',
        starterCode: `function check(shouldSuccess) {\n  return new Promise((resolve, reject) => {\n    // your code\n  });\n}`,
        solution: `function check(shouldSuccess) {\n  return new Promise((resolve, reject) => {\n    if (shouldSuccess) resolve("Success");\n    else reject("Error");\n  });\n}`,
        testCases: [{ input: 'check(true)', expectedOutput: '"Success"' }],
        hints: ['Use `resolve(value)` and `reject(reason)`.']
      },
      medium: {
        title: 'Chaining Transformation',
        description: 'Chain a `.then()` to multiply the resolved value by 2.',
        starterCode: `function doublePromise(p) {\n  return p.then(val => val * 2);\n}`,
        solution: `function doublePromise(p) {\n  return p.then(val => val * 2);\n}`,
        testCases: [{ input: 'doublePromise(Promise.resolve(5))', expectedOutput: '10' }],
        hints: ['Use `.then()` and return the result.']
      },
      hard: {
        title: 'Promisification',
        description: 'Promisify the `setTimeout` function. `wait(ms)` should return a Promise that resolves after `ms`.',
        starterCode: `function wait(ms) {\n  // your code\n}`,
        solution: `function wait(ms) {\n  return new Promise(resolve => setTimeout(resolve, ms));\n}`,
        testCases: [{ input: 'typeof wait(100)', expectedOutput: '"object"' }],
        hints: ['Wrap the asynchronous `setTimeout` in the `new Promise` constructor.']
      }
    },
    interviewQA: [
      {
        question: 'What is the "Microtask Queue"?',
        answer: 'It is a queue for high-priority tasks (Promises, queueMicrotask, MutationObserver). The Event Loop processes the ENTIRE Microtask queue before moving to the next Macrotask (setTimeout, I/O) or rendering.'
      },
      {
        question: 'Explain "Promise Hell" vs "Callback Hell".',
        answer: 'Callback Hell is deeply nested callbacks (`fn(res, () => fn2(..))`). Promises flatten this into a chain (`.then().then()`). However, deeply nested `.then()` calls can still look messy ("Promise Hell"), which is why `async/await` is preferred.'
      },
      {
        question: 'Can you pause execution using a Promise?',
        answer: 'Yes, by awaiting a Promise that resolves after a timeout: `await new Promise(r => setTimeout(r, 1000))`.'
      }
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
      subTopics: [
        {
          title: 'The "async" Keyword',
          definition: 'Keywords placed before a function to ensure it always returns a Promise. If the function returns a value, the Promise is resolved with that value. If it throws an error, the Promise is rejected.',
          syntax: `async function hello() {
  return "World";
}
hello().then(console.log); // "World"`
        },
        {
          title: 'The "await" Keyword',
          definition: 'Used only inside `async` functions to pause execution until a Promise settles. This makes asynchronous code read like synchronous code.',
          syntax: `async function getUser() {
  const user = await fetch('/api/user'); // Pauses here
  console.log(user); // Runs after fetch is done
}`
        },
        {
          title: 'Error Handling (Try/Catch)',
          definition: 'Since `await` pauses execution, we can use standard `try/catch` blocks to handle errors (rejected promises), just like synchronous code.',
          syntax: `async function getData() {
  try {
    const res = await fetch(url);
  } catch (err) {
    console.error("Failed:", err);
  }
}`
        },
        {
          title: 'Parallel Execution',
          definition: 'Be careful! Using `await` sequentially on independent promises is slow. Trigger them all at once (e.g., via `Promise.all`) and then await the results for parallelism.',
          syntax: `// Slow (Sequential)
// await a(); await b();

// Fast (Parallel)
const [resA, resB] = await Promise.all([a(), b()]);`
        }
      ],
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
        title: 'Sequential vs Parallel',
        code: `const sleep = ms => new Promise(r => setTimeout(r, ms));

async function sequential() {
  // Takes 2 seconds total
  await sleep(1000);
  await sleep(1000);
  console.log('Seq Done');
}

async function parallel() {
  // Takes 1 second total
  const p1 = sleep(1000);
  const p2 = sleep(1000);
  await Promise.all([p1, p2]);
  console.log('Par Done');
}`,
        explanation: 'In `parallel`, we start both timers immediately and then await both results. In `sequential`, we wait for one to finish before starting the next.',
        difficulty: 'Medium'
      },
      {
        title: 'Robust Fetch Wrapper',
        code: `async function fetchJSON(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(\`HTTP \${response.status}\`);
    }
    return await response.json();
  } catch (err) {
    console.error('Fetch failed:', err.message);
    return null; // Graceful fallback
  }
}`,
        explanation: 'Handling network errors (catch) and HTTP errors (response.ok) in one reusable function.',
        difficulty: 'Medium'
      },
      {
        title: 'Top-Level Await (Modules)',
        code: `// In a module file (.mjs or type="module")
const response = await fetch('/api/config');
const config = await response.json();

export default config;`,
        explanation: 'Top-level await allows you to use await outside of async functions at the top level of modules.',
        difficulty: 'Easy'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What does an `async` function return if you return `5` inside it?',
        type: 'multiple-choice',
        options: ['5', 'Promise<5>', 'undefined', 'It throws an error'],
        correctAnswer: 'Promise<5>',
        explanation: 'Async functions always wrap their return value in `Promise.resolve()`. If you throw, it returns a rejected Promise.'
      },
      {
        id: 'q2',
        question: 'Why avoid `await` inside a `forEach` loop?',
        type: 'multiple-choice',
        options: ['It throws a syntax error', 'It runs essentially in parallel but does not wait for the loop to finish', 'It blocks the thread', 'It is fine to use'],
        correctAnswer: 'It runs essentially in parallel but does not wait for the loop to finish',
        explanation: '`forEach` takes a synchronous callback. It fires off the async callbacks but returns immediately, so code after the loop runs before the async work is done. Use `for...of` instead.'
      },
      {
        id: 'q3',
        question: 'How do you run two async tasks in parallel using await?',
        type: 'multiple-choice',
        options: ['await task1(); await task2();', 'await Promise.all([task1(), task2()]);', 'task1().then(task2)', 'await (task1 + task2)'],
        correctAnswer: 'await Promise.all([task1(), task2()]);',
        explanation: 'Awaiting them sequentially pauses for each one. `Promise.all` starts both and waits for the combined result.'
      }
    ],
    challenges: {
      easy: {
        title: 'Basic Await',
        description: 'Update the function to use `await` to get the value from the promise `p`.',
        starterCode: `async function getValue(p) {\n  return p;\n}`,
        solution: `async function getValue(p) {\n  const res = await p;\n  return res;\n}`,
        testCases: [{ input: 'getValue(Promise.resolve(10))', expectedOutput: '10' }],
        hints: ['Add the `await` keyword before `p`.']
      },
      medium: {
        title: 'Async Error Handling',
        description: 'Use `try/catch` to handle a rejection. If `p` rejects, return the string "ErrorCaught".',
        starterCode: `async function handleError(p) {\n  // your code\n}`,
        solution: `async function handleError(p) {\n  try {\n    return await p;\n  } catch (e) {\n    return "ErrorCaught";\n  }\n}`,
        testCases: [{ input: 'handleError(Promise.reject())', expectedOutput: '"ErrorCaught"' }],
        hints: ['Wrap the `await` in a `try/catch` block.']
      },
      hard: {
        title: 'Sequential to Parallel',
        description: 'Given two async functions `a()` and `b()`, run them in parallel and return their results as an array `[resA, resB]`.',
        starterCode: `async function runAll(a, b) {\n  // your code\n}`,
        solution: `async function runAll(a, b) {\n  return await Promise.all([a(), b()]);\n}`,
        testCases: [{ input: 'runAll(async ()=>1, async ()=>2)', expectedOutput: '[1, 2]' }],
        hints: ['Use `Promise.all()` with `await`.']
      }
    },
    interviewQA: [
      {
        question: 'Is `await` blocking?',
        answer: 'It blocks the *local* function execution (suspends it), but it does NOT block the main thread. The Event Loop continues to run other tasks while waiting for the Promise to settle.'
      },
      {
        question: 'Difference between `for...of` and `forEach` with async?',
        answer: '`for...of` with `await` pauses the loop for each iteration (sequential). `forEach` fires all iterations immediately and does not wait, often leading to unhandled errors or incorrect timing.'
      },
      {
        question: 'Can you use `await` at the top level?',
        answer: 'Yes, but only in ES Modules (files with `.mjs` extension or `<script type="module">`). In CommonJS or older scripts, `await` must be inside an `async` function.'
      }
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
      subTopics: [
        {
          title: 'Promise.all()',
          definition: 'Takes an iterable of promises and returns a single Promise that resolves to an array of results. It rejects immediately if ANY of the input promises reject (fail-fast).',
          syntax: `Promise.all([fetch(u1), fetch(u2)])
  .then(([res1, res2]) => ...)
  .catch(err => console.log("One failed!"));`
        },
        {
          title: 'Promise.allSettled()',
          definition: 'Waits for all promises to finish, regardless of whether they succeeded or failed. It returns an array of objects describing the outcome of each promise (`{ status: "fulfilled", value: ... }` or `{ status: "rejected", reason: ... }`).',
          syntax: `Promise.allSettled([p1, p2]).then(results => {
  results.forEach(res => console.log(res.status));
});`
        },
        {
          title: 'Promise.race()',
          definition: 'Returns a promise that settles as soon as the FIRST promise in the iterable settles (either fulfills or rejects). Useful for timeouts.',
          syntax: `const timeout = new Promise((_, rej) => setTimeout(rej, 5000));
Promise.race([fetchData(), timeout]);`
        },
        {
          title: 'Promise.any()',
          definition: 'Returns a promise that fulfills as soon as ANY of the input promises fulfills. It only rejects if ALL input promises reject (AggregateError).',
          syntax: `Promise.any([mirror1, mirror2, mirror3])
  .then(firstSuccess => console.log(firstSuccess));`
        }
      ],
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
        title: 'Fastest Mirror (Promise.any)',
        code: `const mirrors = [
  fetch('https://server-a.com/data'), // Slow
  fetch('https://server-b.com/data'), // Fast
  fetch('https://server-c.com/data')  // Offline
];

// Returns the first SUCCESSFUL response
Promise.any(mirrors)
  .then(resp => console.log('Got data from fastest server'))
  .catch(err => console.error('All servers down', err));`,
        explanation: '`Promise.any` (ES2021) is great for redundancy. It ignores failures until/unless every single promise fails.',
        difficulty: 'Medium'
      },
      {
        title: 'Batched Requests (allSettled)',
        code: `const ids = [1, 2, 3, 4, 5];
const requests = ids.map(id => fetch(\`/user/\${id}\`));

// Wait for all, then process results
const results = await Promise.allSettled(requests);

const successful = results
  .filter(r => r.status === 'fulfilled')
  .map(r => r.value);
  
const failed = results
  .filter(r => r.status === 'rejected')
  .map(r => r.reason);`,
        explanation: 'Unlike `Promise.all`, this pattern allows your UI to show partial data instead of crashing completely if one request fails.',
        difficulty: 'Medium'
      },
      {
        title: 'Timeout Guard',
        code: `const withTimeout = (promise, ms) => {
  const timeout = new Promise((_, reject) => 
    setTimeout(() => reject(new Error('Timed out')), ms)
  );
  return Promise.race([promise, timeout]);
};

withTimeout(fetch('/large-file'), 1000)
  .catch(console.error); // Error: Timed out`,
        explanation: 'Using `Promise.race` to enforce a maximum duration for an async task.',
        difficulty: 'Easy'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which method waits for the FIRST successful promise and ignores rejections (unless all fail)?',
        type: 'multiple-choice',
        options: ['Promise.race()', 'Promise.any()', 'Promise.all()', 'Promise.allSettled()'],
        correctAnswer: 'Promise.any()',
        explanation: '`Promise.any` (ES2021) returns the first fulfilled promise. `Promise.race` returns the first settled (fulfilled OR rejected).'
      },
      {
        id: 'q2',
        question: 'What is the return value of `Promise.allSettled()`?',
        type: 'multiple-choice',
        options: [
          'An array of values',
          'A single resolved value',
          'An array of objects with status and value/reason',
          'An AggegateError'
        ],
        correctAnswer: 'An array of objects with status and value/reason',
        explanation: 'It returns an object like `{ status: "fulfilled", value: ... }` or `{ status: "rejected", reason: ... }` for every input promise.'
      },
      {
        id: 'q3',
        question: 'If `Promise.all([p1, p2])` rejects, what happens to p2 if p1 failed?',
        type: 'multiple-choice',
        options: ['p2 is cancelled', 'p2 continues running but its result is ignored', 'p2 pauses', 'p2 throws an error'],
        correctAnswer: 'p2 continues running but its result is ignored',
        explanation: 'Promises cannot be cancelled externally standardly. `Promise.all` rejects immediately, but the background work of the other promises continues silently.'
      }
    ],
    challenges: {
      easy: {
        title: 'Promise.all Basics',
        description: 'Wait for two simple promises to resolve and return their results as an array.',
        starterCode: `function getResults(p1, p2) {\n  // your code\n}`,
        solution: `function getResults(p1, p2) {\n  return Promise.all([p1, p2]);\n}`,
        testCases: [{ input: 'getResults(Promise.resolve(1), Promise.resolve(2))', expectedOutput: '[1, 2]' }],
        hints: ['Use `Promise.all([p1, p2])`.']
      },
      medium: {
        title: 'Any Success',
        description: 'Return the first promise that succeeds. If all fail, the returned promise should reflect that.',
        starterCode: `function getFirstSuccess(arr) {\n  // your code\n}`,
        solution: `function getFirstSuccess(arr) {\n  return Promise.any(arr);\n}`,
        testCases: [{ input: 'getFirstSuccess([Promise.reject(1), Promise.resolve(2)])', expectedOutput: '2' }],
        hints: ['Use `Promise.any()`.']
      },
      hard: {
        title: 'Race with Timeout',
        description: 'Implement a timeout. If the work takes longer than `ms`, reject with "Timeout".',
        starterCode: `function withTimeout(promise, ms) {\n  // your code\n}`,
        solution: `function withTimeout(promise, ms) {\n  const timeout = new Promise((_, reject) => setTimeout(() => reject("Timeout"), ms));\n  return Promise.race([promise, timeout]);\n}`,
        testCases: [{ input: 'withTimeout(new Promise(r => setTimeout(() => r(1), 100)), 50).catch(e => e)', expectedOutput: '"Timeout"' }],
        hints: ['Use `Promise.race()` with a timer-based rejection.']
      }
    },
    interviewQA: [
      {
        question: 'Difference between `Promise.all()` and `Promise.allSettled()`?',
        answer: '`- `Promise.all()` short-circuits (fails fast) if ANY promise rejects. It is useful when tasks are dependent on each other.\n- `Promise.allSettled()` waits for ALL promises to complete, regardless of success or failure. It is useful for independent tasks where you want to know the result of each.'
      },
      {
        question: 'What is `Promise.any()` used for?',
        answer: 'It is useful for redundancy (e.g., requesting the same resource from multiple mirrors/CDNs). You only need the first successful response and can ignore the failures unless they ALL fail.'
      },
      {
        question: 'Why is `Promise.race()` essentially different from `any`?',
        answer: '`race` settles on the FIRST result, even if it is an ERROR. `any` ignores errors until it finds a success. `race` is good for timeouts (errors matter), `any` is good for finding a working resource.'
      }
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
      subTopics: [
        {
          title: 'Export Syntax',
          definition: 'How to make variables, functions, or classes available to other files. Can be `named` (multiple per file) or `default` (one per file).',
          syntax: `export const PI = 3.14; // Named
export function add(a, b) { return a + b; }
export default class User { ... } // Default`
        },
        {
          title: 'Import Syntax',
          definition: 'How to consume code exported from another module. Curly braces `{}` are used for named exports; no braces for default exports.',
          syntax: `import User, { PI, add as sum } from './math.js';
// 'User' is default, 'PI' is named, 'add' renamed to 'sum'`
        },
        {
          title: 'Dynamic Imports',
          definition: 'Function-like syntax `import()` that returns a promise. It allows loading modules on demand (lazy loading) instead of at startup, improving performance.',
          syntax: `button.onclick = async () => {
  const module = await import('./heavy-feature.js');
  module.init();
};`
        },
        {
          title: 'Module Features',
          definition: 'Modules automatically run in "strict mode". They have their own top-level scope (not global). Variable values are "live bindings" (if the exporter changes the value, the importer sees it).',
          syntax: `// this is undefined at top level
// var x = 1; // x is NOT on window object`
        }
      ],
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
        title: 'Lazy Loading (Code Splitting)',
        code: `document.getElementById('btn').addEventListener('click', async () => {
  // Only load this file when the user clicks!
  const { Chart } = await import('./heavy-chart-lib.js');
  Chart.render();
});`,
        explanation: 'Dynamic imports help reduce the initial download size of your application by loading non-critical code on demand.',
        difficulty: 'Medium'
      },
      {
        title: 'Live Bindings',
        code: `// counter.js
export let count = 0;
export const increment = () => count++;

// main.js
import { count, increment } from './counter.js';
console.log(count); // 0
increment();
console.log(count); // 1 (The binding is live!)`,
        explanation: 'In ESM, imports are references to the exported values, not copies. If the module creates a side effect that updates the variable, the importer sees it.',
        difficulty: 'Hard'
      },
      {
        title: 'Singleton Pattern (Default Export)',
        code: `// store.js
class Store {
  constructor() { this.data = {}; }
}
export default new Store(); // Exporting an INSTANCE

// file1.js -> imports inst
// file2.js -> imports SAME inst`,
        explanation: 'Modules are cached. Importing them in multiple places yields the exact same instance, making them natural Singletons.',
        difficulty: 'Easy'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which is valid syntax for importing a default export together with named exports?',
        type: 'multiple-choice',
        options: [
          'import Default, { Named } from "./mod"',
          'import { Default, Named } from "./mod"',
          'import Default + { Named } from "./mod"',
          'import * as Default from "./mod"'
        ],
        correctAnswer: 'import Default, { Named } from "./mod"',
        explanation: 'Default exports are outside the curly braces. Named exports are inside.'
      },
      {
        id: 'q2',
        question: 'What does `await import("./module.js")` return?',
        type: 'multiple-choice',
        options: ['The default export only', 'A Module Namespace Object (promise)', 'undefined', 'The module source code string'],
        correctAnswer: 'A Module Namespace Object (promise)',
        explanation: 'It resolves to a namespace object containing all exports: `{ default: ..., named: ... }`.'
      },
      {
        id: 'q3',
        question: 'How do "Live Bindings" work in ESM?',
        type: 'multiple-choice',
        options: [
          'Imports are copies of values',
          'Imports are always references to the current value in the exporting module',
          'Imports are immutable snapshots',
          'Bindings update only on page reload'
        ],
        correctAnswer: 'Imports are always references to the current value in the exporting module',
        explanation: 'If the exporting module updates a variable (e.g. increments a counter), the importing module sees the new value immediately.'
      }
    ],
    challenges: {
      easy: {
        title: 'Named Export',
        description: 'Create an export named `PI` with value `3.14`.',
        starterCode: `// Write your export here`,
        solution: `export const PI = 3.14;`,
        testCases: [{ input: 'PI', expectedOutput: '3.14' }],
        hints: ['Use the `export const` syntax.']
      },
      medium: {
        title: 'Mixed Exports',
        description: 'Export a function `multiply(a, b)` as default and a constant `VERSION` as named.',
        starterCode: `// Write your code here`,
        solution: `export default function multiply(a, b) { return a * b; }\nexport const VERSION = '1.0';`,
        testCases: [{ input: 'multiply(2,3)', expectedOutput: '6' }],
        hints: ['Use `export default function` and `export const`.']
      },
      hard: {
        title: 'Re-exporting',
        description: 'Re-export everything from a hypothetical module `./math` but rename `add` to `sum`.',
        starterCode: `// Write your re-export here`,
        solution: `export * from './math';\nexport { add as sum } from './math';`,
        testCases: [{ input: '"syntax_check"', expectedOutput: '"syntax_check"' }],
        hints: ['Use `export { ... as ... } from ...`']
      }
    },
    interviewQA: [
      {
        question: 'What is the main difference between "Default" and "Named" exports?',
        answer: 'You can have only ONE default export per file, but multiple named exports. Default imports can be named anything (`import AnyName from ...`), while named imports must match the exported name (`import { exactName } from ...`) unless renamed with `as`.'
      },
      {
        question: 'How do "Live Bindings" differ from CommonJS?',
        answer: 'In CommonJS, `require` returns a COPY of the value at the time of require. In ESM, imports are live READ-ONLY references. If the original module changes a variable, the importer sees the change. This is critical for circular dependencies.'
      },
      {
        question: 'What is "Tree Shaking" and why does it need ESM?',
        answer: 'Tree Shaking is the process of removing unused code from the final bundle. It relies on the static structure of ESM (static imports/exports) to determine precisely which exports are used, which is difficult/impossible with dynamic CommonJS `require`.'
      }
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
      subTopics: [
        {
          title: 'Map vs Object',
          definition: 'A `Map` allows keys of ANY type (including objects/functions) and preserves insertion order. `Objects` are limited to string/symbol keys and do not guarantee order (historically).',
          syntax: `const map = new Map();
map.set(123, "Number Key"); // valid
map.set(document, "DOM Element Key"); // valid`
        },
        {
          title: 'Set Features',
          definition: 'A collection of UNIQUE values. Adding a duplicate value does nothing. Useful for removing duplicates from arrays efficiently.',
          syntax: `const unique = new Set([1, 2, 2, 3]); // {1, 2, 3}
const hasTwo = unique.has(2); // true`
        },
        {
          title: 'Iteration',
          definition: 'Maps and Sets are Iterables, meaning you can loop directly with `for...of` or use `.forEach()`.',
          syntax: `for (const [key, value] of map) {
  console.log(key, value);
}`
        },
        {
          title: 'WeakMap & WeakSet',
          definition: 'Variants that hold "weak" references to objects, meaning if the object is not referenced anywhere else, it can be garbage collected. Keys must be objects.',
          syntax: `let obj = { data: "temp" };
const weak = new WeakMap();
weak.set(obj, "metadata");
obj = null; // Entry in weak map is auto-removed`
        }
      ],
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
        title: 'Map vs Object Keys',
        code: `const map = new Map();
const objKey = { id: 1 };
const funcKey = () => {};

map.set(objKey, 'User Data');
map.set(funcKey, 'Function Config');

console.log(map.get(objKey)); // "User Data"
// Objects would convert keys to "[object Object]" string!`,
        explanation: 'Map does not coerce keys to strings. This allows you to associate data directly with objects or functions.',
        difficulty: 'Medium'
      },
      {
        title: 'Set for Unique Values',
        code: `const tags = ['js', 'css', 'js', 'html', 'css'];
const uniqueTags = new Set(tags);

// Add new tag
uniqueTags.add('js'); // duplicate ignored
uniqueTags.add('ts');

console.log([...uniqueTags]); // ['js', 'css', 'html', 'ts']`,
        explanation: 'Sets enforce uniqueness automatically. They are typically faster than Arrays for checking existence (`.has()` is O(1)).',
        difficulty: 'Easy'
      },
      {
        title: 'Private Data with WeakMap',
        code: `const privates = new WeakMap();

class User {
  constructor(name) {
    privates.set(this, { secret: '123' });
    this.name = name;
  }
  
  getSecret() {
    return privates.get(this).secret;
  }
}
// The secret data is automatically garbage collected when the User instance is nullified.`,
        explanation: 'WeakMap hold "weak" references to keys (objects). This prevents memory leaks by allowing the key to be GC\'d.',
        difficulty: 'Hard'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is a key difference between `Map` and `Object`?',
        type: 'multiple-choice',
        options: [
          'Map keys can be any type (objects, functions), Object keys are strings/symbols',
          'Map does not maintain order',
          'Object matches keys by reference',
          'Map is slower'
        ],
        correctAnswer: 'Map keys can be any type (objects, functions), Object keys are strings/symbols',
        explanation: 'Objects implicitly convert keys to strings (e.g., `obj[{}]` becomes `obj["[object Object]"]`). Maps allow actual objects as keys.'
      },
      {
        id: 'q2',
        question: 'Which method efficiently removes duplicates from an array?',
        type: 'multiple-choice',
        options: ['Array.filter', 'new Set(array)', 'Array.map', 'Array.reduce'],
        correctAnswer: 'new Set(array)',
        explanation: '`[...new Set(array)]` or `Array.from(new Set(array))` is the standard one-liner to deduplicate.'
      },
      {
        id: 'q3',
        question: 'Why are `WeakMap` keys required to be objects?',
        type: 'multiple-choice',
        options: [
          'To ensure uniqueness',
          'Because primitives are passed by value and cannot be garbage collected independently',
          'It is a bug in JS',
          'To make it faster'
        ],
        correctAnswer: 'Because primitives are passed by value and cannot be garbage collected independently',
        explanation: 'The "Weak" part means it holds a weak reference to the *object*. If the object is removed from memory, the entry is gone. Primitives like `1` or `"hello"` differ in lifecycle management.'
      }
    ],
    challenges: {
      easy: {
        title: 'Deduplicate Array',
        description: 'Use a `Set` to remove duplicates from an array [1, 2, 2, 3, 4, 4].',
        starterCode: `function dedupe(arr) {\n  return [...new Set(arr)];\n}`,
        solution: `function dedupe(arr) {\n  return Array.from(new Set(arr));\n}`,
        testCases: [{ input: 'dedupe([1,2,2,3])', expectedOutput: '[1,2,3]' }],
        hints: ['The `new Set(arr)` constructor handles uniqueness.']
      },
      medium: {
        title: 'Map Storage',
        description: 'Implement a function that stores key-value pairs in a `Map` and returns the value for a given key.',
        starterCode: `const myMap = new Map();\nfunction getValue(key) {\n  // your code\n}`,
        solution: `const myMap = new Map();\nfunction getValue(key) {\n  return myMap.get(key);\n}`,
        testCases: [{ input: 'myMap.set("a", 1); getValue("a")', expectedOutput: '1' }],
        hints: ['Use `.set()` and `.get()` methods.']
      },
      hard: {
        title: 'LRU Cache (Mini)',
        description: 'Use a `Map` to track access order. When adding a key, if it exists, delete and re-add it to move it to the end (most recent).',
        starterCode: `const cache = new Map();\nfunction update(key) {\n  // your code\n}`,
        solution: `const cache = new Map();\nfunction update(key) {\n  if (cache.has(key)) cache.delete(key);\n  cache.set(key, true);\n}`,
        testCases: [{ input: 'update("a"); update("b"); update("a"); [...cache.keys()][1]', expectedOutput: '"a"' }],
        hints: ['Deleting and setting a key in a Map moves it to the end of insertion order.']
      }
    },
    interviewQA: [
      {
        question: 'Why uses `Map` over `Object` for frequent additions/removals?',
        answer: '`Map` is optimized for frequent additions and removals of key-value pairs. It also has a built-in `.size` property, whereas calculating the size of an Object requires `Object.keys(obj).length` (O(N)).'
      },
      {
        question: 'What is the main use case for `WeakSet`?',
        answer: 'WeakSet is useful for tagging objects without preventing them from being garbage collected. For example, marking an object as "visited" in a circular reference check or "readonly" without modifying the object itself.'
      },
      {
        question: 'Explain the difference between `null` and `undefined` in the context of Maps?',
        answer: 'Both `null` and `undefined` can be used as keys in a Map, and they are distinct keys. In an Object, `null` and `undefined` would both be converted to strings explicitly if used as keys.'
      }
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
      subTopics: [
        {
          title: 'Optional Chaining (?.)',
          definition: 'A safe way to access nested object properties. If a reference is null or undefined, the expression short-circuits and returns `undefined` instead of throwing an error.',
          syntax: `const street = user?.address?.street;
// Works even if user or address is missing`
        },
        {
          title: 'Nullish Coalescing (??)',
          definition: 'A logical operator that returns the right-hand side operand ONLY when the left-hand side is `null` or `undefined`. Unlike `||`, it does not fallback for `0`, `""`, or `false`.',
          syntax: `const limit = config.limit ?? 10;
// If limit is 0, it stays 0 (10 would be incorrect)`
        },
        {
          title: 'Logical Assignment (??=, ||=, &&=)',
          definition: 'Combines logical operations with assignment. `x ??= y` assigns `y` to `x` only if `x` is null/undefined.',
          syntax: `let opts = { timeout: 0 };
opts.timeout ??= 3000; // remains 0
opts.retries ??= 3; // becomes 3`
        },
        {
          title: 'Numeric Separators (_)',
          definition: 'Allows using underscores `_` as separators in numeric literals to improve readability. The separators are ignored at runtime.',
          syntax: `const money = 1_000_000; // Same as 1000000`
        }
      ],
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
        title: 'Safe Deep Access (Optional Chaining)',
        code: `const response = {
  data: null // or undefined
};

// Old way: Error if data is null
// const name = response.data.list[0].name; 

// New way: Returns undefined, no error
const name = response.data?.list?.[0]?.name;
console.log(name); // undefined`,
        explanation: '`?.` immediately stops evaluation and returns `undefined` if the part before it is null or undefined.',
        difficulty: 'Easy'
      },
      {
        title: 'Defaults with Nullish Coalescing',
        code: `const config = {
  animationDuration: 0, // 0 is a valid duration!
  showSidebar: false
};

// Using || (Bad - treats 0/false as missing)
const duration = config.animationDuration || 300; // 300 (Wrong!)

// Using ?? (Good - only checks null/undefined)
const correctDuration = config.animationDuration ?? 300; // 0 (Correct!)`,
        explanation: '`??` is safer than `||` when 0, false, or empty strings are valid values.',
        difficulty: 'Medium'
      },
      {
        title: 'Numeric Separators & BigInt',
        code: `const budget = 1_000_000_000; // 1 Billion
const maxSafe = Number.MAX_SAFE_INTEGER;
const big = 9007199254740992n; // BigInt suffix 'n'

console.log(big + 1n); // 9007199254740993n`,
        explanation: 'Separators improve readability. BigInt allows calculations beyond the 2^53 safe integer limit.',
        difficulty: 'Easy'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is the result of `0 ?? 5`?',
        type: 'multiple-choice',
        options: ['5', '0', 'undefined', 'true'],
        correctAnswer: '0',
        explanation: 'The Nullish Coalescing operator (`??`) only falls back if the left side is `null` or `undefined`. `0` is defined.'
      },
      {
        id: 'q2',
        question: 'What is the result of `0 || 5`?',
        type: 'multiple-choice',
        options: ['5', '0', 'undefined', 'true'],
        correctAnswer: '5',
        explanation: 'The logical OR operator (`||`) falls back if the left side is "falsy" (like `0`, `""`, `false`).'
      },
      {
        id: 'q3',
        question: 'How do you optionally call a function only if it exists?',
        type: 'multiple-choice',
        options: ['func?.()', 'func?()', 'func.()?', 'if (func) func()'],
        correctAnswer: 'func?.()',
        explanation: '`func?.()` will call `func()` if it is not null/undefined; otherwise it returns undefined immediately.'
      }
    ],
    challenges: {
      easy: {
        title: 'Nullish Default',
        description: 'Update the function to return `defaultValue` only if `val` is `null` or `undefined`.',
        starterCode: `function check(val, defaultValue) {\n  return val || defaultValue;\n}`,
        solution: `function check(val, defaultValue) {\n  return val ?? defaultValue;\n}`,
        testCases: [{ input: 'check(0, 5)', expectedOutput: '0' }],
        hints: ['Use the `??` operator instead of `||`.']
      },
      medium: {
        title: 'Optional Calling',
        description: 'Safely call `callback` with `0` as an argument if it exists. Otherwise return `undefined`.',
        starterCode: `function safeCall(callback) {\n  // your code\n}`,
        solution: `function safeCall(callback) {\n  return callback?.(0);\n}`,
        testCases: [{ input: 'safeCall((x) => x + 1)', expectedOutput: '1' }],
        hints: ['Use the `?.()` syntax.']
      },
      hard: {
        title: 'Deep Access',
        description: 'Return the value of `user.profile.details.age` safely. If any part of the chain is missing, return `NaN`.',
        starterCode: `function getAge(user) {\n  // your code\n}`,
        solution: `function getAge(user) {\n  return user?.profile?.details?.age ?? NaN;\n}`,
        testCases: [{ input: 'getAge({profile:{details:{age:25}}})', expectedOutput: '25' }],
        hints: ['Combine optional chaining and nullish coalescing.']
      }
    },
    interviewQA: [
      {
        question: 'Difference between Nullish Coalescing (`??`) and Logical OR (`||`)?',
        answer: '`??` checks if a value is `null` or `undefined`. `||` checks if a value is "falsy" (false, 0, "", null, undefined). Use `??` when `0` or `""` are valid values you want to keep.'
      },
      {
        question: 'What is "Optional Chaining" (`?.`)?',
        answer: 'It short-circuits nested property access. If any part of the chain is `null` or `undefined`, access stops and returns `undefined` instead of throwing `TypeError`. Useful for deep APIs: `user?.profile?.email`.'
      },
      {
        question: 'What is a BigInt?',
        answer: 'A new primitive numeric type used to represent integers larger than `2^53 - 1` (the limit of the specialized Javascript `Number` type). It is created by appending `n` to an integer literal: `100n`.'
      }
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
      subTopics: [
        {
          title: 'Iterators & The For..Of Loop',
          definition: 'Any object that implements the `Symbol.iterator` method is an Iterable (like Array, String, Map). The iterator protocol defines how to produce a sequence of values.',
          syntax: `const arr = [10, 20];
const iterator = arr[Symbol.iterator]();
iterator.next(); // { value: 10, done: false }`
        },
        {
          title: 'Generators (function*)',
          definition: 'Functions that can be paused and resumed using the `yield` keyword. They return a Generator object which is both an Iterator and an Iterable.',
          syntax: `function* ids() {
  let i = 0;
  while(true) yield i++;
}
const gen = ids();
gen.next(); // 0`
        },
        {
          title: 'Garbage Collection (GC)',
          definition: 'The automated process of freeing up memory. JS engines use "Mark-and-Sweep": starting from roots (global, stack), it marks accessible objects. Unmarked objects are swept (deleted).',
          syntax: `// Creating references
let user = { name: "John" };
// Removing reference
user = null; // Object is now eligible for GC`
        },
        {
          title: 'Memory Leaks',
          definition: 'When objects are no longer needed but are still referenced (e.g., by a global variable, a closure, or a detached DOM node), preventing the GC from cleaning them up.',
          syntax: `// Leak Example
window.myLeak = []; // Global array grows forever`
        }
      ],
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
        title: 'Custom Iterable Object',
        code: `const collection = {
  items: [10, 20, 30],
  [Symbol.iterator]() {
    let index = 0;
    return {
      next: () => {
        if (index < this.items.length) {
          return { value: this.items[index++], done: false };
        }
        return { done: true };
      }
    };
  }
};
// Now we can use for...of!
for (const val of collection) console.log(val); // 10, 20, 30`,
        explanation: 'By implementing specific methods (`next` returning `{value, done}`), any object can join the `for...of` club.',
        difficulty: 'Hard'
      },
      {
        title: 'Infinite ID Generator',
        code: `function* idGenerator() {
  let id = 1;
  while (true) {
    yield id++;
  }
}
const gen = idGenerator();
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2`,
        explanation: 'Generators maintain their state between calls. This allows representing infinite sequences without infinite memory.',
        difficulty: 'Medium'
      },
      {
        title: 'Async Iteration',
        code: `async function* fetchPages(urls) {
  for (const url of urls) {
    const response = await fetch(url);
    yield await response.json();
  }
}

// Usage
(async () => {
  for await (const page of fetchPages(['/1', '/2'])) {
    console.log(page);
  }
})();`,
        explanation: '`for await...of` allows iterating over async generators or async iterables, waiting for each Promise to resolve.',
        difficulty: 'Hard'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is the return value of `generator.next()`?',
        type: 'multiple-choice',
        options: ['The yielded value directly', 'A wrapper object { value, done }', 'A Promise', 'true/false'],
        correctAnswer: 'A wrapper object { value, done }',
        explanation: 'The iteration checks `done` to see if it should stop.'
      },
      {
        id: 'q2',
        question: 'Which method starts the garbage collection process?',
        type: 'multiple-choice',
        options: ['gc()', 'memory.free()', 'It is automatic', 'System.gc()'],
        correctAnswer: 'It is automatic',
        explanation: 'In JS, GC is non-deterministic and managed by the engine. You cannot trigger it manually.'
      },
      {
        id: 'q3',
        question: 'What happens when a generator function is called?',
        type: 'multiple-choice',
        options: ['It runs the code immediately', 'It returns a Generator object (paused)', 'It returns a Promise', 'It throws an error'],
        correctAnswer: 'It returns a Generator object (paused)',
        explanation: 'The code inside only runs when you call `.next()` on the returned generator object.'
      }
    ],
    challenges: {
      easy: {
        title: 'Simple Iterator',
        description: 'Implement a function that takes a generator and returns an array of its yielded values.',
        starterCode: `function getValues(gen) {\n  return [...gen];\n}`,
        solution: `function getValues(gen) {\n  return Array.from(gen);\n}`,
        testCases: [{ input: 'getValues((function*(){ yield 1; yield 2; })())', expectedOutput: '[1, 2]' }],
        hints: ['You can spread a generator into an array.']
      },
      medium: {
        title: 'Range Generator',
        description: 'Implement a generator `range(start, end)` that yields numbers from start up to end.',
        starterCode: `function* range(start, end) {\n  // your code\n}`,
        solution: `function* range(start, end) {\n  for (let i = start; i <= end; i++) yield i;\n}`,
        testCases: [{ input: '[...range(1, 3)]', expectedOutput: '[1, 2, 3]' }],
        hints: ['Use the `function*` and `yield` keyword.']
      },
      hard: {
        title: 'Infinite Counter',
        description: 'Create a generator that yields numbers 1, 2, 3... indefinitely. Stop it externally using a `break` in the test.',
        starterCode: `function* counter() {\n  // your code\n}`,
        solution: `function* counter() {\n  let i = 1;\n  while(true) yield i++;\n}`,
        testCases: [{ input: 'const c = counter(); c.next().value + c.next().value', expectedOutput: '3' }],
        hints: ['Use `while(true)` and `yield`.']
      }
    },
    interviewQA: [
      {
        question: 'What is a "Memory Leak" and how to identify it?',
        answer: 'It occurs when valid objects are kept in memory unintentionally (e.g., globals, detached DOM nodes, closures). Identify it using Chrome DevTools "Memory" tab -> "Heap Snapshot" and comparison.'
      },
      {
        question: 'Explain "Mark-and-Sweep".',
        answer: 'The GC starts from "roots" (global window, stack). It "marks" every object referenced by roots, then recursively marks their children. Finally, it "sweeps" (deletes) any object NOT marked.'
      },
      {
        question: 'Can you use `break` in a `for...of` loop?',
        answer: 'Yes. Unlike `forEach` (which cannot be stopped), `for...of` supports `break`, `continue`, and `return`.'
      }
    ],
  },
  {
    topic: {
      id: 29,
      slug: 'performance-complexity',
      title: 'Performance & Complexity',
      description: 'Master optimization techniques (Debounce, Throttle) and Algorithmic Complexity (Big O)',
      level: 8,
      difficulty: 'Hard',
      category: 'Performance',
      order_index: 29,
      prerequisite_topic_id: 28,
    },
    learn: {
      definition: 'High-performance applications require efficient algorithms (Big O) and minimized browser workload. Techniques like Debouncing and Throttling prevent function overuse, while understanding Reflow/Repaint keeps the UI smooth.',
      syntax: `// Debounce: Wait for pause
const debounced = debounce(fn, 300);

// Throttle: Limit execution rate
const throttled = throttle(fn, 1000);

// Big O: Algorithm Efficiency
// O(1) < O(log n) < O(n) < O(n^2)`,
      subTopics: [
        {
          title: 'Debounce vs Throttle',
          definition: 'Debounce waits until the user STOPS an action (e.g., typing) to run. Throttle runs the function at a maximum frequency (e.g., once every 100ms during scrolling).',
          syntax: `// Debounce: Search input (wait 300ms after last keystroke)
// Throttle: Scroll event (update UI at most every 50ms)`
        },
        {
          title: 'Reflow & Repaint',
          definition: 'Reflow (Layout) calculates positions/sizes. Repaint (Draw) applies colors/styles. Reflow is expensive! Avoid reading layout properties (like `offsetHeight`) in a loop.',
          syntax: `element.style.width = '10px'; // Triggers Reflow
element.style.color = 'red'; // Triggers Repaint`
        },
        {
          title: 'Big O Complexity',
          definition: 'Measures how execution time grows with input size. O(1) is instant. O(n) grows linearly. O(n^2) is slow for large data.',
          syntax: `O(1) < O(n) < O(n^2)`
        }
      ],
      keyPoints: [
        'Debounce delays execution until inactivity',
        'Throttle limits execution frequency',
        'Reflow (Layout) is much more expensive than Repaint',
        'Use `requestAnimationFrame` for animations',
        'Avoid O(n^2) algorithms on large datasets',
      ],
    },
    examples: [
      {
        title: 'Debounce Implementation',
        code: `function debounce(fn, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

const save = debounce(() => console.log('Saved!'), 1000);
// Call save() 100 times, it runs once after 1s pause`,
        explanation: 'Debounce ensures a function is not called until a certain amount of time has passed without it being called.',
        difficulty: 'Medium'
      },
      {
        title: 'Memoization (Time vs Space)',
        code: `const memo = {};
const fib = (n) => {
  if(n <= 1) return n;
  if(memo[n]) return memo[n]; // O(1) lookup
  return memo[n] = fib(n-1) + fib(n-2);
};
// Trade-off: Uses O(n) space to get O(n) time (vs O(2^n))`,
        explanation: 'Memoization is a key performance optimization that caches results of expensive function calls.',
        difficulty: 'Medium'
      },
      {
        title: 'Reflow vs Repaint Triggers',
        code: `const div = document.getElementById('box');

// REFLOW (Expensive - Layout change)
div.style.width = '100px'; 
div.style.marginLeft = '10px';

// REPAINT (Cheaper - Visual only)
div.style.color = 'blue';
div.style.visibility = 'hidden';`,
        explanation: 'Layout properties (width, height, position) trigger Reflow. Visual properties (color, shadow) trigger only Repaint.',
        difficulty: 'Easy'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which event is best handled with `throttle` rather than `debounce`?',
        type: 'multiple-choice',
        options: ['Search bar input', 'Window resize (for layout updates)', 'Save button click', 'Form submission'],
        correctAnswer: 'Window resize (for layout updates)',
        explanation: 'Throttling ensures updates happen at a consistent rate (e.g., 60fps) during continuous events like resizing or scrolling. Debounce would wait until the end.'
      },
      {
        id: 'q2',
        question: 'What triggers a Browser "Reflow"?',
        type: 'multiple-choice',
        options: ['Changing background color', 'Changing element opacity', 'Changing element width/height', 'Using console.log'],
        correctAnswer: 'Changing element width/height',
        explanation: 'Reflow calculates the physical layout. Changing geometry triggers it. Color/Opacity only triggers Repaint (or Composite).'
      },
      {
        id: 'q3',
        question: 'What is the Big O of accessing a hash map (Object) by key?',
        type: 'multiple-choice',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n^2)'],
        correctAnswer: 'O(1)',
        explanation: 'Hash maps provide constant time average case access.'
      }
    ],
    challenges: {
      easy: {
        title: 'Identify Complexity',
        description: 'What is the Time Complexity of a single loop that iterates from 0 to N?',
        starterCode: `function getComplexity() {\n  return "";\n}`,
        solution: `function getComplexity() {\n  return "O(n)";\n}`,
        testCases: [{ input: 'getComplexity()', expectedOutput: '"O(n)"' }],
        hints: ['The number of operations grows linearly with N.']
      },
      medium: {
        title: 'Implement Debounce',
        description: 'Complete the debounce function to delay execution by `ms`.',
        starterCode: `function debounce(fn, ms) {\n  let timer;\n  return function(...args) {\n    // your code\n  };\n}`,
        solution: `function debounce(fn, ms) {\n  let timer;\n  return function(...args) {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn.apply(this, args), ms);\n  };\n}`,
        testCases: [{ input: 'typeof debounce(() => {}, 100)', expectedOutput: '"function"' }],
        hints: ['Use `clearTimeout` and `setTimeout`.']
      },
      hard: {
        title: 'Throttled Logger',
        description: 'Implement a throttle that ignores calls if one is already in progress within the `limit`.',
        starterCode: `function throttle(fn, limit) {\n  let waiting = false;\n  return function(...args) {\n    // your code\n  };\n}`,
        solution: `function throttle(fn, limit) {\n  let waiting = false;\n  return function(...args) {\n    if (!waiting) {\n      fn.apply(this, args);\n      waiting = true;\n      setTimeout(() => waiting = false, limit);\n    }\n  };\n}`,
        testCases: [{ input: 'typeof throttle(() => {}, 100)', expectedOutput: '"function"' }],
        hints: ['Use a flag to track the "waiting" state.']
      }
    },
    interviewQA: [
      {
        question: 'Explain the difference between Debounce and Throttle?',
        answer: 'Debounce groups multiple calls into ONE call (after a pause). Throttle guarantees execution at a set INTERVAL (e.g., once every 100ms). Debounce is for "wait until done" (Search), Throttle is for "check frequently" (Scroll).'
      },
      {
        question: 'What is the difference between Reflow and Repaint?',
        answer: 'Reflow calculates the layout (position/size) of elements (CPU intensive). Repaint updates pixels (Color/Visibility) without changing layout (Faster). Batch DOM updates to minimize Reflows.'
      },
      {
        question: 'Why uses `requestAnimationFrame` for animations?',
        answer: 'It schedules a repaint right before the browser\'s next display refresh (approx 60fps), avoiding dropped frames and jank that `setTimeout` might cause.'
      }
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
      definition: 'Recursion is a fundamental programming technique where a function calls itself to solve smaller instances of the same problem. It is essential for traversing hierarchical data structures like trees and graphs. Memoization is the companion optimization technique that caches results of recursive calls to prevent redundant calculations, particularly in problems with overlapping subproblems (Dynamic Programming).',
      syntax: `// Standard Recursion Pattern
function recurse(data) {
  if (isBaseCase(data)) return result; // Base Case
  return recurse(modify(data));        // Recursive Step
}

// Memoized Pattern
const cache = new Map();
function memoized(n) {
  if (cache.has(n)) return cache.get(n);
  const result = logic(n);
  cache.set(n, result);
  return result;
}`,
      subTopics: [
        {
          title: 'The Base Case',
          definition: 'The most critical part of any recursive function. It provides a "stop" condition to prevent infinite loops and `RangeError: Maximum call stack size exceeded`. Every recursive call must move closer to the base case.',
          syntax: `if (n === 0) return 1; // Factorial base case`
        },
        {
          title: 'Stack Frames',
          definition: 'Each recursive call creates a new "stack frame" in memory containing local variables and the return address. Deep recursion (e.g., 10,000+ calls) can exhaust the memory allocated for the call stack.',
          syntax: `// Visualizing factorial(3):
// push f(3) -> push f(2) -> push f(1) -> returns`
        },
        {
          title: 'Memoization Strategy',
          definition: 'A top-down optimization approach. By storing results in an object or Map, we trade Space Complexity (memory) for Time Complexity (speed). This is necessary for algorithms like Fibonacci, which otherwise have O(2^n) complexity.',
          syntax: `const fib = (n, memo = {}) => {
  if (n in memo) return memo[n];
  if (n <= 1) return n;
  return memo[n] = fib(n-1, memo) + fib(n-2, memo);
};`
        }
      ],
      keyPoints: [
        'Recursion: Function calling itself',
        'Base Case: The exit condition (prevents Stack Overflow)',
        'Recursive Step: Moving towards the base case',
        'Memoization: Tool for caching result of expensive calls',
        'Stack Overflow: Result of infinite recursion',
        'Trade-off: Recursion is often cleaner but less memory-efficient than iteration',
      ],
    },
    examples: [
      {
        title: 'Factorial (Classic Recursion)',
        code: `function factorial(n) {
  if (n === 1) return 1;
  return n * factorial(n - 1);
}
console.log(factorial(5)); // 120`,
        explanation: 'The function multiplies N by the result of N-1, repeating until it hits 1.',
        difficulty: 'Easy'
      },
      {
        title: 'Recursive Array Flattening',
        code: `function flatten(arr) {
  let result = [];
  for (let item of arr) {
    if (Array.isArray(item)) {
      result = result.concat(flatten(item));
    } else {
      result.push(item);
    }
  }
  return result;
}`,
        explanation: 'Deeply nested structures are perfect candidates for recursion.',
        difficulty: 'Medium'
      },
      {
        title: 'Deep Clone with Recursion',
        code: `function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  const copy = Array.isArray(obj) ? [] : {};
  for (let key in obj) {
    copy[key] = deepClone(obj[key]);
  }
  return copy;
}`,
        explanation: 'Deep cloning an object requires traversing nested properties recursively.',
        difficulty: 'Hard'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is the "Base Case" in recursion?',
        type: 'multiple-choice',
        options: ['The first line of the function', 'The condition that stops the recursion', 'The most complex subproblem', 'The function name'],
        correctAnswer: 'The condition that stops the recursion',
        explanation: 'Without a base case, recursion would continue indefinitely until the stack overflows.'
      },
      {
        id: 'q2',
        question: 'Why memoize a recursive function?',
        type: 'multiple-choice',
        options: ['To reduce memory usage', 'To prevent self-calls', 'To avoid re-computing results for the same inputs', 'To make it run on multiple threads'],
        correctAnswer: 'To avoid re-computing results for the same inputs',
        explanation: 'Memoization caches results, allowing O(1) retrieval of previously calculated values.'
      },
      {
        id: 'q3',
        question: 'What error occurs with infinite recursion?',
        type: 'multiple-choice',
        options: ['SyntaxError', 'RangeError: Maximum call stack size exceeded', 'ReferenceError', 'TypeError'],
        correctAnswer: 'RangeError: Maximum call stack size exceeded',
        explanation: 'The browser/engine has a limit on the number of stack frames it can hold.'
      }
    ],
    challenges: {
      easy: {
        title: 'Recursion: Countdown',
        description: 'Implement a recursive function `countdown(n)` that returns an array of numbers from `n` down to 1.',
        starterCode: `function countdown(n) {\n  // your code\n}`,
        solution: `function countdown(n) {\n  if (n <= 0) return [];\n  return [n, ...countdown(n - 1)];\n}`,
        testCases: [{ input: 'countdown(3)', expectedOutput: '[3, 2, 1]' }],
        hints: ['Base case: if n <= 0 return empty array.', 'Recursive step: return [n] concatenated with countdown(n-1).']
      },
      medium: {
        title: 'Factorial Recursion',
        description: 'Implement `factorial(n)` recursively.',
        starterCode: `function factorial(n) {\n  // your code\n}`,
        solution: `function factorial(n) {\n  if (n === 1 || n === 0) return 1;\n  return n * factorial(n - 1);\n}`,
        testCases: [{ input: 'factorial(5)', expectedOutput: '120' }],
        hints: ['5! = 5 * 4 * 3 * 2 * 1.']
      },
      hard: {
        title: 'Memoized Fibonacci',
        description: 'Implement an efficient `fib(n)` using a memoization object to handle large N (like 50) quickly.',
        starterCode: `function fib(n, memo = {}) {\n  // your code\n}`,
        solution: `function fib(n, memo = {}) {\n  if (n in memo) return memo[n];\n  if (n <= 1) return n;\n  return memo[n] = fib(n-1, memo) + fib(n-2, memo);\n}`,
        testCases: [{ input: 'fib(10)', expectedOutput: '55' }],
        hints: ['Check if `n` exists in `memo` first.', 'Store the result in `memo` before returning.']
      }
    },
    interviewQA: [
      {
        question: 'What is "Tail Call Optimization" (TCO)?',
        answer: 'It is a compiler feature where, if the recursive call is the *very last* action in a function, the engine can reuse the current stack frame instead of creating a new one. This prevents Stack Overflow. (Note: Support in JS engines is limited). '
      },
      {
        question: 'Iterative vs Recursive?',
        answer: 'Iterative (loops) is generally more memory efficient (O(1) space). Recursive is cleaner for hierarchical data (Trees/Graphs) but uses O(N) space. Memoization can make Recursion time-efficient (O(N) vs O(2^N)).'
      },
      {
        question: 'Can you memoize a function with side effects?',
        answer: 'No (or you shouldn\'t). Memoization assumes "Referential Transparency"—that value depends ONLY on arguments. If a function reads from a database or changes a global variable, caching it will yield stale/incorrect data.'
      }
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
      definition: 'Solving patterns are algorithmic strategies like Two Pointers, Sliding Window, and Divide & Conquer that optimize brute-force O(n^2) solutions into efficient linear O(n) or logarithmic O(log n) time. Recognizing these patterns within problem descriptions is a key skill for technical interviews.',
      syntax: `// Two Pointers (Meet in middle)
while (left < right) {
  if (condition) return;
  left++; right--;
}

// Sliding Window (Fixed size)
for (let i = k; i < n; i++) {
  windowSum = windowSum - arr[i-k] + arr[i];
}`,
      subTopics: [
        {
          title: 'Two Pointers Pattern',
          definition: 'Typically used on sorted arrays. Two indices (usually start and end) move toward each other. This avoids nested loops by leveraging the sorted order to decide which pointer to increment/decrement.',
          syntax: `if (sum < target) left++; else right--;`
        },
        {
          title: 'Sliding Window (Fixed & Dynamic)',
          definition: 'A "window" is maintained over a contiguous range of elements. Fixed windows (size K) slide by removing the trailing element and adding the leading one. Dynamic windows grow/shrink based on internal conditions (e.g., longest substring without repeats).',
          syntax: `tempSum = tempSum - old + new;`
        },
        {
          title: 'Frequency Counter',
          definition: 'Using an object or Map to collect values or frequencies of values. This often avoids nested loops (O(n^2)) by trading space for time (O(n)).',
          syntax: `for (let val of arr) counts[val] = (counts[val] || 0) + 1;`
        }
      ],
      keyPoints: [
        'Two Pointers: Ideal for sorted arrays/strings',
        'Sliding Window: Ideal for contiguous subarrays/substrings',
        'Frequency Counter: Uses Map/Object to avoid nested loops',
        'Time Optimization: Usually O(n^2) -> O(n)',
        'Space Complexity: O(1) for Pointers/Windows, O(n) for Frequency Counter',
      ],
    },
    examples: [
      {
        title: 'Two Pointers: Valid Palindrome',
        code: `function isPalindrome(s) {
  // Use simple Regex to strip non-alphanumeric chars
  s = s.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
  
  let left = 0;
  let right = s.length - 1;
  
  while (left < right) {
    if (s[left] !== s[right]) return false;
    left++;
    right--;
  }
  return true;
}`,
        explanation: 'Iterating from both ends towards the middle is O(n) time and O(1) space, avoiding the need to create a reversed string copy.',
        difficulty: 'Easy'
      },
      {
        title: 'Sliding Window: Max Sum',
        code: `// Find max sum of subarray of size k
function maxSubArray(arr, k) {
  if (k > arr.length) return null;
  
  let maxSum = 0, tempSum = 0;
  // Initialize window
  for (let i = 0; i < k; i++) maxSum += arr[i];
  tempSum = maxSum;
  
  // Slide window
  for (let i = k; i < arr.length; i++) {
    // Add new, remove old
    tempSum = tempSum - arr[i - k] + arr[i];
    maxSum = Math.max(maxSum, tempSum);
  }
  return maxSum;
}`,
        explanation: 'Instead of recalculating the sum from scratch (O(n*k)), we simply adjust the sum by one entering and one leaving element (O(n)).',
        difficulty: 'Medium'
      },
      {
        title: 'Dynamic Window: Longest Substring',
        code: `function lengthOfLongestSubstring(s) {
  let set = new Set();
  let left = 0, right = 0, max = 0;
  
  while (right < s.length) {
    if (!set.has(s[right])) {
      set.add(s[right]);
      right++;
      max = Math.max(max, set.size);
    } else {
      set.delete(s[left]);
      left++;
    }
  }
  return max;
}`,
        explanation: 'We expand `right` until we hit a duplicate, then shrink `left` until the duplicate is removed. This finds the longest unique substring in O(n).',
        difficulty: 'Hard'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which pattern is best for finding the longest substring with unique characters?',
        type: 'multiple-choice',
        options: ['Two Pointers', 'Sliding Window', 'Frequency Counter', 'Divide and Conquer'],
        correctAnswer: 'Sliding Window',
        explanation: 'A dynamic sliding window can grow until a duplicate is found, then shrink from the left.'
      },
      {
        id: 'q2',
        question: 'What is usually required for the "Meet in the Middle" Two Pointers approach?',
        type: 'multiple-choice',
        options: ['An empty array', 'A sorted array', 'A frequency map', 'Recursion'],
        correctAnswer: 'A sorted array',
        explanation: 'Pointers move based on whether the current result is too high or too low, which requires sorted data.'
      },
      {
        id: 'q3',
        question: 'What is the Time Complexity of a standard Sliding Window algorithm?',
        type: 'multiple-choice',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
        correctAnswer: 'O(n)',
        explanation: 'Each element is visited at most twice (once by the right edge, once by the left edge).'
      }
    ],
    challenges: {
      easy: {
        title: 'Is Sorted?',
        description: 'Use two pointers (one at `i` and one at `i+1`) to check if an array is sorted in ascending order.',
        starterCode: `function isSorted(arr) {\n  // your code\n}`,
        solution: `function isSorted(arr) {\n  for (let i = 0; i < arr.length - 1; i++) {\n    if (arr[i] > arr[i+1]) return false;\n  }\n  return true;\n}`,
        testCases: [{ input: 'isSorted([1, 2, 5, 3])', expectedOutput: 'false' }],
        hints: ['Compare current element with the next one.']
      },
      medium: {
        title: 'Pair Sum',
        description: 'Find if a SORTED array has a pair that sums to `target`. Use Two Pointers.',
        starterCode: `function hasSum(arr, target) {\n  // your code\n}`,
        solution: `function hasSum(arr, target) {\n  let L = 0, R = arr.length - 1;\n  while(L < R) {\n    let sum = arr[L] + arr[R];\n    if (sum === target) return true;\n    if (sum < target) L++; else R--;\n  }\n  return false;\n}`,
        testCases: [{ input: 'hasSum([1, 2, 4, 7], 6)', expectedOutput: 'true' }],
        hints: ['If sum is too small, move Left pointer right. If too big, move Right pointer left.']
      },
      hard: {
        title: 'Max Subarray Sum',
        description: 'Find the maximum sum of `k` consecutive elements using a Sliding Window.',
        starterCode: `function maxSum(arr, k) {\n  // your code\n}`,
        solution: `function maxSum(arr, k) {\n  let max = 0, temp = 0;\n  for(let i=0; i<k; i++) temp += arr[i];\n  max = temp;\n  for(let i=k; i<arr.length; i++) {\n    temp = temp - arr[i-k] + arr[i];\n    max = Math.max(max, temp);\n  }\n  return max;\n}`,
        testCases: [{ input: 'maxSum([1, 2, 3, 4], 2)', expectedOutput: '7' }],
        hints: ['Initialize window sum, then slide by adding one and removing one.']
      }
    },
    interviewQA: [
      {
        question: 'When should you use the Sliding Window pattern?',
        answer: 'Use it for problems dealing with continuous subarrays or substrings, especially when asked for "longest", "shortest", or "maximum sum" within a specific constraint.'
      },
      {
        question: 'Describe the "Tortoise and Hare" algorithm.',
        answer: 'It uses two pointers moving at different speeds (e.g., slow moves 1 step, fast moves 2 steps). If there is a cycle (loop), the fast pointer will eventually catch up to the slow one from behind.'
      },
      {
        question: 'Can Two Pointers work on unsorted arrays?',
        answer: 'Yes, for certain problems (like "Move Zeroes" or "Partitioning"), but for "Two Sum" or finding specific pair relationships, sorting is usually a prerequisite.'
      }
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
      definition: 'Frequency Counters use an object or Map to collect values and their frequencies. This pattern is incredibly powerful for reducing O(n^2) algorithms (nested loops) down to O(n) (linear time) by trading time for space. It is the go-to technique for anagrams, duplicate detection, and comparing properties across multiple collections.',
      syntax: `// Standard Frequency Counter logic
const count = {};
for (let item of collection) {
  count[item] = (count[item] || 0) + 1;
}

// Compare two strings
for (let key in count1) {
  if (count1[key] !== count2[key]) return false;
}`,
      subTopics: [
        {
          title: 'Trading Space for Time',
          definition: 'Instead of searching for each element in another array (O(n^2)), we record all elements once in a Map (O(n) space). We then perform O(1) lookups against that Map, resulting in an O(n) total time complexity.',
          syntax: `if (lookup[val]) { /* O(1) lookup */ }`
        },
        {
          title: 'Anagram Logic',
          definition: 'A classic application. Two strings are anagrams if they have the same characters with the same frequencies. One loop to build the counter, one loop to decrement/verify.',
          syntax: `for (let char of str2) {
  if (!counts[char]) return false;
  counts[char]--;
}`
        },
        {
          title: 'Frequency in Objects',
          definition: 'While Objects are fine for simple keys, `Map` is often better for frequency counting if you need non-string keys or frequent additions/deletions.',
          syntax: `const counts = new Map();
counts.set(key, (counts.get(key) || 0) + 1);`
        }
      ],
      keyPoints: [
        'Frequency Counter: Uses Object/Map to store character/value counts',
        'Time Complexity: Avoids O(n^2), achieves O(n)',
        'Lookup: O(1) time for checking existence and value',
        'Anagrams: Primary use case for current/decrement checks',
        'Unique Checks: Finding if an array has duplicates without nested loops',
        'Comparing Sets: Checking if one array contains squared values of another',
      ],
    },
    examples: [
      {
        title: 'Valid Anagram Check',
        code: `function isAnagram(s1, s2) {
  if (s1.length !== s2.length) return false;
  const lookup = {};
  for (let char of s1) lookup[char] = (lookup[char] || 0) + 1;
  for (let char of s2) {
    if (!lookup[char]) return false;
    lookup[char]--;
  }
  return true;
}`,
        explanation: 'The most efficient way to check anagrams (O(n)).',
        difficulty: 'Medium'
      },
      {
        title: 'Same Squared Pattern',
        code: `function same(arr1, arr2) {
  if (arr1.length !== arr2.length) return false;
  const counter = {};
  for (let val of arr2) counter[val] = (counter[val] || 0) + 1;
  for (let val of arr1) {
    if (!counter[val * val]) return false;
    counter[val * val]--;
  }
  return true;
}`,
        explanation: 'Check if arr2 contains squared values of arr1 in O(n).',
        difficulty: 'Medium'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which of these is O(n) for an Anagram check?',
        type: 'multiple-choice',
        options: ['Sort both and compare', 'Nested loops', 'Frequency counter', 'Binary search'],
        correctAnswer: 'Frequency counter',
        explanation: 'Sorting is O(n log n). Frequency counter is O(n).'
      },
      {
        id: 'q2',
        question: 'What is the main advantage of Frequency Counters over Nested Loops?',
        type: 'multiple-choice',
        options: ['Better Space Complexity', 'Better Time Complexity (O(N) vs O(N^2))', 'Less Code', 'Works on functions'],
        correctAnswer: 'Better Time Complexity (O(N) vs O(N^2))',
        explanation: 'Trading some space (for the object/map) drastically reduces the number of operations needed for large inputs.'
      },
      {
        id: 'q3',
        question: 'When counting frequencies, what is the best structure to use?',
        type: 'multiple-choice',
        options: ['Array', 'Object or Map', 'Set', 'String'],
        correctAnswer: 'Object or Map',
        explanation: 'Objects/Maps allow O(1) storage and retrieval of keys and their associated count values.'
      }
    ],
    challenges: {
      easy: {
        title: 'Unique Count',
        description: 'Return true if all characters in a string are unique. Use a frequency counter or Set.',
        starterCode: `function isUnique(s) {\n  // your code\n}`,
        solution: `function isUnique(s) {\n  const lookup = {};\n  for (let char of s) {\n    if (lookup[char]) return false;\n    lookup[char] = 1;\n  }\n  return true;\n}`,
        testCases: [{ input: 'isUnique("abc")', expectedOutput: 'true' }],
        hints: ['If a character already exists in your lookup, it is not unique.']
      },
      medium: {
        title: 'Anagram Check',
        description: 'Implement an O(n) check to see if `s1` and `s2` are anagrams.',
        starterCode: `function isAnagram(s1, s2) {\n  // your code\n}`,
        solution: `function isAnagram(s1, s2) {\n  if (s1.length !== s2.length) return false;\n  const count = {};\n  for(let c of s1) count[c] = (count[c] || 0) + 1;\n  for(let c of s2) {\n    if(!count[c]) return false;\n    count[c]--;\n  }\n  return true;\n}`,
        testCases: [{ input: 'isAnagram("anagram", "nagaram")', expectedOutput: 'true' }],
        hints: ['Count chars in s1, then subtract for s2.']
      },
      hard: {
        title: 'Common Elements',
        description: 'Find the Intersection of two arrays `arr1` and `arr2`. Return unique common values.',
        starterCode: `function intersection(arr1, arr2) {\n  // your code\n}`,
        solution: `function intersection(arr1, arr2) {\n  const s1 = new Set(arr1);\n  const res = new Set();\n  for (let val of arr2) {\n    if (s1.has(val)) res.add(val);\n  }\n  return [...res];\n}`,
        testCases: [{ input: 'intersection([1,2,2], [2,2,3])', expectedOutput: '[2]' }],
        hints: ['Use Sets for O(1) lookups and unique results.']
      }
    },
    interviewQA: [
      {
        question: 'What is a "Hash Map" in JavaScript?',
        answer: 'In JS, `Objects` and `Maps` act as Hash Maps. They store key-value pairs where keys are hashed to find their memory location, allowing for (average) O(1) access time.'
      },
      {
        question: 'How to handle collisions in Frequency Counters?',
        answer: 'Collisions in your manual logic (e.g., two different strings hashing to same key) rarely happen if you use the direct values as keys in a JS Object/Map, as the engine handles the underlying hashing and collision resolution.'
      },
      {
        question: 'Can Frequency Counter work with floating point numbers?',
        answer: 'Yes, but be careful with precision. 0.1 + 0.2 !== 0.3. It is often safer to stringify or round keys if using floats.'
      }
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
      definition: 'JavaScript comparison and typing are notorious for their quirks and "Type Coercion". Deeply understanding strict vs abstract equality, truthiness, and the behaviors of null/undefined is essential for writing bug-free code and passing technical interviews.',
      syntax: `// Standard Comparisons
a === b; // Strict (Value & Type)
a == b;  // Abstract (Coerced)

// Nullish Coalescing (ES2020)
const val = input ?? "default";

// Logical OR (careful with 0 or "")
const val = input || "default";`,
      subTopics: [
        {
          title: 'Strict vs Abstract Equality',
          definition: 'Strict equality (`===`) checks both value and type without conversion. Abstract equality (`==`) attempts to convert types before comparing. Rule of thumb: Always use `===`.',
          syntax: `0 == false;  // true
0 === false; // false`
        },
        {
          title: 'The Falsy Six',
          definition: 'JavaScript has exactly six falsy values: `false`, `0`, `""` (empty string), `null`, `undefined`, and `NaN`. Everything else, including empty objects `{}` and arrays `[]`, is truthy.',
          syntax: `if ([]) { /* This runs */ }`
        },
        {
          title: 'Null vs Undefined',
          definition: '`undefined` means a variable has been declared but not assigned. `null` is an assignment value representing "no value". Warning: `typeof null` is "object" due to a 30-year-old legacy bug.',
          syntax: `let x; // undefined
let y = null; // null`
        }
      ],
      keyPoints: [
        'Strict Equality (===): No coercion, preferred for safety',
        'Truthiness: How values behave in Boolean contexts (if statements)',
        'Nullish Coalescing (??): Checks for ONLY null or undefined',
        'NaN: Only value not equal to itself (NaN === NaN is false)',
        'Coercion: JS automatically converts types (e.g., 1 + "2" = "12")',
        'Object.is(): Accurate equality (handles NaN and -0/+0)',
      ],
    },
    examples: [
      {
        title: 'Safe Object Property Access',
        code: `const settings = { theme: 'dark', size: 0 };
const size = settings.size ?? 10;
console.log(size); // 0 (correct, ?? respects 0)`,
        explanation: 'Using ?? instead of || prevents treating valid 0 or "" as falsy defaults.',
        difficulty: 'Medium'
      },
      {
        title: 'Checking for NaN',
        code: `const result = 0 / 0;
if (Number.isNaN(result)) {
  console.log("Calculated NaN!");
}`,
        explanation: 'Use Number.isNaN() because NaN !== NaN.',
        difficulty: 'Easy'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is the output of: console.log(typeof null)?',
        type: 'multiple-choice',
        options: ['"null"', '"undefined"', '"object"', '"boolean"'],
        correctAnswer: '"object"',
        explanation: 'This is a long-standing bug in the JS engine that was never fixed to maintain backward compatibility.'
      },
      {
        id: 'q2',
        question: 'Which of the following is NOT falsy?',
        type: 'multiple-choice',
        options: ['0', '""', '[] (empty array)', 'undefined'],
        correctAnswer: '[] (empty array)',
        explanation: 'All objects (including arrays) are truthy in JavaScript, even if empty.'
      },
      {
        id: 'q3',
        question: 'What is the value of: "5" - 2?',
        type: 'multiple-choice',
        options: ['3', '"52"', 'NaN', 'Error'],
        correctAnswer: '3',
        explanation: 'Unlike the + operator which defaults to string concatenation, the - operator coerces strings to numbers.'
      }
    ],
    challenges: {
      easy: {
        title: 'Strict Null Check',
        description: 'Implement a function `isStrictlyNull(val)` that returns true ONLY if val is exactly `null`.',
        starterCode: `function isStrictlyNull(val) {\n  // your code\n}`,
        solution: `function isStrictlyNull(val) {\n  return val === null;\n}`,
        testCases: [{ input: 'isStrictlyNull(undefined)', expectedOutput: 'false' }],
        hints: ['Use the === operator.']
      },
      medium: {
        title: 'Truthiness Mirror',
        description: 'Implement `toBool(val)` that converts any value to its actual Boolean truthiness.',
        starterCode: `function toBool(val) {\n  // your code\n}`,
        solution: `function toBool(val) {\n  return !!val;\n}`,
        testCases: [{ input: 'toBool(0)', expectedOutput: 'false' }],
        hints: ['You can use the Boolean() constructor or the !! double-bang operator.']
      },
      hard: {
        title: 'Reliable NaN Check',
        description: 'Implement `isItNaN(val)` without using the built-in `isNaN` or `Number.isNaN` functions.',
        starterCode: `function isItNaN(val) {\n  // your code\n}`,
        solution: `function isItNaN(val) {\n  return typeof val === 'number' && val !== val;\n}`,
        testCases: [{ input: 'isItNaN(NaN)', expectedOutput: 'true' }],
        hints: ['Remember that NaN is the only value that does not equal itself.']
      }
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
      definition: 'Immutability and memory management are pillars of reliable JavaScript applications. Immutability ensures that data is never changed in place, preventing "spooky action at a distance" where one part of an app accidentally modifies data used by another. Memory management, handled by the Garbage Collector, requires developers to be mindful of references to prevent leaks.',
      syntax: `// Immutability (Spread)
const next = { ...prev, age: 30 };

// Deep Copy (Modern)
const clone = structuredClone(nestedObj);

// Freeze (Shallow)
Object.freeze(obj);`,
      subTopics: [
        {
          title: 'Memory: The Heap vs Stack',
          definition: 'Simple values (primitives) live on the Stack (fast, fixed size). Complex values (objects) live on the Heap (flexible size). References to objects on the heap are stored on the stack.',
          syntax: `let a = 10; // Stack
let b = { val: 10 }; // Heap`
        },
        {
          title: 'Shallow vs Deep Copying',
          definition: 'A shallow copy only duplicates the top level. Nested objects are still shared references. A deep copy duplicates the entire structure recursively. `structuredClone` is the modern native way to deep copy.',
          syntax: `const shallow = { ...old };
const deep = structuredClone(old);`
        },
        {
          title: 'Garbage Collection (GC)',
          definition: 'JS uses a "Mark and Sweep" algorithm. Objects that are no longer "reachable" from the root (global object) are cleared from memory automatically.',
          syntax: `let x = { a: 1 };
x = null; // { a: 1 } is now eligible for GC`
        }
      ],
      keyPoints: [
        'Immutability: Create new copies instead of modifying existing data',
        'Reference Types: Objects and Arrays are stored by reference',
        'Shallow Copy: Top-level copy only (nested items stay linked)',
        'Deep Copy: Complete recursive duplication (via structuredClone)',
        'Memory Leaks: Unwanted references that prevent GC from cleaning up',
        'Pure Functions: Depend on immutability for predictability',
      ],
    },
    examples: [
      {
        title: 'Deep Copy with structuredClone',
        code: `const user = { name: 'Alice', meta: { id: 1 } };
const guest = structuredClone(user);
guest.meta.id = 2;

console.log(user.meta.id); // 1 (Alice is safe!)`,
        explanation: 'Deep copying ensures that changing nested properties doesn\'t affect the original object.',
        difficulty: 'Medium'
      },
      {
        title: 'Immutable Array Updates',
        code: `const items = [1, 2, 3];
const nextItems = items.map(x => x === 2 ? 20 : x);
// items is still [1, 2, 3]`,
        explanation: 'Built-in methods like .map, .filter, and .reduce promote immutability by returning new arrays.',
        difficulty: 'Easy'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which operator produces a shallow copy of an object?',
        type: 'multiple-choice',
        options: ['Delete', 'Spread (...)', 'TypeOf', 'In'],
        correctAnswer: 'Spread (...)',
        explanation: 'The spread operator creates a new object and copies top-level properties into it.'
      },
      {
        id: 'q2',
        question: 'What is a "Memory Leak" in JavaScript?',
        type: 'multiple-choice',
        options: ['The browser crashing', 'Data being deleted accidentally', 'Objects remaining in memory because they are still referenced unnecessarily', 'A slow internet connection'],
        correctAnswer: 'Objects remaining in memory because they are still referenced unnecessarily',
        explanation: 'The Garbage Collector only cleans up "unreachable" objects. If you keep a reference (like in a global variable or uncleared interval), it stays in RAM.'
      },
      {
        id: 'q3',
        question: 'Which of these is a native way to perform a DEEP copy?',
        type: 'multiple-choice',
        options: ['Object.assign()', 'JSON.parse(JSON.stringify())', 'structuredClone()', 'Object.freeze()'],
        correctAnswer: 'structuredClone()',
        explanation: 'While JSON stringify works for simple objects, structuredClone is the modern, robust native API for deep cloning.'
      }
    ],
    challenges: {
      easy: {
        title: 'Shallow Clone',
        description: 'Complete the function to return a shallow copy of `obj`.',
        starterCode: `function clone(obj) {\n  // your code\n}`,
        solution: `function clone(obj) {\n  return { ...obj };\n}`,
        testCases: [{ input: 'const o={a:1}; clone(o) !== o && clone(o).a === 1', expectedOutput: 'true' }],
        hints: ['Use the object spread operator.']
      },
      medium: {
        title: 'Immutable Push',
        description: 'Implement `addItem(arr, item)` that returns a new array with `item` at the end, without mutating `arr`.',
        starterCode: `function addItem(arr, item) {\n  // your code\n}`,
        solution: `function addItem(arr, item) {\n  return [...arr, item];\n}`,
        testCases: [{ input: 'const a=[1]; addItem(a, 2).length > a.length', expectedOutput: 'true' }],
        hints: ['Use the array spread operator.']
      },
      hard: {
        title: 'Deep Freeze',
        description: 'Implement a function `deepFreeze(obj)` that recursively calls `Object.freeze()` on all nested objects.',
        starterCode: `function deepFreeze(obj) {\n  // your code\n  return obj;\n}`,
        solution: `function deepFreeze(obj) {\n  Object.freeze(obj);\n  Object.getOwnPropertyNames(obj).forEach(prop => {\n    if (obj[prop] !== null && typeof obj[prop] === 'object' && !Object.isFrozen(obj[prop])) {\n      deepFreeze(obj[prop]);\n    }\n  });\n  return obj;\n}`,
        testCases: [{ input: 'const o={a:{b:1}}; deepFreeze(o); o.a.b=2; o.a.b', expectedOutput: '1' }],
        hints: ['Iterate through keys and if a value is an object, call `deepFreeze` on it.']
      }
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
      definition: 'Writing code that works is the bare minimum. Professional engineering requires writing code that is maintainable, readable, and scalable. Clean code principles like SOLID, DRY, and KISS (Keep It Simple, Stupid) ensure that your codebase remains healthy as it grows and that your team can collaborate effectively without constant confusion.',
      syntax: `// Descriptive Naming
const maxRetryLimit = 3;

// Early Returns (Guard Clauses)
function process(data) {
  if (!data) return null;
  // main logic here...
}

// Pure Functions
const add = (a, b) => a + b;`,
      subTopics: [
        {
          title: 'DESCRIPTIVE Naming',
          definition: 'Variables should reveal intent. Avoid single-letter names like `x` or `d`. Avoid "magic numbers" by using named constants.',
          syntax: `const SECONDS_IN_A_DAY = 86400;`
        },
        {
          title: 'The Single Responsibility Principle (SRP)',
          definition: 'The "S" in SOLID. A function or module should have one, and only one, reason to change. If a function validates, saves, and emails, it should be split into three.',
          syntax: `function validateUser(u) { ... }
function saveUser(u) { ... }`
        },
        {
          title: 'DRY (Don\'t Repeat Yourself)',
          definition: 'Every piece of knowledge must have a single, unambiguous representation within a system. Repeating logic in multiple places makes maintenance a nightmare.',
          syntax: `// Centralize shared logic in a helper/utility`
        }
      ],
      keyPoints: [
        'Descriptive Naming: Variable names should explain "What" and "Why"',
        'Pure Functions: Predictable, side-effect free logic',
        'SOLID: Principles for scalable object-oriented/functional design',
        'DRY: Avoid redundant logic to simplify updates',
        'KISS: Avoid over-engineering; simpler is usually better',
        'Early Returns: Reduce nesting and improve readability',
      ],
    },
    examples: [
      {
        title: 'Refining Nesting (Early Returns)',
        code: `// BAD
function update(user) {
  if (user) {
    if (user.active) {
      save(user);
    }
  }
}

// GOOD
function update(user) {
  if (!user || !user.active) return;
  save(user);
}`,
        explanation: 'Early returns (guard clauses) keep the main logic at a flat indentation level.',
        difficulty: 'Easy'
      },
      {
        title: 'Single Responsibility',
        code: `// Combined (Hard to test)
function signup(u) {
  validate(u);
  db.save(u);
  email.send(u);
}

// Separated (Flexible)
const signup = async (u) => {
  await validate(u);
  const user = await db.save(u);
  return user;
};
// Trigger email elsewhere (e.g., event emitter)`,
        explanation: 'Breaking tasks into smaller units makes them reusable and easier to unit test.',
        difficulty: 'Medium'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What does the DRY principle stand for?',
        type: 'multiple-choice',
        options: ['Delete Redundant Yields', 'Don\'t Repeat Yourself', 'Do Real yielding', 'Data Retrieval Yield'],
        correctAnswer: 'Don\'t Repeat Yourself',
        explanation: 'Centralizing logic prevents bugs when requirements change, as you only need to update code in one place.'
      },
      {
        id: 'q2',
        question: 'What is a "Magic Number"?',
        type: 'multiple-choice',
        options: ['A prime number', 'A hardcoded value used without explanation', 'A number returned by a random generator', 'The result of a complex math function'],
        correctAnswer: 'A hardcoded value used without explanation',
        explanation: 'Instead of `if (x < 10)`, use `if (x < MAX_RETRIES)` to make the code self-documenting.'
      },
      {
        id: 'q3',
        question: 'Which principle suggests a function should do one thing only?',
        type: 'multiple-choice',
        options: ['KISS', 'DRY', 'Single Responsibility Principle (SRP)', 'YAGNI'],
        correctAnswer: 'Single Responsibility Principle (SRP)',
        explanation: 'SRP (part of SOLID) ensures that functions are modular and easier to maintain.'
      }
    ],
    challenges: {
      easy: {
        title: 'Name Refactor',
        description: 'Rename the function and variable to follow clean code practices for a "calculate sum" function.',
        starterCode: `function f(a, b) {\n  return a + b;\n}`,
        solution: `function calculateSum(num1, num2) {\n  return num1 + num2;\n}`,
        testCases: [{ input: 'typeof calculateSum === "function"', expectedOutput: 'true' }],
        hints: ['Use descriptive names.']
      },
      medium: {
        title: 'Early Return Refactor',
        description: 'Refactor the function to use an early return (guard clause) instead of nested `if`.',
        starterCode: `function checkAccess(user) {\n  if (user) {\n    if (user.isAdmin) {\n      return true;\n    }\n  }\n  return false;\n}`,
        solution: `function checkAccess(user) {\n  if (!user || !user.isAdmin) return false;\n  return true;\n}`,
        testCases: [{ input: 'checkAccess({isAdmin: true})', expectedOutput: 'true' }],
        hints: ['Check for the reverse condition and return early.']
      },
      hard: {
        title: 'Single Responsibility Split',
        description: 'Split the logic: implement `validate(n)` and `square(n)` as pure functions, then a `process(n)` that uses both.',
        starterCode: `function process(n) {\n  if (typeof n !== "number") return null;\n  return n * n;\n}`,
        solution: `const validate = (n) => typeof n === "number";\nconst square = (n) => n * n;\nfunction process(n) {\n  if (!validate(n)) return null;\n  return square(n);\n}`,
        testCases: [{ input: 'process(4)', expectedOutput: '16' }],
        hints: ['Extract the validation logic into its own function.']
      }
    },
    interviewQA: [
      {
        question: 'What are the principles of Clean Code in JS?',
        answer: 'Key principles include: Using meaningful variable names, writing small and focused functions, keeping functions "pure" where possible, avoiding nesting (Early Returns), and following the DRY principle.',
      },
    ],
  },
];
