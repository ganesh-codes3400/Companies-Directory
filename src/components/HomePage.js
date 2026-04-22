import React, { useEffect, useState } from "react";
import { Container, Typography } from "@mui/material";
import { getCompanies } from "../components/api";
import FiltersPage from '../components/filtersPage'
import CompanyListPage from '../components/companyListPage'
import Loader from "../components/loader";
import PaginationPage from "../components/paginationPage";

const HomePage = () => {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 4;

  const locations = [...new Set(data.map(c => c.location))];
   const industries = [...new Set(data.map(c => c.industry))];

  useEffect(() => {
    getCompanies().then((response) => {
      setData(response);
      setFiltered(response);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    let result = data;

    if (search) {
      result = result.filter((searchCompany) =>
        searchCompany.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (location) {
      result = result.filter((companyLocation) => companyLocation.location === location);
    }

    if (industry) {
      result = result.filter((companyIndustry) => companyIndustry.industry === industry);
    }

    setFiltered(result);
    setCurrentPage(1);
  }, [search, location, industry, data]);

  const start = (currentPage - 1) * perPage;
  const paginated = filtered.slice(start, start + perPage);

  if (loading) return <Loader />;

  return (
    <Container>
      <Typography variant="h4" gutterBottom sx={{ mt: 2 }}>
        Companies Directory
      </Typography>

      <FiltersPage
        search={search}
        setSearch={setSearch}
        location={location}
        setLocation={setLocation}
        industry={industry}
        setIndustry={setIndustry}
        locations={locations}
        industries={industries}
      />

      <CompanyListPage companies={paginated} />

      <PaginationPage
        total={filtered.length}
        perPage={perPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </Container>
  );
};

export default HomePage;