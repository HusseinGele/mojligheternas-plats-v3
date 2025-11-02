import { apiFetch as serverFetch } from './apiClient.server';
import { apiFetch as clientFetch } from './apiClient';
import type { Media } from '@/lib/definitions';
import { media as mockMedia } from '@/lib/mock-data';

/**
 * Note: The media API is not yet implemented.
 * These functions return mock data for now.
 */

/**
 * Fetches all media assets.
 * @returns A promise that resolves to an array of media assets.
 */
export async function getMedia(): Promise<Media[]> {
  // try {
  //   return await serverFetch<Media[]>('/media');
  // } catch (error) {
  //   console.error('Failed to fetch media:', error);
  //   return [];
  // }
  return Promise.resolve(mockMedia);
}

/**
 * Fetches all media assets from the client.
 * @returns A promise that resolves to an array of media assets.
 */
export async function getMediaClient(): Promise<Media[]> {
  // try {
  //   return await clientFetch<Media[]>('/media');
  // } catch (error) {
  //   console.error('Failed to fetch media:', error);
  //   return [];
  // }
  return Promise.resolve(mockMedia);
}


/**
 * Fetches a single media file by its ID.
 * @param id The ID of the media file.
 * @returns A promise that resolves to the media asset or null if not found.
 */
export async function getMediaById(id: string): Promise<Media | null> {
  // try {
  //   return await serverFetch<Media>(`/media/${id}`);
  // } catch (error) {
  //   console.error(`Failed to fetch media by id ${id}:`, error);
  //   return null;
  // }
  const singleMedia = mockMedia.find(m => m.id === id) || null;
  return Promise.resolve(singleMedia);
}
