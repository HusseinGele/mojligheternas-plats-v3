import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import type { Project } from '@/lib/definitions';
import { Badge } from '@/components/ui/badge';

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const statusVariant = project.status === 'Completed' ? 'secondary' : project.status === 'Ongoing' ? 'default' : 'outline';
  
  return (
    <Card className="flex flex-col h-full overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      <Link href={`/projects/${project.slug}`} className="block">
        <Image
          src={project.imageUrl}
          alt={project.title}
          width={600}
          height={400}
          className="w-full h-56 object-cover"
          data-ai-hint={project.imageHint}
        />
      </Link>
      <CardHeader>
         <Badge variant={statusVariant} className="w-fit">{project.status}</Badge>
        <CardTitle className="font-headline text-2xl leading-tight pt-2">
          <Link href={`/projects/${project.slug}`} className="hover:text-accent transition-colors">
            {project.title}
          </Link>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground line-clamp-3">{project.excerpt}</p>
      </CardContent>
      <CardFooter className="flex-wrap gap-2">
         {project.tags.map(tag => (
          <Badge key={tag} variant="outline">{tag}</Badge>
         ))}
         <div className="w-full mt-4">
             <Button asChild variant="link" className="p-0 h-auto text-accent font-semibold">
                <Link href={`/projects/${project.slug}`}>
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
         </div>
      </CardFooter>
    </Card>
  );
}
