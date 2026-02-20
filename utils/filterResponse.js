export const filterResponse = (data, filterKey, filterValue) => {
  return data.filter((item) => {
    return item[filterKey].toLowerCase() === filterValue.toLowerCase();
  });
};