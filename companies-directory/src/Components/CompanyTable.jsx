import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Link,
  Typography,
} from "@mui/material";

export default function CompanyTable({ companies }) {
  return (
    <TableContainer component={Paper} elevation={3} sx={{ borderRadius: 2 }}>
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
            <TableCell><Typography fontWeight="bold">Name</Typography></TableCell>
            <TableCell><Typography fontWeight="bold">Industry</Typography></TableCell>
            <TableCell><Typography fontWeight="bold">Location</Typography></TableCell>
            <TableCell align="right"><Typography fontWeight="bold">Employees</Typography></TableCell>
            <TableCell><Typography fontWeight="bold">Website</Typography></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {companies.map((company) => (
            <TableRow key={company.id} hover>
              <TableCell>{company.name}</TableCell>
              <TableCell>{company.industry}</TableCell>
              <TableCell>{company.location}</TableCell>
              <TableCell align="right">{company.employees}</TableCell>
              <TableCell>
                <Link href={company.website} target="_blank" underline="hover" color="primary">
                  Visit
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
