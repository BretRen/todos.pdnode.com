import { Stack, TextField, Button } from "@mui/material";
import React from "react";

interface TodoInputProps {
  newTodo: string;
  setNewTodo: (v: string) => void;
  onAdd: () => void;
}

const TodoInput: React.FC<TodoInputProps> = ({ newTodo, setNewTodo, onAdd }) => (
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
      onClick={onAdd}
    >
      Add
    </Button>
  </Stack>
);

export default TodoInput;
