import { getProjects } from '@/lib/api/projects';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { PageHeader } from '@/components/shared/PageHeader';

export default async function ProjectsListPage() {
  const projects = await getProjects();

  return (
    <div>
      <PageHeader
        title="Our Projects"
        description="A showcase of our research, collaborations, and technological innovations."
      />
      <div className="container py-16 md:py-24">
        {projects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center">
            <p className="text-lg text-muted-foreground">No projects found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
