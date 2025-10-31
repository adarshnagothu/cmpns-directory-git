import { useState, useMemo } from "react";
import { Grid, Container, Typography, Pagination, ToggleButton, ToggleButtonGroup } from "@mui/material";
import useCompanies from "../hooks/useCompanies";
import CompanyCard from '../CompanyCard';
import Filters from '../Filters';
import Loader from '../Loader';
import ErrorState from '../ErrorState';
import CompanyTable from '../CompanyTable';


export default function CompaniesPage() {
  const { companies, filtered, setFiltered, loading, error } = useCompanies();
  const [filters, setFilters] = useState({ search: "", industry: "", location: "" });
  const [view, setView] = useState("card");
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;

  const industries = [...new Set(companies.map(c => c.industry))];
  const locations = [...new Set(companies.map(c => c.location))];

  const visibleCompanies = useMemo(() => {
    let data = companies;
    if (filters.search) data = data.filter(c => c.name.toLowerCase().includes(filters.search.toLowerCase()));
    if (filters.industry) data = data.filter(c => c.industry === filters.industry);
    if (filters.location) data = data.filter(c => c.location === filters.location);
    setFiltered(data);
    return data.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  }, [filters, page, companies]);

  if (loading) return <Loader />;
  if (error) return <ErrorState message={error} />;

  return (
    <Container sx={{ py: 5 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Companies Directory
      </Typography>

      <Filters filters={filters} setFilters={setFilters} industries={industries} locations={locations} />

      <ToggleButtonGroup
        color="primary"
        value={view}
        exclusive
        onChange={(e, val) => val && setView(val)}
        sx={{ mb: 3 }}
      >
        <ToggleButton value="card">Card View</ToggleButton>
        <ToggleButton value="table">Table View</ToggleButton>
      </ToggleButtonGroup>

      {view === "card" ? (
        <Grid container spacing={3}>
          {visibleCompanies.map(c => (
            <Grid key={c.id} item xs={12} sm={6} md={4}>
              <CompanyCard company={c} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <CompanyTable companies={visibleCompanies} />
      )}

      <Pagination
        count={Math.ceil(filtered.length / itemsPerPage)}
        page={page}
        onChange={(e, val) => setPage(val)}
        sx={{ mt: 4, display: "flex", justifyContent: "center" }}
      />
    </Container>
  );
}
