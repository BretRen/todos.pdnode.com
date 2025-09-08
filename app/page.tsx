"use client";
import { useState } from "react";
import {
  Box,
  Button,
  ToggleButtonGroup,
  ToggleButton,
  Checkbox,
  Container,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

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

        {/* 输入框 + 添加按钮 */}
        <Stack direction="row" spacing={2} mt={2}>
          <TextField
            fullWidth
            label="Add a new todo..."
            variant="outlined"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
          />
          <Button
            variant="contained"
            color="primary"
            onClick={() => {
              if (newTodo.trim()) {
                setTodos([...todos, { title: newTodo, completed: false, id: Date.now() }]);
                setNewTodo("");
              }
            }}
          >
            Add
          </Button>
        </Stack>
        <Stack alignItems="center" mt={2}>
          <ToggleButtonGroup
            color="primary"
            value={filter}
            exclusive
            onChange={(event, newFilter) => {
              setFilter(newFilter);
            }}
            aria-label="Platform"
          >
            <ToggleButton value="all">All</ToggleButton>
            <ToggleButton value="completed">Completed</ToggleButton>
            <ToggleButton value="uncompleted">Uncompleted</ToggleButton>
            <ToggleButton value="deleted">Deleted</ToggleButton>
          </ToggleButtonGroup>
        </Stack>

        {/* Todo 列表 */}
        <List sx={{ mt: 3 }}>
          {filteredTodos.map((todo) => (
            <ListItem
              key={todo.id}
              secondaryAction={
                filter !== "deleted" ? (
                  <IconButton
                    edge="end"
                    color="error"
                    onClick={() => {
                      setTodos(todos.filter((t) => t.id !== todo.id));
                      setDeletedTodos([...deletedTodos, todo]);
                    }}
                  >
                    <DeleteIcon />
                  </IconButton>
                ) : (
                  <Button
                    variant="outlined"
                    color="success"
                    onClick={() => {
                      setDeletedTodos(deletedTodos.filter((t) => t.id !== todo.id));
                      setTodos([...todos, todo]);
                    }}
                  >
                    Undo
                  </Button>
                )
              }
            >
              {filter !== "deleted" && (
                <Checkbox
                  edge="start"
                  checked={todo.completed}
                  onChange={() => {
                    setTodos(
                      todos.map((t) =>
                        t.id === todo.id ? { ...t, completed: !t.completed } : t
                      )
                    );
                  }}
                />
              )}
              <ListItemText
                primary={todo.title}
                sx={{
                  textDecoration:
                    filter !== "deleted" && todo.completed ? "line-through" : "none",
                  color:
                    filter === "deleted"
                      ? "text.disabled"
                      : todo.completed
                        ? "text.secondary"
                        : "text.primary",
                  fontStyle: filter === "deleted" ? "italic" : "normal",
                }}
              />
            </ListItem>

          ))}
        </List>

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
