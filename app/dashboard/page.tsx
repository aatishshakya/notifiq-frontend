'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { NotificationFeed } from '@/components/NotificationFeed';
import { SendEventForm } from '@/components/SendEventForm';
import { HealthBadge } from '@/components/HealthBadge';

export default function DashboardPage() {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('notifiq_user_id');
    if (!stored) {
      router.replace('/');
    } else {
      setUserId(stored);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('notifiq_user_id');
    router.push('/');
  };

  if (!userId) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-bold text-gray-900">Notifiq</h1>
            <HealthBadge />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">
              Signed in as <span className="font-medium text-gray-800">{userId}</span>
            </span>
            <button
              onClick={handleLogout}
              className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      {/* Body */}
      <main className="mx-auto max-w-5xl gap-6 p-6 grid grid-cols-1 md:grid-cols-[1fr_360px]">
        {/* Notification feed — left / top */}
        <NotificationFeed userId={userId} />

        {/* Send event form — right / bottom */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm h-fit">
          <SendEventForm userId={userId} />
        </div>
      </main>
    </div>
  );
}
