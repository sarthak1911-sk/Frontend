// // Current date & time
// let now = new Date();
// console.log(now);

// // Specific date
// let d1 = new Date("2025-09-19");
// console.log(d1);

// // With year, month (0-based), day
// let d2 = new Date(2025, 8, 19); // (2025, September, 19)
// console.log(d2);

// // With year, month, day, hours, minutes, seconds, ms
// let d3 = new Date(2025, 8, 19, 10, 30, 0, 0);
// console.log(d3);

// // From timestamp (milliseconds since Jan 1, 1970)
// let d4 = new Date(1695110400000);
// console.log(d4);

// let d = new Date();

// console.log(d.getFullYear());  // Year (e.g., 2025)
// console.log(d.getMonth());     // Month (0 = Jan, 11 = Dec)
// console.log(d.getDate());      // Day of month (1–31)
// console.log(d.getDay());       // Day of week (0 = Sun, 6 = Sat)
// console.log(d.getHours());     // Hour (0–23)
// console.log(d.getMinutes());   // Minutes (0–59)
// console.log(d.getSeconds());   // Seconds (0–59)
// console.log(d.getMilliseconds()); // Milliseconds
// console.log(d.getTime());      // Timestamp (ms since 1970-01-01)

// let d = new Date();

// d.setFullYear(2030);
// d.setMonth(0);      // January
// d.setDate(15);
// d.setHours(12);
// d.setMinutes(45);
// d.setSeconds(30);

// console.log(d);

// let d = new Date();

// console.log(d.toDateString());   // "Fri Sep 19 2025"
// console.log(d.toTimeString());   // "10:25:30 GMT+0530 (India Standard Time)"
// console.log(d.toISOString());    // "2025-09-19T04:55:30.123Z"
// console.log(d.toLocaleDateString()); // Local format date
// console.log(d.toLocaleTimeString()); // Local format time
// console.log(d.toLocaleString());     // Date + time

// console.log(Date.now());          // Current timestamp
// console.log(Date.parse("2025-09-19")); // Parse date → timestamp
// console.log(Date.UTC(2025, 8, 19));    // UTC timestamp

// let d = new Date();
// d.setDate(d.getDate() + 7);  // Add 7 days
// console.log(d);

// let start = new Date("2025-01-01");
// let end = new Date("2025-12-31");
// let diff = end - start;   // Difference in ms
// console.log(diff / (1000 * 60 * 60 * 24)); // Days between

// let d1 = new Date("2025-09-19");
// let d2 = new Date("2025-12-25");

// console.log(d1 < d2);   // true
// console.log(d1.getTime() === d2.getTime()); // false

// let d = new Date();

// console.log(d.getUTCHours());  // UTC hour
// console.log(d.toUTCString());  // "Fri, 19 Sep 2025 04:55:30 GMT"

// console.log(new Date(1758265456123));

function formatDate(date) {
  return (
    date.getFullYear() +
    "/" +
    (date.getMonth() + 1) +
    "/" +
    date.getDate() +
    "/" +
    date.getHours() +
    ":" +
    date.getMinutes() +
    ":" +
    date.getSeconds()
  );
}

let d = new Date();
console.log(formatDate(d)); // e.g., "19/09/2025"
