const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb+srv://ayushdeep5800_db_user:AJAYpinki20@cluster0.nzdlevm.mongodb.net/todo");

const TaskSchema = new mongoose.Schema({
  title: String,
  description: String,
  datetime: String,
  priority: String,
  status: String
});

const Task = mongoose.model("Task", TaskSchema);

// Routes
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

app.post("/tasks", async (req, res) => {
  const newTask = await Task.create(req.body);
  res.json(newTask);
});

app.put("/tasks/:id", async (req, res) => {
  const updated = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

app.delete("/tasks/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

app.listen(4000, () => console.log("Server running on http://localhost:4000"));
