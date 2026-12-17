# Flex Living — Uganda Guest Intelligence

A guest reviews and reputation dashboard for Flex Living properties in Uganda. Property managers read, filter, and publish guest reviews from one place, track guest sentiment and infrastructure signals, and share a clean public review page for each property. The layout follows the review-analytics patterns of leading hospitality platforms.

**Live demo:** [https://flex-living-fawn.vercel.app/dashboard](https://flex-living-fawn.vercel.app/dashboard)

## Features

- **Guest intelligence** — overall guest score, 6-week rating trend, most praised drivers, and drivers that need attention, plus an AI-style summary.
- **Ugandan infrastructure signals** — reviews and scores cover power backup, water supply, Wi-Fi, security, breakfast, road access, and staff service.
- **Ugandan portfolio** — sample properties in Kampala (Kololo, Nakasero), Entebbe, Jinja, Gulu, and Mbarara.
- **Property performance** — rating, review volume, publish rate, trend, and infrastructure readiness for each property.
- **Filters** — filter by rating, category, channel, status, property, and date range.
- **Review management** — publish or hide reviews for the public page. Choices are saved in the browser, so they survive a reload.
- **Sorting** — sort by date, rating, guest, or property.
- **Public property page** — `/property/:propertyId` shows only published reviews, infrastructure readiness, the rating breakdown, and review counts.
- **Dark mode** — follows the system theme and remembers the user's choice.
- **Responsive** — works on desktop, tablet, and phone.

## Tech stack

- React 19 + TypeScript
- React Router 7
- Context API + `useReducer`
- Hostaway API with a Ugandan demo fallback
- Lucide icons, date-fns
- Create React App build, deployed on Vercel

## Run locally

```bash
npm install
npm start
```

Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard).

## Build

```bash
npm run build
```

The production build goes to `build/`. `vercel.json` rewrites all routes to `index.html` so deep links work on Vercel.

## Environment variables

```env
REACT_APP_HOSTAWAY_API_KEY=your_api_key_here
```

Without a key, the app uses the built-in Ugandan sample reviews.

## Project structure

```
src/
├── components/
│   ├── Dashboard/        # Header, guest intelligence, property cards, filters, review list
│   ├── PropertyPage/     # Public review page for one property
│   └── common/           # Rating display, loading spinner, error message
├── contexts/             # Reviews state and theme state
├── services/             # API layer, Hostaway and Google review services
└── types/                # Shared TypeScript types
```

## Deploy

The project is set up for Vercel. Import the repo, keep the default Create React App settings (build command `npm run build`, output directory `build`), and add `REACT_APP_HOSTAWAY_API_KEY` in the project settings.

## License

Proprietary software developed for Flex Living. All rights reserved.
