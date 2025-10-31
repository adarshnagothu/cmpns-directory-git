import { Box, CircularProgress, Typography } from "@mui/material";

export default function Loader() {
  return (
    <Box
      sx={{
        height: "60vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <CircularProgress color="primary" size={60} />
      <Typography variant="body1" sx={{ mt: 2, color: "text.secondary" }}>
        Loading companies...
      </Typography>
    </Box>
  );
}
