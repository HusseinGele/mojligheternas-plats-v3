import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function FutureNarrativePage() {
  return (
    <div>
      <PageHeader
        title="Project: Future Narrative"
        description="An Erasmus+ project to build an open-source platform for data-driven storytelling."
      />
      <div className="container py-16 md:py-24">
        <div className="prose lg:prose-xl mx-auto">
          <h2>Empowering Communication Through Data</h2>
          <p>
            Future Narrative is a large-scale, EU-funded Erasmus+ project that we are proud to coordinate. The project's central goal is to democratize data communication by creating an intuitive, powerful, and open-source platform for data-driven storytelling.
          </p>
          <p>
            In an era of information overload and misinformation, the ability to communicate complex data clearly and compellingly is more critical than ever. Future Narrative aims to equip journalists, researchers, students, and non-profits with the tools to turn their data into engaging, interactive narratives without needing extensive technical skills.
          </p>
          <h3>Platform Features:</h3>
          <ul>
            <li><strong>Intuitive Interface:</strong> A user-friendly, web-based editor with drag-and-drop functionality.</li>
            <li><strong>Integrated Data Visualization:</strong> A library of chart types and mapping tools that automatically suggest the best visualizations for your data.</li>
            <li><strong>Interactive Storytelling:</strong> Features for creating scrollytelling experiences, interactive filters, and annotated charts.</li>
            <li><strong>Collaborative Workspace:</strong> Teams can work together on projects in real-time.</li>
            <li><strong>Open-Source and Extensible:</strong> The entire platform is built on open standards and will be freely available for anyone to use, modify, and host.</li>
          </ul>
          <p>
            This project is a collaboration between six partner institutions across four European countries. We are currently in the public beta phase and actively seeking feedback from potential users.
          </p>
          <div className="not-prose text-center mt-12">
            <Button asChild size="lg">
              <Link href="/projects/future-narrative-data-storytelling-platform">Explore the Project Details</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
