import { NextRequest } from 'next/server';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000';

export async function GET(req: NextRequest) {
  const userId = req.nextUrl.searchParams.get('userId');

  if (!userId) {
    return new Response('Missing userId', { status: 400 });
  }

  const upstream = await fetch(`${BASE_URL}/notifications/stream`, {
    headers: {
      Authorization: `Bearer ${userId}`,
      Accept: 'text/event-stream',
    },
    // @ts-expect-error — Node fetch supports duplex
    duplex: 'half',
  });

  if (!upstream.ok || !upstream.body) {
    return new Response('Upstream SSE connection failed', { status: 502 });
  }

  return new Response(upstream.body, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  });
}
