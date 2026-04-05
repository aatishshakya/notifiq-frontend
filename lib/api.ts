import type {
  SendEventPayload,
  HealthStatus,
  NotificationsResponse,
} from '@/types';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000';

function authHeaders(userId: string) {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${userId}`,
  };
}

export async function fetchHealth(): Promise<HealthStatus> {
  const res = await fetch(`${BASE_URL}/health`);
  return res.json();
}

export async function fetchNotifications(
  userId: string,
  page = 0
): Promise<NotificationsResponse> {
  const res = await fetch(`${BASE_URL}/notifications?page=${page}`, {
    headers: authHeaders(userId),
  });
  if (!res.ok) throw new Error('Failed to fetch notifications');
  return res.json();
}

export async function sendEvent(
  userId: string,
  payload: SendEventPayload
): Promise<{ success: boolean; eventId?: string; error?: string }> {
  const res = await fetch(`${BASE_URL}/events`, {
    method: 'POST',
    headers: authHeaders(userId),
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function markRead(
  userId: string,
  notificationId: string
): Promise<void> {
  await fetch(`${BASE_URL}/notifications/${notificationId}/read`, {
    method: 'PATCH',
    headers: authHeaders(userId),
  });
}

export async function markAllRead(userId: string): Promise<void> {
  await fetch(`${BASE_URL}/notifications/read-all`, {
    method: 'PATCH',
    headers: authHeaders(userId),
  });
}

export function getSSEUrl(userId: string): string {
  return `${BASE_URL}/notifications/stream?token=${encodeURIComponent(userId)}`;
}

export { BASE_URL };
