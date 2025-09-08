import { Stack, ToggleButtonGroup, ToggleButton } from "@mui/material";
import React from "react";

type FilterType = "all" | "completed" | "uncompleted" | "deleted";

interface FilterBarProps {
  filter: FilterType;
  setFilter: (v: FilterType) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ filter, setFilter }) => (
  <Stack alignItems="center" mt={2}>
    <ToggleButtonGroup
      color="primary"
      value={filter}
      exclusive
      onChange={(_event, newFilter: FilterType | null) => {
        if (newFilter) setFilter(newFilter);
      }}
      aria-label="Platform"
    >
      <ToggleButton value="all">All</ToggleButton>
      <ToggleButton value="completed">Completed</ToggleButton>
      <ToggleButton value="uncompleted">Uncompleted</ToggleButton>
      <ToggleButton value="deleted">Deleted</ToggleButton>
    </ToggleButtonGroup>
  </Stack>
);

export default FilterBar;
