import { delay } from '@/lib/utils';

const API_BASE = '/api';
const MOCK_DELAY = 300;

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const url = `${API_BASE}${endpoint}`;

  // Mock mode: real fetch would go here when backend is connected
  if (import.meta.env.DEV) {
    await delay(MOCK_DELAY);
  }

  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    ...options,
  });

  if (!response.ok) {
    throw new ApiError(response.statusText, response.status);
  }

  return response.json() as Promise<T>;
}
