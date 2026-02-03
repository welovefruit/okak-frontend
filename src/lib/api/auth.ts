import { api, setAccessToken, clearAccessToken } from './client';
import type { LoginRequest, LoginResponse, UserProfile } from './types';

export async function login(request: LoginRequest): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>(
    `/auth/login/Oauth/${request.provider}`,
    request
  );
  setAccessToken(response.accessToken);
  return response;
}

export function logout(): void {
  clearAccessToken();
}

export async function getMe(): Promise<UserProfile> {
  return api.get<UserProfile>('/users/me');
}
