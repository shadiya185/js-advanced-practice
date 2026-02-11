// ==============================
// 1. let vs const
// ==============================

let age = 25;
age = 26; // allowed

const name = "Shadiya";
// name = "New Name"; ❌ Not allowed

console.log("Age:", age);
console.log("Name:", name);


// ==============================
// 2. Arrow Functions
// ==============================

function greetOld(name) {
  return "Hello " + name;
}

const greetNew = (name) => {
  return Hello ${name};
};

console.log(greetOld("Shads"));
console.log(greetNew("Shads"));


// ==============================
// 3. Destructuring
// ==============================

const book = {
  title: "MERN Guide",
  price: 500,
  author: "John"
};

const { title, price } = book;

console.log("Title:", title);
console.log("Price:", price);


// ==============================
// 4. Spread Operator
// ==============================

const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];

console.log("New Array:", arr2);

const user = {
  username: "shadiya",
  role: "developer"
};

const updatedUser = {
  ...user,
  role: "fullstack developer"
};

console.log(updatedUser);


// ==============================
// 5. Map Method
// ==============================

const numbers = [1, 2, 3, 4];

const doubled = numbers.map((num) => num * 2);

console.log("Doubled:", doubled);


// ==============================
// 6. Filter Method
// ==============================

const filtered = numbers.filter((num) => num > 2);

console.log("Filtered:", filtered);


// ==============================
// 7. Reduce Method
// ==============================

const total = numbers.reduce((acc, current) => acc + current, 0);

console.log("Total:", total);
