// Cities featured on the API playground page — used for quick-filter chips.
// These are illustrative starting points; the actual list of hotels/locations
// always comes live from the API response, never hardcoded hotel data.
export const FEATURED_CITIES = [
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

// Sorting options mapped to the API's `order_by` query parameter.
export const SORT_OPTIONS = [
  { label: 'Recommended', value: '' },
  { label: 'Price: Low to High', value: 'price' },
  { label: 'Price: High to Low', value: '-price' },
  { label: 'Rating: High to Low', value: '-rating' },
  { label: 'Rating: Low to High', value: 'rating' },
  { label: 'Name: A to Z', value: 'name' },
  { label: 'Name: Z to A', value: '-name' },
];

// The API documentation's own example bounds — used to seed the price slider.
export const PRICE_MIN_BOUND = 1000;
export const PRICE_MAX_BOUND = 10000;

export const RATING_MIN_BOUND = 0;
export const RATING_MAX_BOUND = 5;

export const PAGE_SIZE = 12;
