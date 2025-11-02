'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight, Lightbulb } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import type { Article, Event, Media } from '@/lib/definitions';
import { useTranslation } from '@/hooks/useTranslation';
import { useEffect, useState } from 'react';
import { getNewsClient } from '@/lib/api/news';
import { getEventsClient } from '@/lib/api/events';
import { getMediaClient } from '@/lib/api/media';

export default function Home() {
  const { t } = useTranslation();
  const [latestNews, setLatestNews] = useState<Article[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [mediaItems, setMediaItems] = useState<Media[]>([]);

  useEffect(() => {
    async function fetchData() {
      const news = await getNewsClient();
      setLatestNews(news.slice(0, 3));
      
      const events = await getEventsClient();
      setUpcomingEvents(events.slice(0, 2));

      const media = await getMediaClient();
      setMediaItems(media.slice(0, 10));
    }
    fetchData();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-primary text-primary-foreground py-20 md:py-32">
          <div 
            className="absolute inset-0 bg-primary opacity-90"
            style={{
              backgroundImage: 'radial-gradient(circle at top left, hsl(var(--accent) / 0.1), transparent 40%), radial-gradient(circle at bottom right, hsl(var(--accent) / 0.1), transparent 40%)'
            }}
          ></div>
          <div className="container mx-auto px-4 relative z-10 text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-4 font-headline">
              {t('common.appName')}
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-primary-foreground/80 mb-8">
              {t('home.hero.subtitle')}
            </p>
            <div className="flex justify-center gap-4">
              <Button asChild size="lg" className="bg-background text-primary hover:bg-background/90">
                <Link href="/projects">
                  {t('home.hero.exploreProjects')} <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                <Link href="/contact">{t('home.hero.contactUs')}</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Featured News Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">{t('home.latestNews.title')}</h2>
              <p className="text-muted-foreground mt-2">{t('home.latestNews.subtitle')}</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {latestNews.map((article: Article) => (
                <Card key={article.id} className="flex flex-col overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                  <Link href={`/news/${article.slug}`} className="block">
                    <Image
                      src={article.imageUrl}
                      alt={article.title}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover"
                      data-ai-hint={article.imageHint}
                    />
                  </Link>
                  <CardHeader>
                    <CardTitle className="font-headline text-xl">
                      <Link href={`/news/${article.slug}`} className="hover:text-accent transition-colors">
                        {article.title}
                      </Link>
                    </CardTitle>
                    <CardDescription>{formatDate(article.publishedAt)}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{article.excerpt}</p>
                  </CardContent>
                  <div className="p-6 pt-0">
                     <Button asChild variant="link" className="p-0 h-auto text-accent">
                        <Link href={`/news/${article.slug}`}>
                            {t('common.readMore')} <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
            <div className="text-center mt-12">
                <Button asChild variant="outline">
                    <Link href="/news">{t('home.latestNews.viewAll')}</Link>
                </Button>
            </div>
          </div>
        </section>
        
        {/* Media Preview Section */}
        <section className="container mx-auto px-4 py-16 md:py-24">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">{t('home.media.title')}</h2>
            <Button asChild variant="link" className="text-accent p-0 h-auto">
              <Link href="/media">
                {t('home.media.viewAll')} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 -mx-4 px-4 scrollbar-hide">
            {mediaItems.map((item) => (
              <div
                key={item.id}
                className="min-w-[280px] md:min-w-[320px] snap-start rounded-lg overflow-hidden shadow-md bg-card group"
              >
                <Link href="/media">
                  <div className="relative w-full h-48">
                    <Image
                      src={item.url}
                      alt={item.altText}
                      fill
                      className="object-cover transform transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={item.imageHint}
                    />
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </section>


        {/* Upcoming Events Section */}
        <section className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">{t('home.events.title')}</h2>
              <p className="text-muted-foreground mt-2">{t('home.events.subtitle')}</p>
            </div>
            <div className="max-w-4xl mx-auto grid gap-8">
              {upcomingEvents.map((event) => (
                 <Card key={event.id} className="shadow-md hover:shadow-xl transition-shadow duration-300">
                    <Link href={`/events/${event.slug}`}>
                        <div className="grid md:grid-cols-[1fr_3fr] items-center">
                            <div className="bg-primary text-primary-foreground p-6 text-center rounded-t-lg md:rounded-l-lg md:rounded-t-none">
                                <p className="text-4xl font-bold font-headline">{new Date(event.date).getDate()}</p>
                                <p className="text-lg">{new Date(event.date).toLocaleString('default', { month: 'short' }).toUpperCase()}</p>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold font-headline text-primary hover:text-accent transition-colors">{event.title}</h3>
                                <p className="text-muted-foreground mt-1">{event.location}</p>
                                <p className="text-sm mt-2">{event.excerpt}</p>
                            </div>
                        </div>
                    </Link>
                 </Card>
              ))}
            </div>
             <div className="text-center mt-12">
                <Button asChild variant="outline">
                    <Link href="/events">{t('home.events.viewAll')}</Link>
                </Button>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 text-center">
            <Lightbulb className="mx-auto h-12 w-12 text-accent mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">{t('home.cta.title')}</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
              {t('home.cta.subtitle')}
            </p>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/engage">{t('home.cta.button')}</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
