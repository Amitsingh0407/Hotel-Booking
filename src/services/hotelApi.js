import axios from 'axios';

/**
 * Base URL for the Hotel Search API.
 * Docs: https://demohotelsapi.pythonanywhere.com/
 * Live endpoint:  https://demohotelsapi.pythonanywhere.com/hotels/
 */
export const BASE_URL = 'https://demohotelsapi.pythonanywhere.com';

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
});

/**
 * Normalizes the API's `{status, count, returned, message, data}` envelope
 * into a plain `{ hotels, count, returned, message }` shape the UI can use.
 */
function normalizeListResponse(payload) {
  const data = payload?.data;
  const hotels = Array.isArray(data) ? data : data ? [data] : [];
  return {
    hotels,
    count: payload?.count ?? hotels.length,
    returned: payload?.returned ?? hotels.length,
    message: payload?.message ?? '',
  };
}

/**
 * Fetch hotels from the API with any combination of the query params the
 * API documentation exposes:
 *  - location            (icontains match on location)
 *  - search              (icontains match on name OR location)
 *  - price               (exact price match)
 *  - min_price/max_price (range filter)
 *  - rating              (exact rating match)
 *  - min_rating/max_rating (range filter)
 *  - order_by            (e.g. "-rating", "price")
 *  - limit / skip        (pagination)
 */
export async function fetchHotels(params = {}) {
  // Strip empty/undefined/null values so we never send noisy query strings.
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== undefined && value !== null && value !== ''
    )
  );

  const response = await client.get('/hotels/', { params: cleanParams });
  return normalizeListResponse(response.data);
}

/**
 * Fetch a single hotel by its ID using the documented
 * `GET /hotels/<id>/` endpoint. Falls back to filtering the full hotel
 * list client-side if the API ever returns an unexpected shape, so the
 * Hotel Details page stays resilient without inventing any data.
 */
export async function fetchHotelById(id) {
  try {
    const response = await client.get(`/hotels/${id}/`);
    const data = response.data?.data ?? response.data;
    if (Array.isArray(data)) {
      return data.find((h) => String(h.id) === String(id)) ?? null;
    }
    if (data && typeof data === 'object' && 'id' in data) {
      return data;
    }
    throw new Error('Unexpected hotel detail response shape');
  } catch (err) {
    // Fallback: pull the full list and find the hotel locally. This keeps
    // the Hotel Details page working even if the by-id endpoint hiccups,
    // while still only ever using real API data.
    const { hotels } = await fetchHotels();
    const found = hotels.find((h) => String(h.id) === String(id));
    if (found) return found;
    throw err;
  }
}

export default { fetchHotels, fetchHotelById };
