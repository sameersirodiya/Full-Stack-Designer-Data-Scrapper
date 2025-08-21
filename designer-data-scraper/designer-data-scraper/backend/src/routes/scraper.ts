import { Router } from 'express';
import axios from 'axios';
import cheerio from 'cheerio';
import auth, { AuthRequest } from '../middleware/auth';
import Result from '../models/Result';
import { resultsToCSV } from '../utils/csvExport';

const router = Router();

router.post('/website', auth, async (req: AuthRequest, res) => {
  const { url, dataType } = req.body;
  let result: any = {};
  try {
    const { data: html } = await axios.get(url, { timeout: 10000 });
    const $ = cheerio.load(html);

    if (dataType === 'colors') {
      const colors: string[] = [];
      $('[style]').each((i, el) => {
        const style = $(el).attr('style') || '';
        const matches = style.match(/color:\s*([^;]+)/g);
        if (matches) matches.forEach(m => colors.push(m.split(':')[1].trim()));
      });
      $('meta[name="theme-color"]').each((i, el) => {
        const c = $(el).attr('content');
        if (c) colors.push(c);
      });
      result = {
        title: `Color Analysis - ${url}`,
        description: `Colors: ${colors.join(', ') || 'No colors found'}`,
        insights: colors.length ? 'Extracted colors from styles and meta tags.' : 'No colors detected.',
        type: 'Color Palette',
        platform: 'Website',
        url,
        engagement: Math.floor(Math.random() * 30) + 70,
        trending: Math.random() > 0.7
      };
    } else if (dataType === 'fonts') {
      const fonts = new Set<string>();
      $('[style]').each((i, el) => {
        const style = $(el).attr('style') || '';
        const m = style.match(/font-family:\s*([^;]+)/i);
        if (m) fonts.add(m[1].replace(/['"]/g, '').trim());
      });
      $('link[rel="stylesheet"]').each((i, el) => {
        const href = $(el).attr('href');
        if (href && href.includes('fonts')) fonts.add('External Fonts');
      });
      result = {
        title: `Typography Analysis - ${url}`,
        description: `Fonts: ${Array.from(fonts).join(', ') || 'Not found'}`,
        insights: 'Parsed inline styles and stylesheets.',
        type: 'Typography',
        platform: 'Website',
        url,
        engagement: Math.floor(Math.random() * 30) + 65,
        trending: Math.random() > 0.6
      };
    } else if (dataType === 'images') {
      const images: string[] = [];
      $('img').each((_, el) => {
        const src = $(el).attr('src');
        if (src) images.push(src);
      });
      result = {
        title: `Images - ${url}`,
        description: `Found ${images.length} images`,
        insights: images.slice(0, 5).join(', '),
        type: 'Images',
        platform: 'Website',
        url,
        engagement: Math.floor(Math.random() * 30) + 60,
        trending: Math.random() > 0.5
      };
    } else if (dataType === 'layout') {
      const headings: string[] = [];
      $('h1,h2,h3').each((_, el) => headings.push($(el).text().trim()));
      result = {
        title: `Layout - ${url}`,
        description: `Headings found: ${headings.length}`,
        insights: headings.slice(0, 5).join(' | '),
        type: 'Layout',
        platform: 'Website',
        url,
        engagement: Math.floor(Math.random() * 30) + 55,
        trending: Math.random() > 0.4
      };
    } else if (dataType === 'text') {
      const text = $('body').text().replace(/\s+/g, ' ').trim().slice(0, 300);
      result = {
        title: `Text - ${url}`,
        description: text || 'No text content',
        insights: 'First 300 chars of body text',
        type: 'Content',
        platform: 'Website',
        url,
        engagement: Math.floor(Math.random() * 30) + 50,
        trending: Math.random() > 0.3
      };
    } else {
      result = { title: 'Error', description: 'Unknown dataType', type: 'Error', url };
    }
  } catch (err: any) {
    result = { title: 'Error', description: err.message, type: 'Error', url };
  }
  try { await Result.create({ user: (req as any).user._id, data: result }); } catch {}
  res.json(result);
});

router.get('/results', auth, async (req: AuthRequest, res) => {
  const results = await (await import('../models/Result')).default.find({ user: (req as any).user._id }).sort('-createdAt');
  res.json(results.map(r => r.data));
});

router.get('/export/:format', auth, async (req: AuthRequest, res) => {
  const results = await (await import('../models/Result')).default.find({ user: (req as any).user._id }).sort('-createdAt');
  if (!results.length) return res.status(400).send('No results to export.');
  if (req.params.format === 'csv') {
    const csv = resultsToCSV(results.map(r => r.data));
    res.setHeader('Content-disposition', 'attachment; filename=design-results.csv');
    res.set('Content-Type', 'text/csv');
    res.status(200).send(csv);
  } else {
    res.setHeader('Content-disposition', 'attachment; filename=design-results.json');
    res.set('Content-Type', 'application/json');
    res.status(200).send(JSON.stringify(results.map(r => r.data), null, 2));
  }
});

router.delete('/clear', auth, async (req: AuthRequest, res) => {
  await (await import('../models/Result')).default.deleteMany({ user: (req as any).user._id });
  res.json({ success: true });
});

router.get('/stats', auth, async (req: AuthRequest, res) => {
  const results = await (await import('../models/Result')).default.find({ user: (req as any).user._id });
  const total = results.length;
  const avgEngagement = total ? (results.reduce((sum, r) => sum + (r.data.engagement || 0), 0) / total).toFixed(1) : 0;
  const trendScore = Math.min(100, total * 5);
  res.json({ total, avgEngagement: Number(avgEngagement), trendScore });
});

export default router;
