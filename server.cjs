const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const XLSX = require("xlsx");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const FILE_PATH = "contact_messages.xlsx";

// Create file if not exists
if (!fs.existsSync(FILE_PATH)) {
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet([]);
  XLSX.utils.book_append_sheet(wb, ws, "Contacts");
  XLSX.writeFile(wb, FILE_PATH);
}

app.post("/submit", (req, res) => {
  const { name, email, message } = req.body;

  const wb = XLSX.readFile(FILE_PATH);
  const ws = wb.Sheets["Contacts"];
  const data = XLSX.utils.sheet_to_json(ws);

  data.push({
    Name: name,
    Email: email,
    Message: message,
    Date: new Date().toLocaleString(),
  });

  const newWs = XLSX.utils.json_to_sheet(data);
  wb.Sheets["Contacts"] = newWs;

  XLSX.writeFile(wb, FILE_PATH);

  res.json({ success: true });
});

app.listen(5000, () => console.log("Server running on port 5000"));
