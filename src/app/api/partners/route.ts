import { NextResponse } from 'next/server';
import { partners } from '@/lib/mock-data';

export async function GET() {
  return NextResponse.json(partners);
}
