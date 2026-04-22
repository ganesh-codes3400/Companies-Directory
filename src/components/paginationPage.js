import { Pagination as MuiPagination, Stack } from "@mui/material";

const PaginationPage = ({ total, perPage, currentPage, setCurrentPage }) => {
  const pages = Math.ceil(total / perPage);

  return (
    <Stack spacing={2} alignItems="center" sx={{ marginTop: 3 }}>
      <MuiPagination
        count={pages}
        page={currentPage}
        onChange={(e, value) => setCurrentPage(value)}
        color="primary"
      />
    </Stack>
  );
};

export default PaginationPage;