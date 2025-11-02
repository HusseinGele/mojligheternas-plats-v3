import { PageHeader } from '@/components/shared/PageHeader';

export default function AutumnCampPage() {
  return (
    <div>
      <PageHeader
        title="Autumn Camp"
        description="A deep dive into advanced data science and cybersecurity."
      />
      <div className="container py-16 md:py-24">
        <div className="prose lg:prose-xl mx-auto">
          <h2>Master Advanced Technical Skills</h2>
          <p>
            The Autumn Camp is designed for university students and early-career professionals looking to specialize in high-demand areas of technology. This advanced program offers a deep dive into complex topics, taught by our leading experts.
          </p>
          <p>
            This year, our Autumn Camp features two distinct tracks: Advanced Data Science and Cybersecurity.
          </p>
          <h3>Data Science Track:</h3>
          <ul>
            <li><strong>Big Data Technologies:</strong> Hands-on experience with Spark, Hadoop, and distributed databases.</li>
            <li><strong>Deep Learning:</strong> Building and optimizing complex neural networks for computer vision and natural language processing.</li>
            <li><strong>MLOps:</strong> Learn the principles and practices for deploying, monitoring, and maintaining machine learning models in production.</li>
          </ul>
          <h3>Cybersecurity Track:</h3>
          <ul>
            <li><strong>Ethical Hacking:</strong> Learn to think like an attacker to identify and patch vulnerabilities in systems and applications.</li>
            <li><strong>Network Security:</strong> In-depth exploration of firewalls, intrusion detection systems, and secure network architecture.</li>
            <li><strong>Cryptography:</strong> Understand the mathematical foundations of modern encryption and secure communication.</li>
          </ul>
          <p>
            Participants will leave the camp with practical, in-demand skills and a capstone project for their portfolio.
          </p>
        </div>
      </div>
    </div>
  );
}
