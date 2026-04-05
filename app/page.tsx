'use client';

import { useState, FormEvent, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { HealthBadge } from '@/components/HealthBadge';

export default function LoginPage() {
  const router = useRouter();
  const [userId, setUserId] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('notifiq_user_id');
    if (stored) router.replace('/dashboard');
  }, [router]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = userId.trim();
    if (!trimmed) return;
    localStorage.setItem('notifiq_user_id', trimmed);
    router.push('/dashboard');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex flex-col items-center gap-2">
          <h1 className="text-2xl font-bold text-gray-900">Notifiq</h1>
          <p className="text-sm text-gray-500">Enter a user ID to get started</p>
          <HealthBadge />
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="userId" className="text-sm font-medium text-gray-700">
              User ID
            </label>
            <input
              id="userId"
              required
              autoFocus
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="e.g. alice"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-400">
              Passed as{' '}
              <code className="rounded bg-gray-100 px-1">Bearer &lt;userId&gt;</code>{' '}
              to the API.
            </p>
          </div>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Enter Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}
