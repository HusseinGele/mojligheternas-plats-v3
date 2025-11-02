import { PageHeader } from '@/components/shared/PageHeader';

export default function DreamAcademyPage() {
  return (
    <div>
      <PageHeader
        title="Dream Academy"
        description="Empowering aspiring tech professionals from underrepresented communities."
      />
      <div className="container py-16 md:py-24">
        <div className="prose lg:prose-xl mx-auto">
          <h2>Bridging the Opportunity Gap</h2>
          <p>
            The Dream Academy is our flagship initiative dedicated to creating pathways into the tech industry for talented individuals from underrepresented backgrounds. We believe that a diverse and inclusive workforce is essential for innovation and are committed to doing our part to build one.
          </p>
          <p>
            This is more than just a training program; it's a holistic support system designed to provide the skills, mentorship, and network needed to launch and sustain a successful career in technology.
          </p>
          <h3>Program Highlights:</h3>
          <ul>
            <li><strong>Technical Bootcamp:</strong> A 12-week intensive training program covering fundamentals of software development, data structures, and system design.</li>
            <li><strong>Personalized Mentorship:</strong> Each participant is matched with a dedicated mentor from our team of senior engineers for the duration of the program and beyond.</li>
            <li><strong>Hands-On Experience:</strong> Academy members contribute to active, open-source projects, building a portfolio of real-world work.</li>
            <li><strong>Career Services:</strong> We provide comprehensive support including resume building, interview coaching, and networking opportunities with our partner companies.</li>
          </ul>
          <p>
            The Dream Academy is a tuition-free program, made possible by our foundation and corporate sponsors. Our aim is to remove financial barriers and empower participants to focus fully on their learning and growth.
          </p>
        </div>
      </div>
    </div>
  );
}
