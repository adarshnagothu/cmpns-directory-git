import { Box, TextField, MenuItem, Stack } from "@mui/material";

export default function Filters({ filters, setFilters, industries, locations }) {
  return (
    <Box sx={{ mb: 3 }}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <TextField
          label="Search by Name"
          variant="outlined"
          fullWidth
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
        <TextField
          select
          label="Industry"
          value={filters.industry}
          onChange={(e) => setFilters({ ...filters, industry: e.target.value })}
          fullWidth
        >
          <MenuItem value="">All Industries</MenuItem>
          {industries.map(ind => <MenuItem key={ind} value={ind}>{ind}</MenuItem>)}
        </TextField>
        <TextField
          select
          label="Location"
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          fullWidth
        >
          <MenuItem value="">All Locations</MenuItem>
          {locations.map(loc => <MenuItem key={loc} value={loc}>{loc}</MenuItem>)}
        </TextField>
      </Stack>
    </Box>
  );
}
