import http, { createServer } from "node:http";
import { getDataFromDB } from "./databse/db.js";
import { sendResponse } from "./utils/sendResponse.js";
import { filterResponse } from "./utils/filterResponse.js";
import { getDataByQuery } from "./utils/getDataByQuery.js";

const PORT = process.env.PORT || 7000;

const server = createServer(async (req, res) => {
  const data = await getDataFromDB();

  const urlObj = new URL(req.url, `http://${req.headers.host}`);
  const queryParams = Object.fromEntries(urlObj.searchParams);

  if (urlObj.pathname === "/api" && req.method === "GET") {
    let filteredData = data;

    // console.log(queryParams, urlObj.pathname);
    filteredData = getDataByQuery(filteredData, queryParams);

    sendResponse(res, 200, filteredData);
  } else if (req.url.startsWith("/api/continent") && req.method === "GET") {
    const continent = req.url.split("/").pop();
    const filteredData = filterResponse(data, "continent", continent);
    sendResponse(res, 200, filteredData);
  } else if (req.url.startsWith("/api/country") && req.method === "GET") {
    const country = req.url.split("/").pop();
    const filteredData = filterResponse(data, "country", country);
    sendResponse(res, 200, filteredData);
  } else {
    sendResponse(res, 404, {
      error: "not found",
      message: "The requested route does not exist",
    });
  }
});

server.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
