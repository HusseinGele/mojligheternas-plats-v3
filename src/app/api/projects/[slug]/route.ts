import { NextResponse } from 'next/server';
import { projects } from '@/lib/mock-data';

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  const project = projects.find(item => item.slug === params.slug);
  if (project) {
    return NextResponse.json(project);
  }
  return new NextResponse('Not Found', { status: 404 });
}
