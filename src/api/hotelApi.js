// src/api/hotelApi.js
// Single source of truth for talking to the Hotel Search API.
// Docs: https://demohotelsapi.pythonanywhere.com/

const BASE_URL = 'https://demohotelsapi.pythonanywhere.com/hotels/';

/**
 * Build a query string from a params object, skipping empty/undefined values.
 */
function buildQuery(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      search.append(key, value);
    }
  });
  const qs = search.toString();
  return qs ? `?${qs}` : '';
}

/**
 * Fetch hotels from the API with optional filters.
 *
 * Supported params (per API docs):
 *  - search: matches name OR location (icontains)
 *  - location: matches location (icontains)
 *  - min_price / max_price
 *  - min_rating / max_rating
 *  - order_by: e.g. "-rating", "price"
 *  - limit / skip: pagination
 */
export async function fetchHotels(params = {}) {
  const url = `${BASE_URL}${buildQuery(params)}`;

  let response;
  try {
    response = await fetch(url);
  } catch (networkError) {
    throw new Error(
      'Could not reach the hotel service. Check your internet connection and try again.'
    );
  }

  if (!response.ok) {
    throw new Error(`Hotel service returned an error (status ${response.status}).`);
  }

  const payload = await response.json();

  // API wraps results in { status, count, returned, message, data }
  return {
    hotels: payload.data ?? [],
    count: payload.count ?? (payload.data ? payload.data.length : 0),
  };
}

/**
 * Fetch a single hotel by id, e.g. GET /hotels/5/
 */
export async function fetchHotelById(id) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${id}/`);
  } catch (networkError) {
    throw new Error(
      'Could not reach the hotel service. Check your internet connection and try again.'
    );
  }

  if (!response.ok) {
    throw new Error(`Hotel #${id} could not be found.`);
  }

  const payload = await response.json();
  // Some DRF-style endpoints return the object directly, others under `data`.
  return payload.data ?? payload;
}

export const LOCATIONS = [
  'Ahmedabad',
  'Bengaluru',
  'Chennai',
  'Delhi',
  'Goa',
  'Gurgaon',
  'Hyderabad',
  'Jaipur',
  'Kolkata',
  'Mumbai',
  'Noida',
  'Pune',
];
