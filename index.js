const fs = require("fs");
const path = require("path");

// using readfile async callback function
function readJsonFileCallBack() {
  const filePath = path.join(__dirname, "data.json");

  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      console.error("Error reading file", err);
      return;
    }

    try {
      const jsonData = JSON.parse(data);
      console.log("JSON DATA : ", jsonData);
      console.log("JSON DATA users :", jsonData.users);
      console.log("JSON DATA settings :", jsonData.settings);
    } catch (err) {
      console.error("Error parsing JSON Data", err);
    }
  });
}

console.log("REading JSON DATA file using fs readFile async callback function");
readJsonFileCallBack();
