import { Card, CardContent, Typography, Box, Link } from "@mui/material";

export default function CompanyCard({ company }) {
  return (
    <Card elevation={3} sx={{ borderRadius: 3, "&:hover": { boxShadow: 6 } }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>{company.name}</Typography>
        <Typography color="text.secondary">{company.industry}</Typography>
        <Typography>{company.location}</Typography>
        <Typography variant="body2" sx={{ mt: 1 }}>Employees: {company.employees}</Typography>
        <Box sx={{ mt: 2 }}>
          <Link href={company.website} target="_blank" underline="hover">
            Visit Website
          </Link>
        </Box>
      </CardContent>
    </Card>
  );
}
