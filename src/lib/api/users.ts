import { api } from './client';
import type { UserProfile } from './types';

export async function getMyProfile(): Promise<UserProfile> {
  return api.get<UserProfile>('/users/me');
}
