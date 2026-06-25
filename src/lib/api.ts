export interface AuthUser {
  id: number;
  username: string;
  email: string;
  roles: string[];
  bio: string | null;
  city: string | null;
}

export interface AuthResponse {
  message: string;
  user: AuthUser | null;
}

export interface ApiError {
  message: string;
}

async function parseJson<T>(response: Response): Promise<T> {
  return response.json() as Promise<T>;
}

export async function loginApi(login: string, password: string): Promise<AuthResponse> {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ login, password }),
  });

  const data = await parseJson<AuthResponse | ApiError>(response);
  if (!response.ok) {
    throw new Error('message' in data ? data.message : 'Autentificare eșuată');
  }
  return data as AuthResponse;
}

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export async function registerApi(payload: RegisterPayload): Promise<AuthResponse> {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });

  const data = await parseJson<AuthResponse | ApiError>(response);
  if (!response.ok) {
    throw new Error('message' in data ? data.message : 'Înregistrare eșuată');
  }
  return data as AuthResponse;
}

export async function fetchCurrentUser(): Promise<AuthResponse> {
  const response = await fetch('/api/auth/me', { credentials: 'include' });
  const data = await parseJson<AuthResponse | ApiError>(response);
  if (!response.ok) {
    throw new Error('message' in data ? data.message : 'Sesiune invalidă');
  }
  return data as AuthResponse;
}

export async function logoutApi(): Promise<void> {
  await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'include',
  });
}
