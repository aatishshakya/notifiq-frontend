'use client';

import { useEffect, useState } from 'react';
import { fetchHealth } from '@/lib/api';
import type { HealthStatus } from '@/types';

export function HealthBadge() {
  const [health, setHealth] = useState<HealthStatus | null>(null);

  useEffect(() => {
    fetchHealth().then(setHealth).catch(() => setHealth({ status: 'unhealthy' }));
  }, []);

  if (!health) return null;

  const isOk = health.status === 'ok';

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
        isOk ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${isOk ? 'bg-green-500' : 'bg-red-500'}`}
      />
      {isOk ? 'API healthy' : 'API unhealthy'}
    </div>
  );
}
