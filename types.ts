export enum Sentiment {
  POSITIVE = 'POSITIVE',
  NEGATIVE = 'NEGATIVE',
  NEUTRAL = 'NEUTRAL',
}

export enum MentionSource {
  IMDB = 'IMDb',
  ROTTEN_TOMATOES = 'Rotten Tomatoes',
  METACRITIC = 'Metacritic',
  GOOGLE = 'Google',
  YELP = 'Yelp',
  TRUSTPILOT = 'Trustpilot',
  TWITTER = 'Twitter/X',
  FACEBOOK = 'Facebook',
  INSTAGRAM = 'Instagram',
  REDDIT = 'Reddit',
  QUORA = 'Quora',
}

export enum EntityType {
  MOVIE = 'Movie',
  CELEBRITY = 'Celebrity',
}

export interface Project {
  type: EntityType;
  name: string;
  actors: string;
  director: string;
  tags: string;
  competitorNames: string[];
}

export interface Mention {
  id: string;
  source: MentionSource;
  author: string;
  authorHandle: string;
  content: string;
  date: string;
  sentiment: Sentiment;
  score?: number; // For platforms like IMDb, Rotten Tomatoes
  isAnomaly: boolean; // For "review bombing" detection
  url: string;
}

export interface SentimentDataPoint {
  date: string;
  positive: number;
  negative: number;
  neutral: number;
}

export interface CrisisTweet {
  id: string;
  author: string;
  authorHandle: string;
  content: string;
  url: string;
}
