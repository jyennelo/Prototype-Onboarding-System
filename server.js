const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const DATA_FILE = "./data/employees.json";

// Read data
const readData = () => {
  return JSON.parse(fs.readFileSync(DATA_FILE));
};

// Write data
const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// Get all employees
app.get("/employees", (req, res) => {
  res.json(readData());
});

// Add employee
app.post("/employees", (req, res) => {
  const data = readData();
  const newEmployee = {
    id: Date.now(),
    name: req.body.name,
    role: req.body.role,
    tasks: [
      { title: "Submit Documents", done: false },
      { title: "IT Setup", done: false },
      { title: "HR Orientation", done: false }
    ]
  };

  data.push(newEmployee);
  writeData(data);
  res.json(newEmployee);
});

// Update task
app.put("/employees/:id/task/:index", (req, res) => {
  const data = readData();
  const emp = data.find(e => e.id == req.params.id);

  if (emp) {
    emp.tasks[req.params.index].done = req.body.done;
    writeData(data);
    res.json(emp);
  } else {
    res.status(404).send("Employee not found");
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
