import { apiFetch as serverFetch } from './apiClient.server';
import { apiFetch as clientFetch } from './apiClient';
import type { Article } from '@/lib/definitions';

export async function getNews(): Promise<Article[]> {
  try {
    return await serverFetch<Article[]>('/news');
  } catch (error) {
    console.error('Failed to fetch news:', error);
    return [];
  }
}

export async function getNewsClient(): Promise<Article[]> {
  try {
    return await clientFetch<Article[]>('/news');
  } catch (error) {
    console.error('Failed to fetch news on client:', error);
    return [];
  }
}

export async function getNewsBySlug(slug: string): Promise<Article | null> {
  try {
    return await serverFetch<Article>(`/news/${slug}`);
  } catch (error) {
    console.error(`Failed to fetch news by slug ${slug}:`, error);
    return null;
  }
}
