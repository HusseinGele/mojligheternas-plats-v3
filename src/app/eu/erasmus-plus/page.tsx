import { PageHeader } from '@/components/shared/PageHeader';

export default function ErasmusPlusPage() {
  return (
    <div>
      <PageHeader
        title="Erasmus+ Strategic Partnerships"
        description="Collaborating on innovative projects to advance education and technology across Europe."
      />
      <div className="container py-16 md:py-24">
        <div className="prose lg:prose-xl mx-auto">
          <h2>Driving Innovation Through Strategic Partnerships</h2>
          <p>
            Beyond individual mobility, we are an active participant in Erasmus+ Key Action 2 (KA2) projects, also known as Strategic Partnerships. These are transnational projects designed to develop and share innovative practices and promote cooperation, peer learning, and exchanges of experiences in the fields of education, training, and youth.
          </p>
          <p>
            Our involvement in these partnerships allows us to collaborate with a diverse range of organizations—including universities, research centers, enterprises, and NGOs—to tackle common challenges and develop high-quality, innovative outputs.
          </p>
          <h3>Our Role in Erasmus+ Projects:</h3>
          <ul>
            <li><strong>Developing Innovative Curricula:</strong> We work with partners to create new, forward-thinking educational programs in areas like data science, AI ethics, and sustainable computing.</li>
            <li><strong>Creating Open Educational Resources (OERs):</strong> We lead the development of freely accessible teaching and learning materials, such as online courses, toolkits, and interactive platforms.</li>
            <li><strong>Promoting Digital Skills:</strong> Many of our projects focus on enhancing digital literacy and skills across different sectors of society, from primary education to vocational training.</li>
            <li><strong>Fostering University-Business Cooperation:</strong> We act as a bridge between academia and industry, ensuring that educational outcomes are relevant to the needs of the modern workforce.</li>
          </ul>
          <p>
            Explore our <a href="/projects">Projects page</a> to learn more about our current and past Erasmus+ Strategic Partnerships and their impactful results.
          </p>
        </div>
      </div>
    </div>
  );
}
