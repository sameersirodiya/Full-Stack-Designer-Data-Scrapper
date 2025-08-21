import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';

import authRouter from './routes/auth';
import scraperRouter from './routes/scraper';
import socialRouter from './routes/social';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/scrape', scraperRouter);
app.use('/api/social', socialRouter);

// Serve frontend build in production (optional)
const buildPath = path.join(__dirname, '../../frontend/build');
app.use(express.static(buildPath));
app.get('*', (_req, res) => {
  // If index.html exists, serve it; otherwise ignore.
  try {
    res.sendFile(path.join(buildPath, 'index.html'));
  } catch {
    res.status(200).send('API running');
  }
});

export default app;
