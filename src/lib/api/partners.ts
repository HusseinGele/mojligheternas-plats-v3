import { apiFetch as serverFetch } from './apiClient.server';
import { apiFetch as clientFetch } from './apiClient';
import type { Partner } from '@/lib/definitions';

export async function getPartners(): Promise<Partner[]> {
  try {
    return await serverFetch<Partner[]>('/partners');
  } catch (error) {
    console.error('Failed to fetch partners:', error);
    return [];
  }
}

export async function getPartnersClient(): Promise<Partner[]> {
    try {
      return await clientFetch<Partner[]>('/partners');
    } catch (error) {
      console.error('Failed to fetch partners on client:', error);
      return [];
    }
  }
