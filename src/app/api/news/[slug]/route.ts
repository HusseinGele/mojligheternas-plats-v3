import { NextResponse } from 'next/server';
import { news } from '@/lib/mock-data';

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  const article = news.find(item => item.slug === params.slug);
  if (article) {
    return NextResponse.json(article);
  }
  return new NextResponse('Not Found', { status: 404 });
}
