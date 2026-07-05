# StayNest — Hotel Booking Frontend

A premium, fully responsive hotel discovery frontend built with **React**,
**plain CSS3**, and **Axios**, powered entirely by the live
[Hotel Search API](https://demohotelsapi.pythonanywhere.com/).

No mock data, no hardcoded hotels — every hotel, price, rating, and photo
you see comes straight from the API at runtime.

---

## ✨ Features

- **Home** — hero search, top-rated featured hotels (live from the API), city shortcuts
- **Hotels** — full listing with search, city filter chips, price & rating range filters, sorting, and pagination — all driven by the API's own query parameters and reflected in the URL
- **Hotel Details** — photo gallery, description, rating, price, and "more hotels nearby" pulled from the same city
- **About / Contact** — static informational pages with a validated contact form
- **404 Page** — friendly not-found screen for unmatched routes
- Responsive navigation with a mobile slide-in menu
- Loading skeletons/spinners, error states with retry, and empty states
- Scroll-to-top button, smooth page transitions, glassmorphism accents, hover animations — all CSS-only

## 🧱 Tech Stack

- React 18 (functional components + hooks)
- React Router v6
- Axios
- Plain CSS3 (custom properties, no framework, no CSS modules)
- Vite (build tool / dev server)

## 🔌 API Usage

All network access lives in **`src/services/hotelApi.js`**, the single
source of truth for talking to the API:

| Function | Endpoint | Notes |
|---|---|---|
| `fetchHotels(params)` | `GET /hotels/` | Accepts `search`, `location`, `price`, `min_price`, `max_price`, `rating`, `min_rating`, `max_rating`, `order_by`, `limit`, `skip` |
| `fetchHotelById(id)` | `GET /hotels/<id>/` | Falls back to filtering the full list client-side if the response shape is unexpected, so the details page stays resilient |

The response envelope `{ status, count, returned, message, data }` is
normalized once in the service layer so components only ever deal with a
clean `{ hotels, count, returned }` shape.

## 📁 Folder Structure

```
src/
 ├── components/     Reusable UI (Navbar, Footer, HotelCard, FilterBar, etc.)
 ├── pages/           Route-level views (Home, Hotels, HotelDetails, About, Contact, NotFound)
 ├── services/        hotelApi.js — the only place that calls the API
 ├── hooks/           useHotels, useDebounce, useScrollPosition
 ├── styles/          variables.css, reset.css, animations.css, buttons.css, layout.css
 ├── utils/           format.js, constants.js
 ├── App.jsx
 └── main.jsx
```

## 🚀 Getting Started

**Requirements:** Node.js 18+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (opens http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

> The app makes live requests to `https://demohotelsapi.pythonanywhere.com`,
> so an active internet connection is required.

## 🧹 Linting

```bash
npm run lint
```

## 📦 Deploying

`npm run build` outputs a static `dist/` folder that can be deployed to any
static host (Vercel, Netlify, GitHub Pages, etc.) — no server-side code is
required.

## 📝 Notes

- The API does not expose a booking/reservation endpoint, so the "Book Now"
  action on the Hotel Details page surfaces an honest confirmation message
  rather than fabricating a booking flow.
- City chips, sort options, and price/rating slider bounds in
  `src/utils/constants.js` are UI conveniences for building query params —
  actual hotel data displayed anywhere in the app always comes from the
  live API response.
