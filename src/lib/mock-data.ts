import type { Article, Event, Project, Partner, Media } from './definitions';
import { slugify } from './utils';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id) || { imageUrl: '', imageHint: '' };

export const news: Article[] = [
  {
    id: '1',
    title: 'New Breakthrough in Scalable Data Architectures',
    slug: slugify('New Breakthrough in Scalable Data Architectures'),
    excerpt: 'Our team has published a new paper on a novel method for creating highly scalable and resilient data architectures.',
    content: `<p>In a significant advancement for the field of data engineering, our research team has unveiled a groundbreaking methodology for designing and implementing data architectures that are not only highly scalable but also exceptionally resilient to failures. This new paradigm, detailed in our latest publication in the "Journal of Data Systems," addresses long-standing challenges in big data processing.</p>
    <h2>The Core Innovation</h2>
    <p>The core of our innovation lies in a dynamic resource allocation algorithm, codenamed "Project Hydra." Unlike traditional static allocation methods, Hydra intelligently adjusts computing and storage resources in real-time based on workload demands and system health. This ensures optimal performance and cost-efficiency, while proactively preventing bottlenecks.</p>
    <pre><code>// Example of Hydra's pseudo-code
function adjustResources(workload, system_health) {
  if (system_health.isDegraded) {
    // Proactively shift load to healthy nodes
    relocate_critical_tasks();
  }
  
  const required_resources = predict_resource_needs(workload);
  scale_cluster(required_resources);
}</code></pre>
    <h2>Implications for the Industry</h2>
    <p>This breakthrough has wide-ranging implications, from e-commerce platforms handling millions of transactions to scientific research institutions processing petabytes of data. "We believe this approach will set a new standard for data architecture," said Lead Researcher Dr. Evelyn Reed. "It's about moving from a reactive to a predictive and adaptive model of system management."</p>
    <blockquote>"It's about moving from a reactive to a predictive and adaptive model of system management."</blockquote>
    <p>Further testing and a reference implementation are expected to be released to the open-source community in the coming months.</p>`,
    imageUrl: findImage('news-1').imageUrl,
    imageHint: findImage('news-1').imageHint,
    author: {
      name: 'Dr. Evelyn Reed',
      avatarUrl: findImage('author-2').imageUrl,
    },
    publishedAt: '2024-07-15T10:00:00Z',
  },
  {
    id: '2',
    title: 'Our Annual "Code for Tomorrow" Hackathon Was a Success',
    slug: slugify('Our Annual Code for Tomorrow Hackathon Was a Success'),
    excerpt: 'We hosted over 200 developers for a 48-hour hackathon focused on building solutions for a sustainable future.',
    content: '<p>The "Code for Tomorrow" hackathon concluded this past weekend, marking our most successful event to date. We were thrilled to welcome over 200 talented developers, designers, and data scientists who collaborated intensively over 48 hours. The goal: to create innovative technological solutions addressing critical sustainability challenges.</p><p>Projects ranged from an AI-powered platform for optimizing local food supply chains to a mobile app that helps consumers track and reduce their carbon footprint. The energy and creativity were palpable, and we were immensely impressed by the quality of the prototypes developed.</p><p>The winning team, "GreenStream," developed a real-time water usage monitoring system using IoT sensors and machine learning to detect leaks and inefficiencies in urban water networks. They took home the grand prize and will receive mentorship from our senior engineers to develop their project further.</p>',
    imageUrl: findImage('news-2').imageUrl,
    imageHint: findImage('news-2').imageHint,
    author: {
      name: 'Mark Chen',
      avatarUrl: findImage('author-1').imageUrl,
    },
    publishedAt: '2024-06-28T14:30:00Z',
  },
  {
    id: '3',
    title: 'DataFlow Architect Partners with QuantumLeap Inc.',
    slug: slugify('DataFlow Architect Partners with QuantumLeap Inc'),
    excerpt: 'A new strategic partnership to explore the intersection of quantum computing and big data analytics.',
    content: '<p>We are excited to announce a strategic partnership with QuantumLeap Inc., a pioneer in the quantum computing space. This collaboration aims to explore how quantum algorithms can be applied to solve some of the most complex problems in big data analytics, which are intractable for classical computers.</p><p>Our joint research will initially focus on optimization problems in logistics and finance, as well as enhancing machine learning models. DataFlow Architect will provide the data infrastructure and expertise in large-scale data processing, while QuantumLeap Inc. will bring their cutting-edge quantum hardware and algorithmic knowledge to the table.</p>',
    imageUrl: findImage('news-3').imageUrl,
    imageHint: findImage('news-3').imageHint,
    author: {
      name: 'Dr. Evelyn Reed',
      avatarUrl: findImage('author-2').imageUrl,
    },
    publishedAt: '2024-05-20T09:00:00Z',
  },
   {
    id: '4',
    title: 'Announcing the "Dream Academy" Initiative',
    slug: slugify('Announcing the Dream Academy Initiative'),
    excerpt: 'A new mentorship program designed to empower the next generation of tech leaders from underrepresented backgrounds.',
    content: '<p>Today, we proudly launch the "Dream Academy," a comprehensive mentorship and training initiative. The program is specifically designed to provide opportunities, skills, and networks to aspiring tech professionals from communities that have been historically underrepresented in the industry.</p><p>Participants will be paired with senior mentors from our team, attend exclusive workshops, and gain hands-on experience by contributing to real-world projects. We believe that talent is everywhere, but opportunity is not, and the Dream Academy is our commitment to helping bridge that gap.</p>',
    imageUrl: findImage('news-4').imageUrl,
    imageHint: findImage('news-4').imageHint,
    author: {
      name: 'Mark Chen',
      avatarUrl: findImage('author-1').imageUrl,
    },
    publishedAt: '2024-04-10T11:00:00Z',
  },
];

