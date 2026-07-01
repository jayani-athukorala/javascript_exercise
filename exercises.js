// JavaScript Exercises

// Exercise 1
// User Profile: Create a program that defines three variables for a social media profile:
// a user's username (string), age (number), and isOnline (boolean).
// Then, output a welcome message using a template literal (e.g., "Welcome, Astrid! You are 28 years old and currently online.").

let username = "Astrid";
let age = 28;
let isOnline = true;

console.log(`==User Profile==
Welcome, ${username}! You are ${age} years old and currently ${(isOnline ?"online": "offline")}.`);

// Exercise 2
// Shopping Receipt: Create two variables price and quantity with values 150 and 3. Calculate and log the subtotal.
// Then, calculate the tax (25% of subtotal) and the final total.
let price = 150;
let quantity = 3;

let subtotal = price*quantity;
let tax = subtotal*0.25;
let total = subtotal-tax;

console.log(`==Shopping Receipt==
Subtotal\t: ${subtotal}
Tax\t\t: ${tax}
Final Total\t: ${total}`);

// Exercise 3
// Data Type Check: You receive data from an API. Predict and log the output of the following comparisons to understand how JavaScript handles types:
//
// 10 == "10"
// 10 === "10"
// undefined == null
// undefined === null Explain in a comment why we should prefer === for checking user IDs or passwords.
// 10 == "10"  → true (type coercion happens)
console.log(`==Data Type Check==
10 == "10": `, 10 == "10");

// 10 === "10" → false (different types: number vs string)
console.log(`10 === "10": `, 10 === "10");

// undefined == null → true (special case in JavaScript)
console.log(`undefined == null: `, undefined == null);

// undefined === null → false (different types)
console.log(`undefined === null: `, undefined === null);

console.log(`EXPLANATION:
1. 10 == "10" → true
   JavaScript converts "10" (string) → 10 (number)
2. 10 === "10" → false
   No type conversion happens, number ≠ string
3. undefined == null → true
   These are treated as "loosely equal" special case
4. undefined === null → false
   Different types, no conversion
`);


// Exercise 4
// Age Verification: Write a script for a movie theater. Check if a variable visitorAge is between 12 and 18 (inclusive)
// to qualify for a "Teen Discount" using the && operator. Log true or false.
let visitorAge = 25;
let teen_discount_qualified = (visitorAge >= 12 && visitorAge <= 18);
console.log(`==Age Verification==
Visitor's Age\t: ${visitorAge}
Teen Discount\t: ${teen_discount_qualified}`);

// Exercise 5
// Smart Thermostat: Create a variable roomTemperature.
//
// If it's above 25, log "Turning on the AC... ❄️"
// If it's between 18 and 25, log "Temperature is perfect. ✅"
// If it's below 18, log "Turning on the heater... 🔥"

let roomTemperature = 30;
let message;
if (roomTemperature > 25){
    message = "Turning on the AC... ❄️";
}else if(roomTemperature >= 18){
    message = "Temperature is perfect. ✅";
}else{
    message = "Turning on the heater... 🔥";
}
console.log(`==Smart Thermostat==
Room Temperature: ${roomTemperature} C
Alert\t\t: ${message}`);

// Exercise 6
// Login Toggle: Use a single line ternary operator to set a variable buttonText. If the variable isLoggedIn is true,
// the button should say "Logout", otherwise it should say "Login".
let isLoggedIn = true;
let buttonText = isLoggedIn? "Logout":"Login";
console.log(`==Login Toggle==
Is Logged In\t: ${isLoggedIn}
Button Text\t: ${buttonText}`);

// Exercise 7
// Traffic Light: Create a variable lightColor. Use a switch statement to log instructions:
//
// "red" -> "Stop!"
// "yellow" -> "Slow down!"
// "green" -> "Go!"
// Default -> "Invalid color."
let lightColor = "green";
let instruction;
switch (lightColor){
    case "red":
        instruction = "Stop!";
        break;
    case "yellow":
        instruction = "Slow down!";
        break;
    case "green":
        instruction = "Go!";
        break;
    default:
        instruction = "Invalid color!";
}
console.log(`==Traffic Light==
Light Color\t: ${lightColor}
Instruction\t: ${instruction}`);

// Exercise 8
// Countdown Timer: Write a for loop that simulates a rocket launch countdown from 10 down to 1, and then logs "Lift off! 🚀".
console.log(`==Countdown Timer==`);
for(let counter = 10;counter >= 1; counter--){
    console.log(`${counter}...`);
}
console.log("Lift off! 🚀");

// Exercise 9
// Number List: Iterate through numbers 1 to 20. For each number, log if it is "Even" (like a row in a table) or "Odd" using the remainder operator %.
console.log(`==Number List==`);
let type;
for (let counter = 1; counter <= 20;counter++){
    type = (counter%2 === 0)? "Even": "Odd";
    console.log(`${counter} is ${type}`)
}

