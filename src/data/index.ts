import type { FriendProfile } from '../types/profile';
import { friend1Profile } from './friend1';
import { friend2Profile } from './friend2';

export const PROFILE_REGISTRY: Record<string, FriendProfile> = {
  friend1: friend1Profile,
  friend2: friend2Profile,
  '2026/yaqi': friend2Profile,
  yaqi: friend2Profile,
  '2026/jiaxin': friend1Profile,
};

export function resolveProfileFromHash(hash: string): FriendProfile {
  const normalized = hash
    .replace(/^#\/?/, '')
    .replace(/\/+$/, '')
    .trim()
    .toLowerCase();
  return PROFILE_REGISTRY[normalized] ?? friend1Profile;
}
