import { PageHeader } from '@/components/shared/PageHeader';

export default function LeadershipPage() {
  return (
    <div>
      <PageHeader
        title="Leadership Activities"
        description="Fostering the next generation of leaders in technology and data science."
      />
      <div className="container py-16 md:py-24">
        <div className="prose lg:prose-xl mx-auto">
          <h2>Developing Tech Innovators</h2>
          <p>
            Our leadership programs are designed to equip aspiring and current professionals with the skills, mindset, and network necessary to lead technical teams and drive innovation. We believe that effective leadership in the tech industry requires a unique blend of deep technical understanding, strategic thinking, and strong interpersonal skills.
          </p>
          <p>
            Through a series of workshops, mentorship circles, and real-world challenges, we provide a comprehensive learning experience that goes beyond traditional management training.
          </p>
          <h3>Core Program Components:</h3>
          <ul>
            <li><strong>Innovation Workshops:</strong> Intensive sessions on fostering creativity, managing R&D pipelines, and turning ideas into market-ready products.</li>
            <li><strong>Executive Mentorship:</strong> Participants are paired with seasoned industry leaders for one-on-one guidance and career coaching.</li>
            <li><strong>Strategic Challenges:</strong> Teams work on solving complex, real-world business problems presented by our corporate partners, honing their strategic and problem-solving abilities.</li>
            <li><strong>Ethical Leadership Seminars:</strong> Discussions and case studies focused on the ethical responsibilities of tech leaders in areas like AI, data privacy, and algorithmic bias.</li>
          </ul>
          <p>
            Our goal is to cultivate leaders who not only excel at a technical level but also lead with vision, empathy, and a strong sense of responsibility.
          </p>
        </div>
      </div>
    </div>
  );
}
