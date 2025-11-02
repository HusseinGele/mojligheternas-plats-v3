import { apiFetch as serverFetch } from './apiClient.server';
import { apiFetch as clientFetch } from './apiClient';
import type { Event } from '@/lib/definitions';

export async function getEvents(): Promise<Event[]> {
  try {
    return await serverFetch<Event[]>('/events');
  } catch (error) {
    console.error('Failed to fetch events:', error);
    return [];
  }
}

export async function getEventsClient(): Promise<Event[]> {
  try {
    return await clientFetch<Event[]>('/events');
  } catch (error) {
    console.error('Failed to fetch events on client:', error);
    return [];
  }
}

export async function getEventBySlug(slug: string): Promise<Event | null> {
  try {
    return await serverFetch<Event>(`/events/${slug}`);
  } catch (error) {
    console.error(`Failed to fetch event by slug ${slug}:`, error);
    return null;
  }
}
