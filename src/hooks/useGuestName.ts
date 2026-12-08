import { useMemo } from 'react';
import { invitation } from '../data/invitation';

const MAX_GUEST_LENGTH = 40;

function parseGuestName(search: string): {
  guestName: string;
  isPersonalized: boolean;
} {
  const params = new URLSearchParams(search);
  const raw = params.get('to');
  if (!raw) {
    return { guestName: invitation.defaultGuest, isPersonalized: false };
  }

  const cleaned = raw.replace(/\s+/g, ' ').trim();
  if (!cleaned) {
    return { guestName: invitation.defaultGuest, isPersonalized: false };
  }

  const truncated =
    cleaned.length > MAX_GUEST_LENGTH
      ? `${cleaned.slice(0, MAX_GUEST_LENGTH).trimEnd()}…`
      : cleaned;

  return { guestName: truncated, isPersonalized: true };
}

export function useGuestName(): { guestName: string; isPersonalized: boolean } {
  const search = typeof window === 'undefined' ? '' : window.location.search;
  return useMemo(() => parseGuestName(search), [search]);
}
