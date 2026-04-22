import { Card, CardContent, Typography } from "@mui/material";

const CompanyCardsPage = ({ company }) => {
  return (
    <Card sx={{ minWidth: 250, margin: 2, '&:hover': { boxShadow: 6 }}}>
      <CardContent>
        <Typography variant="h6">{company.name}</Typography>
        <Typography color="text.secondary">
           {company.location}
        </Typography>
        <Typography variant="body2">
          {company.industry}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default CompanyCardsPage;


