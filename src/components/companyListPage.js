import { Grid } from "@mui/material";
import CompanyCardsPage from '../components/companyCards'

const CompanyListPage = ({ companies }) => {
  if (!companies.length) return <p>No companies found</p>;

  return (
    <Grid container>
      {companies.map((companyies) => (
        <Grid item xs={12} sm={6} md={4} key={companyies.id}>
          <CompanyCardsPage company={companyies} />
        </Grid>
      ))}
    </Grid>
  );
};

export default CompanyListPage;