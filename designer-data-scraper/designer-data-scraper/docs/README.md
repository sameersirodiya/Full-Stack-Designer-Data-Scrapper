# Designer Data Scraper (TypeScript Edition)

A full-stack, TypeScript-powered dashboard for live **website design analysis** and **social media insights**.

## Features

- Website scraping (colors, fonts, images, layout, content)
- User authentication (JWT, MongoDB)
- Social APIs: Instagram Graph, Twitter/X v2, LinkedIn UGC
- Export results to JSON or CSV
- Live stats + charts (Chart.js)
- Theme switcher (dark/light mode)
- Persistent user history

## Monorepo Structure

```
designer-data-scraper/
├── backend/           # Express + Mongoose + Cheerio + JWT
├── frontend/          # React + TS + Chart.js
└── docs/
```

## Setup

### Backend
1. `cd backend && npm install`
2. Copy `.env.example` to `.env` and fill values:
   ```env
   MONGO_URI=mongodb://localhost:27017/designer-scraper
   JWT_SECRET=change_me_super_secret
   INSTAGRAM_TOKEN=your_instagram_graph_api_token
   TWITTER_BEARER=your_twitter_bearer_token
   LINKEDIN_TOKEN=your_linkedin_api_token
   ```
3. Run dev: `npm run dev`  
   Build & start: `npm run build && npm start`

### Frontend
This scaffold includes source files; plug into your preferred tool (e.g., Vite, CRA). Example with Vite:

```bash
npm create vite@latest frontend -- --template react-ts
# then copy src/ and public/ from this repo into the new Vite app
npm install
npm run dev
```

## API

- `POST /api/scrape/website` `{ url, dataType }`
- `GET /api/scrape/results`
- `GET /api/scrape/export/:format` (`csv` | `json`)
- `DELETE /api/scrape/clear`
- `GET /api/scrape/stats`

- `POST /api/social/instagram` `{ username }`
- `POST /api/social/twitter` `{ username }`
- `POST /api/social/linkedin` `{ profileId }`

> Note: Social endpoints require valid tokens and appropriate API access for your app.

## License

MIT
