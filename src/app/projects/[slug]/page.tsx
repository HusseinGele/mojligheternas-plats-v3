import { getProjects, getProjectBySlug } from '@/lib/api/projects';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
    const project = await getProjectBySlug(params.slug);
    if (!project) {
        return { title: 'Not Found' };
    }
    return {
        title: project.title,
        description: project.excerpt,
    };
}

export default async function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = await getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const statusVariant = project.status === 'Completed' ? 'secondary' : project.status === 'Ongoing' ? 'default' : 'outline';

  return (
    <div className="container max-w-4xl mx-auto py-12 md:py-20">
       <Link href="/projects" className="inline-flex items-center gap-2 text-accent hover:underline mb-8">
        <ArrowLeft size={16} />
        Back to Projects
      </Link>
      <article>
        <header className="mb-8">
          <Badge variant={statusVariant} className="mb-4 text-sm">{project.status}</Badge>
          <h1 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-primary">
            {project.title}
          </h1>
          <div className="flex flex-wrap gap-2">
            {project.tags.map(tag => (
              <Badge key={tag} variant="outline">{tag}</Badge>
            ))}
          </div>
        </header>

        <Image
          src={project.imageUrl}
          alt={project.title}
          width={1200}
          height={675}
          className="w-full rounded-lg shadow-lg mb-8"
          data-ai-hint={project.imageHint}
          priority
        />

        <div
          className="prose dark:prose-invert lg:prose-xl mx-auto"
          dangerouslySetInnerHTML={{ __html: project.content }}
        />
      </article>
    </div>
  );
}
