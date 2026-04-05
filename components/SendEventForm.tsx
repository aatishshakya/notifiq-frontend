'use client';

import { useState, FormEvent } from 'react';
import { sendEvent } from '@/lib/api';

interface Props {
  userId: string;
}

const EVENT_TYPES = ['info', 'success', 'warning', 'error'];

export function SendEventForm({ userId }: Props) {
  const [form, setForm] = useState({
    type: 'info',
    title: '',
    targetUserId: '',
    description: '',
    actionUrl: '',
  });
  const [status, setStatus] = useState<{
    kind: 'idle' | 'loading' | 'success' | 'error';
    message?: string;
  }>({ kind: 'idle' });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus({ kind: 'loading' });

    try {
      const res = await sendEvent(userId, {
        type: form.type,
        title: form.title,
        targetUserId: form.targetUserId,
        description: form.description || undefined,
        actionUrl: form.actionUrl || undefined,
      });

      if (res.success) {
        setStatus({ kind: 'success', message: `Event sent · ${res.eventId}` });
        setForm((f) => ({ ...f, title: '', description: '', actionUrl: '' }));
      } else {
        setStatus({ kind: 'error', message: res.error ?? 'Unknown error' });
      }
    } catch (err) {
      setStatus({ kind: 'error', message: (err as Error).message });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-gray-900">Send Event</h2>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Type</label>
        <select
          value={form.type}
          onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {EVENT_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">
          Target User ID <span className="text-red-500">*</span>
        </label>
        <input
          required
          value={form.targetUserId}
          onChange={(e) => setForm((f) => ({ ...f, targetUserId: e.target.value }))}
          placeholder="alice"
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          required
          value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          placeholder="Your order has shipped"
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Description</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          placeholder="Optional details…"
          rows={2}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Action URL</label>
        <input
          value={form.actionUrl}
          onChange={(e) => setForm((f) => ({ ...f, actionUrl: e.target.value }))}
          placeholder="https://…"
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        disabled={status.kind === 'loading'}
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {status.kind === 'loading' ? 'Sending…' : 'Send Event'}
      </button>

      {status.kind === 'success' && (
        <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">
          {status.message}
        </p>
      )}
      {status.kind === 'error' && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {status.message}
        </p>
      )}
    </form>
  );
}
