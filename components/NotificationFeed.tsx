'use client';

import { useState, useEffect, useCallback } from 'react';
import { fetchNotifications, markRead, markAllRead } from '@/lib/api';
import { useSSE } from '@/hooks/useSSE';
import { NotificationItem } from './NotificationItem';
import type { Notification } from '@/types';

interface Props {
  userId: string;
}

export function NotificationFeed({ userId }: Props) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const load = useCallback(
    async (pageNum: number, replace = false) => {
      setLoading(true);
      try {
        const res = await fetchNotifications(userId, pageNum);
        setNotifications((prev) =>
          replace ? res.data : [...prev, ...res.data]
        );
        setHasMore(res.data.length === 20);
      } finally {
        setLoading(false);
      }
    },
    [userId]
  );

  useEffect(() => {
    setNotifications([]);
    setPage(0);
    setHasMore(true);
    load(0, true);
  }, [userId, load]);

  // Prepend real-time notifications from SSE
  useSSE({
    userId,
    onNotification: (n) => {
      setNotifications((prev) => {
        if (prev.some((p) => p.id === n.id)) return prev;
        return [n, ...prev];
      });
    },
  });

  const handleMarkRead = async (id: string) => {
    await markRead(userId, id);
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
    );
  };

  const handleMarkAllRead = async () => {
    await markAllRead(userId);
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
  };

  const loadMore = () => {
    const next = page + 1;
    setPage(next);
    load(next);
  };

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Notifications
          {unreadCount > 0 && (
            <span className="ml-2 rounded-full bg-blue-600 px-2 py-0.5 text-xs text-white">
              {unreadCount}
            </span>
          )}
        </h2>
        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllRead}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            Mark all read
          </button>
        )}
      </div>

      {notifications.length === 0 && !loading && (
        <p className="py-12 text-center text-gray-400">No notifications yet.</p>
      )}

      <div className="flex flex-col gap-2">
        {notifications.map((n) => (
          <NotificationItem key={n.id} notification={n} onMarkRead={handleMarkRead} />
        ))}
      </div>

      {hasMore && !loading && (
        <button
          onClick={loadMore}
          className="mt-2 rounded-lg border border-gray-300 py-2 text-sm text-gray-600 hover:bg-gray-50"
        >
          Load more
        </button>
      )}

      {loading && (
        <p className="py-4 text-center text-sm text-gray-400">Loading…</p>
      )}
    </div>
  );
}
