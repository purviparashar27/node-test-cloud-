const express = require("express");
const app = express();

// Root route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to Simple Node.js Backend!" });
});

// Status route
app.get("/status", (req, res) => {
  res.json({ status: "success", service: "running" });
});

// Users route
app.get("/users", (req, res) => {
  res.json({
    users: [
      { id: 1, name: "Purvi Parashar" },
      { id: 2, name: "Shubhranshu Sahu"},
      { id: 3, name: "Samia Khan" },
      { id: 4, name: "Uday Verma" }
    ]
  });
});

// Items route
app.get("/items", (req, res) => {
  res.json({
    items: [
      { item_id: 101, name: "Breadboard" },
      { item_id: 102, name: "555 Timer IC" },
      { item_id: 103, name: "NodeMCU ESP32" }
    ]
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
