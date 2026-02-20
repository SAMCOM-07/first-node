export const getDataByQuery = (data, queryObj) => {
  const { country, continent, is_open_to_public } = queryObj;

//   const isOpenToPublic = Boolean(is_open_to_public)
  
  console.log(queryObj);

 if (continent) {
    data = data.filter(destination =>
      destination.continent.toLowerCase() === continent.toLowerCase()
    )
  }

  if (country) {
    data = data.filter(destination =>
      destination.country.toLowerCase() === country.toLowerCase()
    )
  }

  if (is_open_to_public) {
    data = data.filter(destination =>
      destination.is_open_to_public === JSON.parse(is_open_to_public.toLowerCase())
    )
  }

  return data

};
