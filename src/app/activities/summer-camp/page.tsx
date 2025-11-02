import { PageHeader } from '@/components/shared/PageHeader';

export default function SummerCampPage() {
  return (
    <div>
      <PageHeader
        title="Summer Camp"
        description="An immersive tech experience for high school students."
      />
      <div className="container py-16 md:py-24">
        <div className="prose lg:prose-xl mx-auto">
          <h2>Explore the World of Technology</h2>
          <p>
            Our annual Summer Camp is a week-long, immersive program designed for high school students with a passion for technology. It’s a unique opportunity to go beyond the classroom and dive into exciting fields like Artificial Intelligence, Robotics, and Data Visualization.
          </p>
          <p>
            Led by our expert engineers and researchers, the camp combines hands-on learning, collaborative projects, and inspiring talks from industry leaders.
          </p>
          <h3>What to Expect:</h3>
          <ul>
            <li><strong>Daily Workshops:</strong> Each day focuses on a different topic, from building your first machine learning model to programming a small robot.</li>
            <li><strong>Team Projects:</strong> Students work in small groups to develop a tech-based solution to a real-world problem, culminating in a presentation on the final day.</li>
            <li><strong>Lab Tours:</strong> Get an exclusive behind-the-scenes look at our research labs and see cutting-edge technology in action.</li>
            <li><strong>Career Panels:</strong> Hear from professionals in various tech roles and learn about the different career paths available in the industry.</li>
          </ul>
          <p>
            No prior coding experience is necessary to attend, just a strong sense of curiosity and a desire to learn. The Summer Camp is all about exploration, creativity, and having fun with technology.
          </p>
        </div>
      </div>
    </div>
  );
}
