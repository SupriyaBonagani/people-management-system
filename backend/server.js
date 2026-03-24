const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());

mongoose.connect("mongodb://127.0.0.1:27017/peopleDB");

// Schema
const personSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  mobile: String,
});

const Person = mongoose.model("Person", personSchema);

// GET
app.get("/person", async (req, res) => {
  const people = await Person.find();
  res.json(people);
});

// POST
app.post("/person", async (req, res) => {
  const person = new Person(req.body);
  await person.save();
  res.json(person);
});

// PUT
app.put("/person/:id", async (req, res) => {
  const updated = await Person.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// DELETE
app.delete("/person/:id", async (req, res) => {
  await Person.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});