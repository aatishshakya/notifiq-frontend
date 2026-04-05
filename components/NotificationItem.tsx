'use client';

import type { Notification } from '@/types';

interface Props {
  notification: Notification;
  onMarkRead: (id: string) => void;
}

const typeColors: Record<string, string> = {
  info: 'bg-blue-100 text-blue-700',
  warning: 'bg-yellow-100 text-yellow-700',
  error: 'bg-red-100 text-red-700',
  success: 'bg-green-100 text-green-700',
};

export function NotificationItem({ notification, onMarkRead }: Props) {
  const colorClass = typeColors[notification.type] ?? 'bg-gray-100 text-gray-700';
  const date = new Date(notification.created_at).toLocaleString();

  return (
    <div
      className={`rounded-lg border p-4 transition-colors ${
        notification.is_read ? 'border-gray-200 bg-white' : 'border-blue-200 bg-blue-50'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold uppercase tracking-wide ${colorClass}`}
            >
              {notification.type}
            </span>
            {!notification.is_read && (
              <span className="h-2 w-2 rounded-full bg-blue-500" />
            )}
          </div>
          <p className="font-medium text-gray-900 truncate">{notification.title}</p>
          {notification.description && (
            <p className="text-sm text-gray-500 mt-0.5">{notification.description}</p>
          )}
          {notification.action_url && (
            <a
              href={notification.action_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-600 hover:underline mt-1 inline-block"
            >
              {notification.action_url}
            </a>
          )}
          <p className="text-xs text-gray-400 mt-2">{date}</p>
        </div>
        {!notification.is_read && (
          <button
            onClick={() => onMarkRead(notification.id)}
            className="shrink-0 text-xs text-blue-600 hover:text-blue-800 font-medium"
          >
            Mark read
          </button>
        )}
      </div>
    </div>
  );
}
