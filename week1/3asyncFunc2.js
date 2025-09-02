const fs = require('fs');

fs.readFile("a.txt", "utf-8", function(err, data) {
  if (err) {
    console.error("Error reading file:", err);
    return; // Important: Stop further execution in the callback
  }
  console.log(data);
});

console.log("This is a message");