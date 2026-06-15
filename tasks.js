let employeeName = "Rahul";
let salary = 50000;
let experience = 6;
let bonus = 0;

if (experience >= 5) {
    bonus = salary * 0.20;
} else if (experience >= 2) {
    bonus = salary * 0.10;
} else {
    bonus = salary * 0.05;
}



let finalSalary = salary + bonus;

console.log("Employee:", employeeName);
console.log("Final Salary:", finalSalary);


let studentName = "John";
let age = 18;
let percentage = 75;

if (age >= 17) {
    if (percentage >= 60) {
        console.log("Admission Approved");
    } else {
        console.log("Admission Rejected");
    }
} else {
    console.log("Admission Rejected");
}


let choice = 1;

switch (choice) {
    case 1:
        console.log("Order Confirmed : Pizza");
        break;
    case 2:
        console.log("Order Confirmed : Burger");
        break;
    case 3:
        console.log("Order Confirmed : Shawarma");
        break;
    case 4:
        console.log("Order Confirmed : Fried Rice");
        break;
    default:
        console.log("Invalid Choice");
}


let students = [
    "Rahul","John","Kavin","Arun","Sam",
    "David","Ravi","Kumar","Ajay","Vijay"
];

let count = 0;

for (let student of students) {
    console.log(student);
    count++;
}

console.log("Total Students:", count);


let cart = [
  { product: "Mobile", price: 15000 },
  { product: "Headset", price: 2000 },
  { product: "Charger", price: 1000 }
];

let total = 0;
let expensive = cart[0];

for (let item of cart) {
    console.log(item.product);

    total += item.price;

    if (item.price > expensive.price) {
        expensive = item;
    }
}

console.log("Total Cart Value:", total);
console.log("Most Expensive Product:", expensive.product);


let balance = 10000;

function deposit(amount) {
    balance += amount;
}

function withdraw(amount) {
    balance -= amount;
}

function checkBalance() {
    console.log("Balance:", balance);
}

deposit(5000);
withdraw(2000);
checkBalance();


let inventory = ["Rice","Oil","Sugar","Milk","Egg"];

inventory.push("Bread");
inventory.push("Butter");

inventory.shift();
inventory.pop();

console.log("Milk Exists:", inventory.includes("Milk"));
console.log(inventory);




