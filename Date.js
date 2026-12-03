// ================== DATE IN JAVASCRIPT ==================

// ================== 1. CREATE DATE ==================
let now = new Date();
console.log(now); // current date & time

// Specific date
let d1 = new Date("2025-01-01");
console.log(d1);

// Year, month (0-based), day
let d2 = new Date(2025, 0, 1);
console.log(d2);


// ================== 2. GET METHODS ==================
let date = new Date();

console.log(date.getFullYear());  // year
console.log(date.getMonth());     // month (0-11)
console.log(date.getDate());      // day
console.log(date.getDay());       // weekday (0-6)

console.log(date.getHours());     // hours
console.log(date.getMinutes());   // minutes
console.log(date.getSeconds());   // seconds
console.log(date.getMilliseconds()); // ms


// ================== 3. SET METHODS ==================
let d = new Date();

d.setFullYear(2026);
d.setMonth(5);   // June
d.setDate(15);

console.log(d);


// ================== 4. FORMATTING ==================
let today = new Date();

console.log(today.toDateString());   // readable date
console.log(today.toTimeString());   // time
console.log(today.toISOString());    // ISO format
console.log(today.toLocaleDateString()); // local format


// ================== 5. TIMESTAMP ==================
let t1 = Date.now(); // milliseconds
console.log(t1);

let t2 = new Date().getTime();
console.log(t2);


// ================== 6. DATE DIFFERENCE ==================
let start = new Date("2025-01-01");
let end = new Date("2025-01-10");

let diff = end - start;
console.log(diff / (1000 * 60 * 60 * 24)); // days


// ================== 7. ADD DAYS ==================
let future = new Date();

future.setDate(future.getDate() + 5);
console.log(future);


// ================== 8. VALID DATE ==================
let invalid = new Date("abc");
console.log(invalid); // Invalid Date


// ================== TRICKY INTERVIEW ==================

// Month is 0-based
let test = new Date(2025, 0, 1);
console.log(test.getMonth()); // 0 (January)

// Date subtraction
console.log(new Date() - new Date()); // 0 or small diff


// ================== REAL PLAYWRIGHT USAGE ==================

// Example: timestamp for logs
let timestamp = new Date().toISOString();
console.log("Test Run:", timestamp);

// Example: validate date format
let apiDate = "2025-03-25";

let parsed = new Date(apiDate);

if (!isNaN(parsed)) {
    console.log("Valid date");
}

// Example: check expiry
let expiry = new Date("2025-12-31");
let current = new Date();

if (current < expiry) {
    console.log("Not expired");
}