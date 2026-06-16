import { Article, NewsResponse } from '@/types/news';

const BASE_URL = 'https://newsapi.org/v2';

function getApiKey(): string {
  return process.env.NEWS_API_KEY || '';
}

export async function getTopHeadlines(
  country: string = 'us',
  category?: string,
  pageSize: number = 20
): Promise<Article[]> {
  try {
    const apiKey = getApiKey();
    if (!apiKey) {
      console.warn('NEWS_API_KEY is not set');
      return [];
    }

    const params = new URLSearchParams({
      country,
      pageSize: String(pageSize),
      apiKey,
    });

    if (category) {
      params.append('category', category);
    }

    const res = await fetch(`${BASE_URL}/top-headlines?${params.toString()}`, {
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      console.error(`NewsAPI error: ${res.status} ${res.statusText}`);
      return [];
    }

    const data: NewsResponse = await res.json();

    if (data.status !== 'ok') {
      console.error('NewsAPI returned non-ok status:', data.status);
      return [];
    }

    return data.articles.filter((a) => a.title && a.title !== '[Removed]');
  } catch (error) {
    console.error('Failed to fetch top headlines:', error);
    return [];
  }
}

export async function searchArticles(
  query: string,
  pageSize: number = 20
): Promise<Article[]> {
  try {
    const apiKey = getApiKey();
    if (!apiKey) {
      console.warn('NEWS_API_KEY is not set');
      return [];
    }

    if (!query || query.trim() === '') {
      return [];
    }

    const params = new URLSearchParams({
      q: query.trim(),
      pageSize: String(pageSize),
      sortBy: 'publishedAt',
      apiKey,
    });

    const res = await fetch(`${BASE_URL}/everything?${params.toString()}`, {
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      console.error(`NewsAPI error: ${res.status} ${res.statusText}`);
      return [];
    }

    const data: NewsResponse = await res.json();

    if (data.status !== 'ok') {
      console.error('NewsAPI returned non-ok status:', data.status);
      return [];
    }

    return data.articles.filter((a) => a.title && a.title !== '[Removed]');
  } catch (error) {
    console.error('Failed to search articles:', error);
    return [];
  }
}

export async function getCategoryNews(
  category: string,
  pageSize: number = 20
): Promise<Article[]> {
  return getTopHeadlines('us', category, pageSize);
}