export const events: Event[] = [
  {
    id: '1',
    title: 'Summer Camp: AI & Machine Learning',
    slug: slugify('Summer Camp AI and Machine Learning'),
    excerpt: 'An intensive, week-long summer camp for high school students passionate about artificial intelligence.',
    content: '<p>Join us for our annual AI & Machine Learning Summer Camp! This is a unique opportunity for high school students to dive deep into the world of AI. Over one week, participants will learn the fundamentals of machine learning, neural networks, and data science from our expert engineers and researchers.</p><h2>What You\'ll Learn</h2><ul><li>Python for Data Science</li><li>Fundamentals of Supervised and Unsupervised Learning</li><li>Building and Training Neural Networks with TensorFlow</li><li>Ethics in AI</li></ul><p>The camp culminates in a team-based project where students will build and present their own AI application. No prior experience is required, just a strong curiosity and a passion for technology.</p>',
    imageUrl: findImage('event-1').imageUrl,
    imageHint: findImage('event-1').imageHint,
    date: '2024-08-05T09:00:00Z',
    location: 'Main Campus & Online',
  },
  {
    id: '2',
    title: 'Erasmus+ Info Session: Opportunities Abroad',
    slug: slugify('Erasmus Info Session Opportunities Abroad'),
    excerpt: 'Learn about the exciting opportunities for research and study abroad through the Erasmus+ program.',
    content: '<p>Are you interested in expanding your horizons through international experience? Attend our info session on the Erasmus+ program. We will cover the application process, available partner institutions, and funding opportunities for students and staff.</p><p>Hear from past participants about their experiences and get your questions answered by our international relations team. This is a must-attend event for anyone considering a semester or research period abroad.</p>',
    imageUrl: findImage('event-2').imageUrl,
    imageHint: findImage('event-2').imageHint,
    date: '2024-09-12T15:00:00Z',
    location: 'Virtual Event',
  },
  {
    id: '3',
    title: 'Leadership Workshop: Tech Innovation',
    slug: slugify('Leadership Workshop Tech Innovation'),
    excerpt: 'A two-day workshop for aspiring tech leaders on fostering innovation within teams and organizations.',
    content: '<p>This intensive workshop is designed for professionals moving into leadership roles within the tech industry. We will explore key strategies for driving innovation, managing high-performing technical teams, and navigating the rapidly evolving technology landscape.</p><h3>Topics Include:</h3><ul><li>Creating a Culture of Psychological Safety</li><li>Agile Methodologies for Radical Innovation</li><li>From Idea to MVP: A Practical Guide</li><li>Leading Technical Teams</li></ul>',
    imageUrl: findImage('event-3').imageUrl,
    imageHint: findImage('event-3').imageHint,
    date: '2024-10-18T09:00:00Z',
    location: 'Innovation Hub, Tech Park',
  },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'Project Hydra: Adaptive Data Systems',
    slug: slugify('Project Hydra Adaptive Data Systems'),
    excerpt: 'A research project focused on building self-healing and adaptive distributed data processing systems.',
    content: '<p>Project Hydra is at the forefront of our research efforts. The goal is to create a new generation of data systems that can automatically adapt to changing workloads and recover from failures without human intervention. By leveraging machine learning for predictive analysis of system behavior, Hydra aims to maximize uptime and performance efficiency. The project is currently in the advanced simulation phase, with a prototype deployment planned for next quarter.</p>',
    imageUrl: findImage('project-1').imageUrl,
    imageHint: findImage('project-1').imageHint,
    status: 'Ongoing',
    tags: ['Distributed Systems', 'Machine Learning', 'Data Architecture'],
  },
  {
    id: '2',
    title: 'Future Narrative: Data Storytelling Platform',
    slug: slugify('Future Narrative Data Storytelling Platform'),
    excerpt: 'An EU-funded project to develop an open-source platform for creating compelling, data-driven narratives.',
    content: '<p>In partnership with several European universities, the Future Narrative project seeks to democratize data journalism and communication. We are building an intuitive, web-based platform that allows users without a technical background to import data, generate visualizations, and weave them into interactive stories. The platform aims to empower journalists, researchers, and NGOs to communicate complex data insights effectively to a broader audience. The project is currently in public beta.</p>',
    imageUrl: findImage('project-2').imageUrl,
    imageHint: findImage('project-2').imageHint,
    status: 'Ongoing',
    tags: ['Data Visualization', 'Open Source', 'EU Project'],
  },
  {
    id: '3',
    title: 'CityFlow: Urban Mobility Analysis',
    slug: slugify('CityFlow Urban Mobility Analysis'),
    excerpt: 'A completed project that analyzed public transport data to help a major city optimize its bus network.',
    content: '<p>The CityFlow project was a successful collaboration with a municipal transport authority. Our team analyzed two years of anonymized ticketing and GPS data from the city\'s bus fleet. The insights generated helped the city to redesign several key routes, improving on-time performance by 15% and reducing operational costs by 8%. The models developed during this project have been published and serve as a case study for data-driven urban planning.</p>',
    imageUrl: findImage('project-3').imageUrl,
    imageHint: findImage('project-3').imageHint,
    status: 'Completed',
    tags: ['Data Analysis', 'Urban Planning', 'Smart Cities'],
  },
];

export const partners: Partner[] = [
    { id: '1', name: 'Innovate Corp', logoUrl: findImage('partner-1').imageUrl, website: '#' },
    { id: '2', name: 'Tech Solutions Ltd.', logoUrl: findImage('partner-2').imageUrl, website: '#' },
    { id: '3', name: 'QuantumLeap Inc.', logoUrl: findImage('partner-3').imageUrl, website: '#' },
    { id: '4', name: 'Data Insights Co.', logoUrl: findImage('partner-4').imageUrl, website: '#' },
    { id: '5', name: 'NextGen Systems', logoUrl: findImage('partner-5').imageUrl, website: '#' },
    { id: '6', name: 'GreenTech Foundation', logoUrl: findImage('partner-6').imageUrl, website: '#' },
];

export const media: Media[] = Array.from({ length: 12 }, (_, i) => {
  const mediaId = `media-${i + 1}`;
  const image = findImage(mediaId);
  return {
    id: (i + 1).toString(),
    url: image.imageUrl,
    altText: `Placeholder image ${i + 1}`,
    imageHint: image.imageHint,
  }
});
