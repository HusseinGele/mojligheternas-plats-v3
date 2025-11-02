import { PageHeader } from '@/components/shared/PageHeader';

export default function ErasmusPage() {
  return (
    <div>
      <PageHeader
        title="Erasmus Program"
        description="Fostering international collaboration and mobility in research and education."
      />
      <div className="container py-16 md:py-24">
        <div className="prose lg:prose-xl mx-auto">
          <h2>A Gateway to European Collaboration</h2>
          <p>
            We are a proud participant in the Erasmus program, the European Union's flagship initiative for education, training, youth, and sport. Through Erasmus, we foster a dynamic environment of international exchange, welcoming students, researchers, and staff from across Europe and beyond.
          </p>
          <p>
            Our involvement in the Erasmus program is central to our mission of promoting a global perspective in science and technology. It enriches our community, diversifies our research, and creates lasting international partnerships.
          </p>
          <h3>Opportunities for Incoming Participants:</h3>
          <ul>
            <li><strong>Student Mobility:</strong> We offer a range of courses and research projects for incoming undergraduate and postgraduate students from partner universities. Spend a semester with us and gain hands-on experience in our state-of-the-art labs.</li>
            <li><strong>Staff Mobility for Training:</strong> We welcome administrative and technical staff from other institutions for job shadowing, workshops, and training weeks to share best practices.</li>
            <li><strong>Staff Mobility for Teaching:</strong> We invite academics and lecturers to deliver guest lectures and co-teach courses, enriching our curriculum with diverse perspectives.</li>
          </ul>
          <h3>Opportunities for Our Community:</h3>
          <p>
            We strongly encourage our own students and staff to take advantage of Erasmus mobility opportunities. Studying or working abroad is an invaluable experience that broadens horizons, develops new skills, and builds a global professional network.
          </p>
          <p>
            For more information on how to participate, please attend one of our <a href="/events">info sessions</a> or contact our international office.
          </p>
        </div>
      </div>
    </div>
  );
}
