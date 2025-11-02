import { NextResponse } from 'next/server';
import { events } from '@/lib/mock-data';

export async function GET() {
  return NextResponse.json(events);
}