// Exercise 10
// Discount Function: Create a function called applyDiscount that takes price and percentage.
// It should return the discounted price. (e.g., applyDiscount(100, 20) should return 80).
let applyDiscount = (price, percentage) => price - price*percentage/100;
console.log(`==Discount Function==
Discounted price: SEK `+applyDiscount(100, 20));

// Exercise 11
// Greeting Arrow: Convert this traditional function into a modern arrow function for a website welcome message:
//
// function formatWelcome(name) {
//     return "Hello, " + name + "! Welcome back.";
// }
const formatWelcome = (name) => `Hello, ${name}! Welcome back.`;
console.log(`==Greeting Arrow==
`+formatWelcome("Astrid"));

// Exercise 12
// Email Default: Create a function sendEmail that takes a recipient and a subject. If subject is not provided, it should default to "No Subject".
let sendEmail = (recipient, subject= "No Subject") => {
    return `Sending email to ${recipient} with subject: "${subject}"`;
};
console.log(`==Email Default==
Hello!`+sendEmail("Astrid"));

// Exercise 13
// Price Increase: You have an array: const oldPrices = [50, 100, 250]. Use .map() to create a new array where every price is increased by 10% due to inflation.
const oldPrices = [50, 100, 250];
const newPrices = oldPrices.map(price => price * 1.1);
console.log(`==Price Increase==
Old Prices : ${oldPrices}
New Prices : ${newPrices}`);

// Exercise 14
// Inventory Check: You have an array of stock levels: const inventory = [0, 12, 5, 0, 8, 3]. Use .filter()
// to create a new array containing only the items that are in stock (greater than 0).
const inventory = [0, 12, 5, 0, 8, 3];
const newInventory = inventory.filter(stock => stock > 0);
console.log(`==Inventory Check==
Old Inventory : ${inventory}
New Inventory : ${newInventory}`);

// Exercise 15
// Cart Total: You have an array of item prices in a cart: const cart = [19.99, 5.50, 24.00].
// Use .reduce() to calculate the Total Amount the customer needs to pay.
const cart = [19.99, 5.50, 24.00]
const totalAmount = cart.reduce((total, n) => total + n, 0);
console.log(`==Cart Total==
Cart : ${cart}
Total Amount : ${totalAmount}`);

// Exercise 16
// User Object: Create an object representing a userAccount with properties: username, email, followerCount, and isVerified (boolean).
// Log the username and email using dot notation.
const userAccount = {
    username: "Jenny Smith",
    email: "jenny@test.com",
    followerCount: 1200,
    isVerified: true
}
console.log(`==User Object==
User name\t: ${userAccount.username}
Email\t\t: ${userAccount.email}
Followers\t: ${userAccount.followerCount}`);

// Exercise 17
// Profile Update: Take the userAccount from Exercise 16. Add a bio, update the followerCount,
// and delete the email property (for privacy). Log the final object.
// Add bio
userAccount.bio = "Love coding and coffee ☕";

// Update follower count
userAccount.followerCount = 1350;

// Delete email
delete userAccount.email;

console.log(`==Profile Update==
User name\t: ${userAccount.username}
Email\t\t: ${userAccount.email}
Followers\t: ${userAccount.followerCount}
Bio\t\t: ${userAccount.bio}`);

// Exercise 18
// Local Storage Simulation: Convert your userAccount object into a JSON string (like you would do to save it to LocalStorage). Then, parse it back into an object.
const jsonString = JSON.stringify(userAccount);
console.log(`==Local Storage Simulation==
JSON string : ${jsonString}`);
const backToObject = JSON.parse(jsonString);
console.log("Parsed Object: User Profile => ", backToObject);

// Exercise 19
// Safe API Parsing: Write a function fetchConfig that takes a JSON string. Use try...catch to parse it. If the string is broken (invalid JSON), log a friendly error message: "Configuration error: Please check your data."
const fetchConfig = (jsonString) => {
    try {
        const config = JSON.parse(jsonString);
        console.log(`JSON ${jsonString} \nParsed Config:`, config);
        return config;
    } catch (error) {
        console.log("Configuration error: Please check your data.");
    }
};

const badJson = '{"theme":"dark", "version": }'; // broken JSON
console.log(`==Safe API Parsing==
Bad JSON ${badJson}`);
fetchConfig(badJson);
fetchConfig(jsonString);

// Exercise 20
// Auto-Date: Create a Date object. Log the current Year and Month, then format the date
// into a readable string like "03/03/2026" using .toLocaleDateString().

const now = new Date();

// Year
console.log("==Auto-Date==\nYear:", now.getFullYear());

// Month (0-based, so we add +1)
console.log("Month:", now.getMonth() + 1);

// Formatted date
console.log("Formatted:", now.toLocaleDateString("en-GB"));