
# Designer Data Scraper + Social Media Integration

## 🚀 Overview
Designer Data Scraper is a **full-stack analytics toolkit** for **websites and social media insights**.  
It helps researchers, designers, and brands quickly analyze both **website structure** and **social engagement data**.

---

## 🔹 Features
- **Website Scraping** (Cheerio + Express)
  - Extracts page title, description, links, and images from any site.
- **Social Media Insights**
  - Instagram API → Average Likes, Comments, Total Posts
  - Twitter API → Average Likes, Retweets, Total Tweets
  - LinkedIn API → Total Posts + Example Content
- **Authentication** → JWT-secured login system
- **Database** → MongoDB for storing results per user
- **Frontend Dashboard** → React + TS + Chart.js
  - Dark/Light theme
  - Visualize results with interactive charts

---

## 🔹 Project Structure
```
designer-data-scraper/
│── backend/         # Express + TypeScript + MongoDB API
│   ├── routes/      # Scraper + Social routes
│   ├── middleware/  # JWT auth
│   └── models/      # MongoDB models
│
│── frontend/        # React + TypeScript + Chart.js
│   ├── src/         # Components & Pages
│   └── public/      # Static assets
│
│── docs/            # Documentation
│   └── README.md
│
│── .env.example     # API keys placeholder
│── package.json     # Scripts & dependencies
│── tsconfig.json    # TypeScript config
```
---

## 🔹 Setup Instructions

### 1. Clone Repo
```bash
git clone https://github.com/your-username/designer-data-scraper.git
cd designer-data-scraper
```

### 2. Install Dependencies
Backend:
```bash
cd backend
npm install
```
Frontend:
```bash
cd frontend
npm install
```

### 3. Configure `.env`
Create a `.env` file in **backend/**:
```
MONGO_URI=mongodb://localhost:27017/designer-scraper
JWT_SECRET=your_jwt_secret
INSTAGRAM_TOKEN=your_instagram_graph_api_token
TWITTER_BEARER=your_twitter_bearer_token
LINKEDIN_TOKEN=your_linkedin_api_token
```

### 4. Run Backend
```bash
npm run dev
```

### 5. Run Frontend
```bash
npm run dev
```

---

## 🔹 Example Output

Website Scraper:
```json
{
  "title": "Dribbble - Discover the World’s Top Designers",
  "description": "The leading design inspiration platform",
  "links": 200,
  "images": 50
}
```

Instagram Insights:
```json
{
  "platform": "Instagram",
  "username": "designguru",
  "totalPosts": 25,
  "avgLikes": 420,
  "avgComments": 15
}
```

---

## 🔹 License
MIT License © 2025
