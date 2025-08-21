import { Router } from 'express';
import axios from 'axios';
import auth, { AuthRequest } from '../middleware/auth';
import Result from '../models/Result';

const router = Router();

router.post('/instagram', auth, async (req: AuthRequest, res) => {
  const { username } = req.body;
  try {
    const token = process.env.INSTAGRAM_TOKEN!;
    const { data } = await axios.get(
      `https://graph.instagram.com/me/media?fields=id,caption,media_url,like_count,comments_count,timestamp&access_token=${token}`
    );

    const insights = {
      platform: 'Instagram',
      username,
      totalPosts: data.data.length,
      avgLikes: data.data.reduce((s: number, p: any) => s + (p.like_count || 0), 0) / Math.max(1, data.data.length),
      avgComments: data.data.reduce((s: number, p: any) => s + (p.comments_count || 0), 0) / Math.max(1, data.data.length),
    };

    await Result.create({ user: (req as any).user._id, data: insights });
    res.json(insights);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/twitter', auth, async (req: AuthRequest, res) => {
  const { username } = req.body;
  try {
    const token = process.env.TWITTER_BEARER!;
    const { data } = await axios.get(`https://api.twitter.com/2/users/by/username/${username}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const userId = data.data.id;

    const tweets = await axios.get(
      `https://api.twitter.com/2/users/${userId}/tweets?tweet.fields=public_metrics&max_results=10`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const metrics = (tweets.data.data || []).map((t: any) => t.public_metrics);
    const count = Math.max(1, metrics.length);
    const insights = {
      platform: 'Twitter',
      username,
      totalTweets: metrics.length,
      avgLikes: metrics.reduce((s: number, m: any) => s + (m.like_count || 0), 0) / count,
      avgRetweets: metrics.reduce((s: number, m: any) => s + (m.retweet_count || 0), 0) / count,
    };

    await Result.create({ user: (req as any).user._id, data: insights });
    res.json(insights);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/linkedin', auth, async (req: AuthRequest, res) => {
  const { profileId } = req.body;
  try {
    const token = process.env.LINKEDIN_TOKEN!;
    const { data } = await axios.get(
      `https://api.linkedin.com/v2/ugcPosts?q=authors&authors=List(${profileId})`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const posts = data.elements || [];
    const insights = {
      platform: 'LinkedIn',
      profileId,
      totalPosts: posts.length,
      samplePost: posts[0]?.specificContent?.['com.linkedin.ugc.ShareContent']?.shareCommentary?.text || 'N/A'
    };

    await Result.create({ user: (req as any).user._id, data: insights });
    res.json(insights);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
