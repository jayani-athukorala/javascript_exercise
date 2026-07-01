# JavaScript Exercises - Answers

---
## 📌 Documents
[Exercises Document](JavaScript-Exercises.md)

---
## ⚡ Expected Output
```text
"C:\Program Files\nodejs\node.exe" C:\Users\JAYANI\IdeaProjects\javascript_exercise\exercises.js
==User Profile==
Welcome, Astrid! You are 28 years old and currently online.
==Shopping Receipt==
Subtotal        : 450
Tax             : 112.5
Final Total     : 337.5
==Data Type Check==
10 == "10":  true
10 === "10":  false
undefined == null:  true
undefined === null:  false
EXPLANATION:
1. 10 == "10" → true
   JavaScript converts "10" (string) → 10 (number)
2. 10 === "10" → false
   No type conversion happens, number ≠ string
3. undefined == null → true
   These are treated as "loosely equal" special case
4. undefined === null → false
   Different types, no conversion

==Age Verification==
Visitor's Age   : 25
Teen Discount   : false
==Smart Thermostat==
Room Temperature: 30 C
Alert           : Turning on the AC... ❄️
==Login Toggle==
Is Logged In    : true
Button Text     : Logout
==Traffic Light==
Light Color     : green
Instruction     : Go!
==Countdown Timer==
10...
9...
8...
7...
6...
5...
4...
3...
2...
1...
Lift off! 🚀
==Number List==
1 is Odd
2 is Even
3 is Odd
4 is Even
5 is Odd
6 is Even
7 is Odd
8 is Even
9 is Odd
10 is Even
11 is Odd
12 is Even
13 is Odd
14 is Even
15 is Odd
16 is Even
17 is Odd
18 is Even
19 is Odd
20 is Even
==Discount Function==
Discounted price: SEK 80
==Greeting Arrow==
Hello, Astrid! Welcome back.
==Email Default==
Hello!Sending email to Astrid with subject: "No Subject"
==Price Increase==
Old Prices : 50,100,250
New Prices : 55.00000000000001,110.00000000000001,275
==Inventory Check==
Old Inventory : 0,12,5,0,8,3
New Inventory : 12,5,8,3
==Cart Total==
Cart : 19.99,5.5,24
Total Amount : 49.489999999999995
==User Object==
User name       : Jenny Smith
Email           : jenny@test.com
Followers       : 1200
==Profile Update==
User name       : Jenny Smith
Email           : undefined
Followers       : 1350
Bio             : Love coding and coffee ☕
==Local Storage Simulation==
JSON string : {"username":"Jenny Smith","followerCount":1350,"isVerified":true,"bio":"Love coding and coffee ☕"}
Parsed Object: User Profile =>  {
  username: 'Jenny Smith',
  followerCount: 1350,
  isVerified: true,
  bio: 'Love coding and coffee ☕'
}
==Safe API Parsing==
Bad JSON {"theme":"dark", "version": }
Configuration error: Please check your data.
JSON {"username":"Jenny Smith","followerCount":1350,"isVerified":true,"bio":"Love coding and coffee ☕"} 
Parsed Config: {
  username: 'Jenny Smith',
  followerCount: 1350,
  isVerified: true,
  bio: 'Love coding and coffee ☕'
}
==Auto-Date==
Year: 2026
Month: 7
Formatted: 01/07/2026

Process finished with exit code 0
```