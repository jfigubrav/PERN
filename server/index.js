const express = require("express");
const cors = require("cors");
const queries = require("./queries");

const app = express();

app.use(cors());
app.use(express.json());

// Routes

app.get("/todos", async (req, res) => {
  try {
    const result = await queries.getTodos();
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
  }
});

app.get("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await queries.getTodoById(id);
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
  }
});

app.post("/todos", async (req, res) => {
  try {
    const { description } = req.body;
    const result = await queries.createTodo(description);
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
  }
});

app.put("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { description } = req.body;
    await queries.updateTodo(id, description);
    res.json("Todo was updated!");
  } catch (err) {
    console.error(err.message);
  }
});

app.delete("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await queries.deleteTodo(id);
    res.json("Todo was deleted!");
  } catch (err) {
    console.error(err.message);
  }
});

app.listen(9001, () => {
  console.log("Server started on port 9001");
});