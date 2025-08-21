export interface ScrapeResult {
  title?: string;
  description?: string;
  insights?: string;
  type?: string;
  platform: string;
  url?: string;
  engagement?: number;
  trending?: boolean;
  createdAt?: string;
  username?: string;
  totalTweets?: number;
  avgLikes?: number;
  avgRetweets?: number;
  totalPosts?: number;
  avgComments?: number;
  profileId?: string;
  samplePost?: string;
}

export interface Stats {
  total: number;
  avgEngagement: number;
  trendScore: number;
}
