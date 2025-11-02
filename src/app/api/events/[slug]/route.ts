import { NextResponse } from 'next/server';
import { events } from '@/lib/mock-data';

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  const event = events.find(item => item.slug === params.slug);
  if (event) {
    return NextResponse.json(event);
  }
  return new NextResponse('Not Found', { status: 404 });
}
