import { useQuery } from '@tanstack/react-query';
import { getMyProfile } from '../users';
import { authKeys } from './useAuth';

export function useMyProfile() {
  return useQuery({
    queryKey: authKeys.me(),
    queryFn: getMyProfile,
  });
}
