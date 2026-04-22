import { TextField, MenuItem, Grid } from "@mui/material";

const FiltersPage= ({ search, setSearch, location, setLocation, industry, setIndustry,locations,industries}) => {
  return (
    <Grid container spacing={4} sx={{ marginBottom: 3 }}>
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label="Search Company"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Grid>

      <Grid item xs={12} md={4}>
        <TextField
          select
          fullWidth
          label="Location"
          style={{ width: 100}}
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
         <MenuItem value="">All</MenuItem>
            {locations.map((loc) => (
                <MenuItem key={loc} value={loc}>
                {loc}
                </MenuItem>
            ))}
        </TextField>
      </Grid>

      <Grid item xs={12} md={4}>
        <TextField
          select
          fullWidth
          label="Industry"
          style={{ width: 100}}
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
        >
           <MenuItem value="">All</MenuItem>
            {industries.map((ind) => (
                <MenuItem key={ind} value={ind}>
                {ind}
                </MenuItem>
            ))}
        </TextField>
      </Grid>
    </Grid>
  );
};

export default FiltersPage;