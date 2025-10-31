import { useEffect, useState } from "react";
import axios from "axios";

export default function useCompanies() {
  const [companies, setCompanies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("/companies.json")
      .then(res => {
        setCompanies(res.data);
        setFiltered(res.data);
      })
      .catch(() => setError("Failed to load companies."))
      .finally(() => setLoading(false));
  }, []);

  return { companies, filtered, setFiltered, loading, error };
}
