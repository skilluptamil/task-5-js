let patient = {
    patientName: "Rahul",
    age: 30,
    disease: "Fever",
    doctor: "Dr. Kumar"
};

for (let key in patient) {
    console.log(key + ":", patient[key]);
}

let { patientName, age, disease, doctor } = patient;

console.log(patientName);
console.log(age);
console.log(disease);
console.log(doctor);



function sendSMS() {
    console.log("SMS Sent To Customer");
}

function placeOrder(callback) {
    console.log("Order Placed Successfully");
    callback();
}

placeOrder(sendSMS);



function* offers() {
    yield "10% Cashback";
    yield "20% Cashback";
    yield "Free Delivery";
    yield "Buy 1 Get 1";
}

let offer = offers();

console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);



let employees = [
 {id:1,name:"Rahul",salary:25000},
 {id:2,name:"Kavin",salary:30000},
 {id:3,name:"John",salary:40000}
];

let totalSalary = 0;
let highest = employees[0];

for (let emp of employees) {
    console.log(emp.name);

    totalSalary += emp.salary;

    if (emp.salary > highest.salary) {
        highest = emp;
    }
}

console.log("Total Salary Expense:", totalSalary);
console.log("Highest Salary Employee:", highest.name);



let availableSeats = 50;

function bookSeat(seats) {
    if (seats <= availableSeats) {
        availableSeats -= seats;
        console.log("Booking Successful");
        console.log("Remaining Seats:", availableSeats);
    } else {
        console.log("Seats Not Available");
    }
}

bookSeat(10);
bookSeat(45);



let products = {
    Mobile: 15000,
    Laptop: 50000,
    Headphone: 2000,
    Smartwatch: 5000
};

let selectedProducts = ["Mobile", "Headphone"];

let total = 0;

for (let item of selectedProducts) {
    total += products[item];
}

let gst = total * 0.18;
let finalBill = total + gst;

console.log("Selected Products:", selectedProducts);
console.log("Total Amount:", total);
console.log("GST 18%:", gst);
console.log("Final Bill:", finalBill);


