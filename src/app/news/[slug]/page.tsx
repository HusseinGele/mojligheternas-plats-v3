import { getNews, getNewsBySlug } from '@/lib/api/news';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export async function generateStaticParams() {
  const articles = await getNews();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
    const article = await getNewsBySlug(params.slug);
    if (!article) {
        return { title: 'Not Found' };
    }
    return {
        title: article.title,
        description: article.excerpt,
    };
}

export default async function NewsDetailPage({ params }: { params: { slug: string } }) {
  const article = await getNewsBySlug(params.slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="container max-w-4xl mx-auto py-12 md:py-20">
      <Link href="/news" className="inline-flex items-center gap-2 text-accent hover:underline mb-8">
        <ArrowLeft size={16} />
        Back to News
      </Link>
      <article>
        <header className="mb-8">
          <h1 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-primary">
            {article.title}
          </h1>
          <div className="flex items-center space-x-4 text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={article.author.avatarUrl} alt={article.author.name} />
                <AvatarFallback>{article.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span>{article.author.name}</span>
            </div>
            <span>•</span>
            <time dateTime={article.publishedAt}>
              {formatDate(article.publishedAt)}
            </time>
          </div>
        </header>

        <Image
          src={article.imageUrl}
          alt={article.title}
          width={1200}
          height={675}
          className="w-full rounded-lg shadow-lg mb-8"
          data-ai-hint={article.imageHint}
          priority
        />

        <div
          className="prose dark:prose-invert lg:prose-xl mx-auto"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </article>
    </div>
  );
}
