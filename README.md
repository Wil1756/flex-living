# Pearl Living Uganda — Stays & Guest Intelligence

A booking site and guest reviews dashboard for hand-picked Pearl Living stays across Uganda, in the colours of the Pearl of Africa: pearl cream, flag black, golden yellow and red. The public site at `/` follows the layout of [theflex.global](https://theflex.global/) and is localised for Uganda. The guest dashboard at `/dashboard` helps property managers read, filter, and publish guest reviews, track sentiment and infrastructure signals, use AI tools, and share a public review page for each property.

**Live demo:** [https://flex-living-fawn.vercel.app/dashboard](https://flex-living-fawn.vercel.app/dashboard)

## Features

- **Uganda landing page** — `/` shows a full-screen hero with destination and date search, 14 stays across 13 districts, Pearl Living promise, long-stay savings, corporate housing, guest stories, landlord offer and a newsletter form.
- **New Uganda logo** — house mark with a golden pearl sun and a red band, across the header, icons and favicon.
- **District search and filters** — pick a district in the hero, click a popular city, or filter the stay catalogue by district.

- **Guest intelligence** — overall guest score, 6-week rating trend, most praised drivers, drivers that need attention, guest sentiment breakdown, and an AI-style summary.
- **AI guest copilot** — ask questions about guest reviews in plain language (for example "What do guests say about Wi-Fi in Mbale?"). Answers quote real reviews.
- **Risk alerts** — flags properties with weak infrastructure scores or negative reviews, with a suggested action for each.
- **AI reply writer** — draft a host reply for any review in a warm, professional, or short tone, then copy it.
- **Sentiment badges** — each review is tagged positive, neutral, or negative by local sentiment analysis.
- **Ugandan infrastructure signals** — reviews and scores cover power backup, water supply, Wi-Fi, security, breakfast, road access, and staff service.
- **Uganda-wide portfolio** — 14 top-rated properties with 42 reviews across 13 districts in Central, Eastern, Northern, and Western Uganda: Kampala (Kololo, Nakasero), Entebbe, Masaka, Jinja, Mbale, Gulu, Lira, Arua, Mbarara, Fort Portal, Kasese, Hoima, and Kabale.
- **Region filter** — filter property performance by Central, Eastern, Northern, or Western region.
- **Property performance** — rating, review volume, publish rate, trend, top-rated badge, and infrastructure readiness for each property.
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
- Local AI layer in `src/services/ai.ts` (sentiment, themes, replies, guest Q&A, risk alerts)
- Lucide icons, date-fns
- Create React App build, deployed on Vercel

## Run locally

```bash
npm install
npm start
```

Open [http://localhost:3000/](http://localhost:3000/) for the landing page, or [http://localhost:3000/dashboard](http://localhost:3000/dashboard) for the guest dashboard.

## Build

```bash
npm run build
```

The production build goes to `build/`. `vercel.json` rewrites all routes to `index.html` so deep links work on Vercel.

Vercel runs `CI=true npm run build`, which turns warnings into errors. The project now builds cleanly with `CI=true`, so no Vercel environment override is needed.

## Tests and CI checks

```bash
npm run lint
npm run type-check
npm run test:ci
```

GitHub Actions runs the same checks on every push to `main` and every pull request: `.github/workflows/ci.yml` installs from the lockfile, lints, type-checks, runs the Jest tests and builds with `CI=true`. Run all checks locally with `npm run ci`.

## Environment variables

```env
REACT_APP_HOSTAWAY_API_KEY=your_api_key_here
```

Without a key, the app uses the built-in Ugandan sample reviews.

## How the AI layer works

- `analyzeSentiment()` scores review text with a positive and negative word list.
- `getThemes()` matches text to guest drivers such as Wi-Fi, power backup, water, security, breakfast, road access, and staff.
- `generateReply(review, tone)` writes a host reply using the review score, guest name, property, and weak or strong categories.
- `askGuestData(question, reviews)` detects intent (district, region, driver, praise or complaint) and answers with counts, average score, and quoted reviews.
- `getRiskAlerts(reviews, properties)` flags category scores under 8.5 and negative reviews, with an action for each.

## Project structure

```
src/
├── components/
│   ├── Home/             # Uganda landing page (hero, stays, why, long stays, corporate, quotes, landlords)
│   ├── Dashboard/        # Header, guest intelligence, AI copilot, property cards, filters, reviews
│   ├── PropertyPage/     # Public review page for one property
│   └── common/           # Logo, RatingDisplay, LoadingSpinner, ErrorMessage
├── contexts/             # ReviewsContext, ThemeContext
├── data/                 # Uganda stay catalogue, districts and long-stay offers
├── services/             # Hostaway, API, Google, AI
├── utils/                # Shared property id helper
└── types/                # Review and filter types
```

## License

MIT
