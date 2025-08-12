import React, { useState, useEffect } from "react";

function App() {
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);

  // Fetch all todos from backend
  const getTodos = async () => {
    try {
      const response = await fetch("http://localhost:9001/todos");
      const jsonData = await response.json();
      setTodos(jsonData);
    } catch (err) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

  // Create a new todo
  const addTodo = async (e) => {
    e.preventDefault();
    try {
      const body = { description };
      const response = await fetch("http://localhost:9001/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const newTodo = await response.json();
      setTodos([...todos, newTodo]);
      setDescription("");
    } catch (err) {
      console.error(err.message);
    }
  };
}