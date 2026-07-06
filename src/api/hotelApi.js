
const BASE_URL = "https://demohotelsapi.pythonanywhere.com/hotels";

// Get all hotels, or filter/search/sort them using query params
// params example: { search: "Mumbai", min_price: 1000, max_price: 9000, order_by: "-rating" }
export async function getHotels(params) {
  // Build the query string from the params object
  let query = "";
  if (params) {
    const searchParams = new URLSearchParams(params);
    query = "?" + searchParams.toString();
  }

  const response = await fetch(BASE_URL + "/" + query);

  if (!response.ok) {
    throw new Error("Failed to fetch hotels");
  }

  const result = await response.json();
  return result.data; // the array of hotels lives inside "data"
}


export async function getHotelById(id) {
  const response = await fetch(BASE_URL + "/" + id + "/");

  if (!response.ok) {
    throw new Error("Failed to fetch hotel details");
  }

  const result = await response.json();

  if (Array.isArray(result.data)) {
    return result.data[0];
  }
  return result.data;
}
