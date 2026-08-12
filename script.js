// Part A - "use strict"
// 1. 
function test1() {
    x = 10;
}
test1();
console.log(x);
// Output: 10
// Reason: x becoms global because there is no strict mode.
// 2.
function test2() {
    "use strict";
    try {
        y = 20;
    } catch (e) {
        console.log(e.message);
    }
}
test2();
// Output : y is not defined
// Reason : strict mode throws error if variable is not declared.
// 3.
function test3() {
    "use strict";
    var localVar = "test";
    try {
       eval("delete localVar");
    } catch (e) {
        console.log(e.message);
    }
    var obj = { name: "test" };
    delete obj.name;
    console.log(obj);
}
test3();
// Output: Delete of an unqualified identifier in strict mode, then{}
// Reason: can`t delete normal variables in strict mode, but deleting object prop is ok.
// Part B - Hoisting
// 4.
console.log(x);
var x = 10;
console.log(x);
// Output: undefined, then 10
// Reason: var x is hoisted as undefined first, then takes 10.
// 5.
// case 1
sayHi();
function sayHi() {
    console.log("Hi");
}
// Output: Hi
// Reason: regular functions are fully hoisted.
// case 2
try {
    sayBye();
    var sayBye = function () {
        console.log("Bye");
    };
} catch (e) {
    console.log(e.message);
}
// Output: sayBye is not a function
// Reason: var sayBye is hoisted as undefined, not as a function.
// 6.
try {
    console.log(a);
    let a = 5;
} catch (e) {
    console.log(e.message);
}
// Output: Cannot access 'a' before initialization
// Reason: let is in TDZ so we can`t use 'a' before declaration.
// 7.
var n = 1;
function demo() {
    console.log(n);
    var n = 2;
    console.log(n);
}
demo();
console.log(n);
// Output: undefined, 2, 1
// Reason: local 'var n' inside function is hoisted first as undefined, shadowing global n.
// Part C - var vs let vs const
// 8.
function testVarScope() {
    if (true) {
        var x = 10;
    }
    console.log(x);
}
testVarScope();
// Reason: var doesn't care about if block, it works anywhere in the function.
// 9.
function testBlockScope() {
    if (true) {
        let y = 20;
        const z = 30;
    }
    // console.log(y);
    // console.log(z);
}
testBlockScope();
// Reason: let and const are trapped inside the{} block.
// 10.
var a = 5;
var a = 10;
let b = 5;
// let b = 10;
// Reason: var lets you re-declare same variable name, let stops you with an error.
// 11.
const student = { name: "Ammar", age: 20, city: "Mansoura" };
student.age = 21;
console.log(student);
student.grade = "A";
console.log(student);
delete student.city;
console.log(student);
try {
    student = { name: "Ali", age: 22, city: "Cairo"};
} catch (e) {
    console.log(e.message);
}
// Output: Assignment to constant variable.
// Reason: can edit const object keys, but can't replace the whole object.
// 12.
const nums = [1, 2, 3];
nums.push(4);
nums[0] = 99;
console.log(nums);
try {
    nums = [5, 6, 7];
} catch (e) {
    console.log(e.message);
}
// reason: array content can change with const, but re-assigning the whole array is blocked.
// 13.
var v1;
let v2;
// const v3;
// Reason: const must have a value right away, var and let can stay empty.
// 14.
var g1 = "var global";
let g2 = "let global";
const g3 = "const global";
console.log(window.g1);
console.log(window.g2);
console.log(window.g3);
// Reason: var attaches itself to window, let and const don't.
// 15.
const handlers = {};
for (let i = 0; i < 3; i++) {
    handlers["fn" + i] = function () {
        return "index: " + i;
    };
}
console.log(handlers.fn0());
console.log(handlers.fn2());
// Reason: let makes a fresh 'i' for every loop step, fixing the closure issue.
// Part D - Arrow Functions & Template Literals
// 16.
const welcome = name => `Welcome, ${name}!`;
console.log(welcome("Ammar"));
// 17.
const fullInfo = (first, last, age) => `${first} ${last} is ${age} years old`;
console.log(fullInfo("Ali", "Hassan", 25));
// 18.
const multiply = (a, b) => a *b;
const printAndAdd = (a, b) => {
    console.log("a:", a, "b:", b);
    return a + b;
};
console.log("Product:", multiply(3, 4));
console.log("Sum:", printAndAdd(5, 10));
// Part E - Destructuring, Defult, Rest, Spread
// 19.
const product = {
    title: "Laptop",
    price: 15000,
    inStock: true,
    brand: "Dell"
};
const { title, price, inStock } = product;
console.log(title, price, inStock);
// 20.
const skills = ["HTML", "CSS", "JS", "React"];
const [first, second] = skills;
console.log(first, second);
// 21.
function greet(name = "Guest", message = "Hello") {
    return `${message}, ${name}!`;
}
console.log(greet("Ammar", "Welcome"));
console.log(greet("Ali"));
console.log(greet());
// 22.
function sumAll(...numbers) {
    let total = 0;
    for(let num of numbers) {
        total += num;
    }
    return total;
}
console.log(sumAll(1, 2, 3));
console.log(sumAll(10, 20, 30, 40));
// 23.
// Merge arrays
const arr1 = [1, 2];
const arr2 = [3, 4, 5];
const mergedArr = [...arr1, ...arr2];
console.log(mergedArr);
// Copy array
const original = [10, 20, 30];
const copy = [...original];
copy.push(40);
console.log(original);
console.log(copy);
// 24.
const user = { name: "Sara", age: 22};
const contact = { email: "Sara@nti.com", age: 23 };
const mergedUser = { ...user, ...contact };
console.log(mergedUser);
// Reason: age 23 wins cuz contact comes second so it overrides user's age.
// 25.
const values = [2, 4, 6, 8];
function total(a, b, c, d) {
    return a + b + c + d;
}
console.log(total(...values));
// Part F - Memory & Copying
// 26.
let person1 = { name: "Ali", child: { age: 5 }};
let person2 = person1;
person2.name = "Omar";
console.log(person1.name);
// Output: Omar
// Reason: both variables point to the same memory address, so changing person2 edits person1.
// 27.
const originalObj = {
    name: "Mona",
    details: { city: "Cairo" }
};
const shallowCopy = { ...originalObj };
shallowCopy.name = "Sara";
shallowCopy.details.city = "Alex";
console.log(originalObj);
console.log(shallowCopy);
// Reason: shallow copy duplicates first level only, so nested details object is still shared.
// 28.
const deepCopy = structuredClone(originalObj);
deepCopy.details.city = "Giza";
console.log(originalObj);
console.log(deepCopy);
// Reason: structuredClone makes a full independent copy, so changing nested data won't affect original.
// 29.
const userObj = { name: "Ahmed", age: 26, city: "Alex" };
localStorage.setItem("userdata", JSON.stringify(userObj));
const savedData = localStorage.getItem("userdata");
const parsedData = JSON.parse(savedData);
console.log(typeof parsedData);
console.log(parsedData);
localStorage.removeItem("userdata");
// Part G - Challenge Mix
// 30.
const APP_CONFIG = {
    name: "MyApp",
    version: "1.0",
    api: { baseUrl: "http://api.com", timeout: 5000 },
    features: ["auth"]
};
APP_CONFIG.api.timeout = 3000;
APP_CONFIG.features.push("dark_mode");
try {
    APP_CONFIG = {};
} catch (e) {
    console.log(e.message);
}
// 31.
function createCard(title, price = 0, ...tags) {
    return {
        title,
        price,
        tags,
        label: `${title} - ${price} EGP`
    };
}
const card1 = createCard("Laptop", 15000, "tech", "dell");
const card2 = createCard("Mouse");
console.log(card1);
console.log(card2);
// 32.
const students = [
    { name: "Omar", grade: 80},
    { name: "Mona", grade: 90},
    { name: "Ali", grade: 70}
];
for (let { name, grade } of students) {
    console.log(`${name} scored ${grade}`);
}