import CompaniesPage from "./Components/pages/CompaniesPage";
import { Box, AppBar, Toolbar, Typography, Container } from "@mui/material";

export default function App() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" color="primary" elevation={1}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Companies Directory
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg">
        <CompaniesPage />
      </Container>
    </Box>
  );
}
