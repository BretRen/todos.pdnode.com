"use client";
import { useState } from "react";
import { Container, Paper, Typography } from "@mui/material";
import TodoInput from "../components/TodoInput";
import FilterBar from "../components/FilterBar";
import TodoList from "../components/TodoList";

export default function Home() {
  const [todos, setTodos] = useState([
    { title: "Sample Todo", completed: false, id: 1 },
  ]);
  const [deletedTodos, setDeletedTodos] = useState<typeof todos>([]);
  const [newTodo, setNewTodo] = useState("");
  const [filter, setFilter] = useState<"all" | "completed" | "uncompleted" | "deleted">("all");
  const filteredTodos =
    filter === "deleted"
      ? deletedTodos
      : todos
        .filter((todo) => {
          if (filter === "all") return true;
          if (filter === "completed") return todo.completed;
          if (filter === "uncompleted") return !todo.completed;
          return true;
        })
        .sort((a, b) => {
          if (filter === "all") {
            // 未完成的在上面，已完成的在下面
            return a.completed === b.completed ? 0 : a.completed ? 1 : -1;
          }
          return 0;
        });

  return (
    <Container
      maxWidth="sm"
      sx={{ display: "flex", alignItems: "center", minHeight: "100vh" }}
    >
      <Paper elevation={6} sx={{ width: "100%", p: 4, borderRadius: 3 }}>
        <Typography variant="h4" fontWeight="bold" textAlign="center" gutterBottom>
          Todos
        </Typography>
        <TodoInput
          newTodo={newTodo}
          setNewTodo={setNewTodo}
          onAdd={() => {
            if (newTodo.trim()) {
              setTodos([...todos, { title: newTodo, completed: false, id: Date.now() }]);
              setNewTodo("");
            }
          }}
        />
        <FilterBar filter={filter} setFilter={setFilter} />
        <TodoList
          todos={filteredTodos}
          filter={filter}
          onDelete={(todo) => {
            setTodos(todos.filter((t) => t.id !== todo.id));
            setDeletedTodos([...deletedTodos, todo]);
          }}
          onRestore={(todo) => {
            setDeletedTodos(deletedTodos.filter((t) => t.id !== todo.id));
            setTodos([...todos, todo]);
          }}
          onToggle={(todo) => {
            setTodos(
              todos.map((t) =>
                t.id === todo.id ? { ...t, completed: !t.completed } : t
              )
            );
          }}
        />
        {/* 空状态 */}
        {filter !== "deleted" && todos.length === 0 && (
          <Typography textAlign="center" mt={4} color="text.secondary">
            No todos yet! 🎉
          </Typography>
        )}
      </Paper>
    </Container>
  );
}
