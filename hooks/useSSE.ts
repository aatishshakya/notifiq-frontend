'use client';

import { useEffect, useRef, useCallback } from 'react';
import type { Notification } from '@/types';

type SSEOptions = {
  userId: string;
  onNotification: (n: Notification) => void;
};

export function useSSE({ userId, onNotification }: SSEOptions) {
  const esRef = useRef<EventSource | null>(null);
  const onNotificationRef = useRef(onNotification);
  onNotificationRef.current = onNotification;

  const connect = useCallback(() => {
    if (esRef.current) {
      esRef.current.close();
    }

    const url = `/api/sse?userId=${encodeURIComponent(userId)}`;
    const es = new EventSource(url);
    esRef.current = es;

    es.onmessage = (event) => {
      try {
        const notification: Notification = JSON.parse(event.data);
        onNotificationRef.current(notification);
      } catch {
        // ignore malformed messages
      }
    };

    es.onerror = () => {
      es.close();
      // Reconnect after 3 s on error
      setTimeout(connect, 3000);
    };
  }, [userId]);

  useEffect(() => {
    if (!userId) return;
    connect();
    return () => {
      esRef.current?.close();
    };
  }, [userId, connect]);
}
