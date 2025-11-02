import { apiFetch as serverFetch } from './apiClient.server';
import { apiFetch as clientFetch } from './apiClient';
import type { Project } from '@/lib/definitions';

export async function getProjects(): Promise<Project[]> {
  try {
    return await serverFetch<Project[]>('/projects');
  } catch (error) {
    console.error('Failed to fetch projects:', error);
    return [];
  }
}

export async function getProjectsClient(): Promise<Project[]> {
    try {
      return await clientFetch<Project[]>('/projects');
    } catch (error) {
      console.error('Failed to fetch projects on client:', error);
      return [];
    }
  }

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    return await serverFetch<Project>(`/projects/${slug}`);
  } catch (error) {
    console.error(`Failed to fetch project by slug ${slug}:`, error);
    return null;
  }
}
