const fs = require("fs");
console.log("1: start");

fs.readFile("data.txt", "utf8", (err, data) => {
  console.log("3: file contents:", data);
});

console.log("2: end of sync code");

setTimeout(() => console.log("timeout"), 0);
setImmediate(() => console.log("immediate"));

fs.readFile(__filename, () => {
  setTimeout(() => console.log("timeout"), 0);
  setImmediate(() => console.log("immediate"));
});