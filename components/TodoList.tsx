import { List, ListItem, ListItemText, Checkbox, IconButton, Button } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import React from "react";

interface Todo {
  title: string;
  completed: boolean;
  id: number;
}

interface TodoListProps {
  todos: Todo[];
  filter: string;
  onDelete: (todo: Todo) => void;
  onRestore: (todo: Todo) => void;
  onToggle: (todo: Todo) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, filter, onDelete, onRestore, onToggle }) => (
  <List sx={{ mt: 3 }}>
    {todos.map((todo) => (
      <ListItem
        key={todo.id}
        secondaryAction={
          filter !== "deleted"
            ? (
              <IconButton
                edge="end"
                color="error"
                onClick={() => onDelete(todo)}
              >
                <DeleteIcon />
              </IconButton>
            )
            : (
              <Button
                variant="outlined"
                color="success"
                onClick={() => onRestore(todo)}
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
            onChange={() => onToggle(todo)}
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
);

export default TodoList;
