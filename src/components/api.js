import companiesData from "../components/companiesData";

export const getCompanies = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(companiesData);
    }, 800); 
  });
};