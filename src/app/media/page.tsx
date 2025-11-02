import Image from 'next/image';
import { getMedia } from '@/lib/api/media';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/card';

export default async function MediaPage() {
  const mediaItems = await getMedia();

  return (
    <div>
      <PageHeader
        title="Media Gallery"
        description="A collection of images from our projects, events, and daily life at DataFlow Architect."
      />
      <div className="container py-16 md:py-24">
        {mediaItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {mediaItems.map((item) => (
              <Card key={item.id} className="overflow-hidden group">
                <CardContent className="p-0">
                  <div className="aspect-w-4 aspect-h-3">
                    <Image
                      src={item.url}
                      alt={item.altText}
                      width={400}
                      height={300}
                      className="object-cover w-full h-full transform transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={item.imageHint}
                      loading="lazy"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center">
            <p className="text-lg text-muted-foreground">No media items found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
