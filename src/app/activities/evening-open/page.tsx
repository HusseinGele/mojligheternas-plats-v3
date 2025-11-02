import { PageHeader } from '@/components/shared/PageHeader';

export default function EveningOpenPage() {
  return (
    <div>
      <PageHeader
        title="Evening Open Sessions"
        description="Join our community for monthly tech talks and networking."
      />
      <div className="container py-16 md:py-24">
        <div className="prose lg:prose-xl mx-auto">
          <h2>Connect and Learn with the Tech Community</h2>
          <p>
            Our Evening Open Sessions are a series of free, monthly events open to everyone in the tech community. Held on the first Thursday of every month, these sessions are a great way to stay up-to-date with the latest trends, learn from experts, and connect with fellow professionals.
          </p>
          <p>
            Each session features a technical talk from one of our researchers or a guest speaker from the industry, followed by an open Q&A and networking reception.
          </p>
          <h3>Typical Agenda:</h3>
          <ul>
            <li><strong>6:00 PM - 6:30 PM:</strong> Welcome & Networking</li>
            <li><strong>6:30 PM - 7:30 PM:</strong> Keynote Tech Talk</li>
            <li><strong>7:30 PM - 8:00 PM:</strong> Q&A with the Speaker</li>
            <li><strong>8:00 PM - 9:00 PM:</strong> Social & Networking Reception</li>
          </ul>
          <p>
            Topics are diverse and cover everything from the latest advancements in AI to practical guides on cloud architecture and a behind-the-scenes look at our most exciting projects. Whether you are a student, a seasoned developer, or just tech-curious, our Evening Open Sessions offer a welcoming environment to learn and connect.
          </p>
          <p>
            Check our <a href="/events">Events page</a> for information on the next upcoming session!
          </p>
        </div>
      </div>
    </div>
  );
}
