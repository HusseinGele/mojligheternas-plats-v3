export type NavItem = {
  name: string;
  path: string;
  subItems?: NavItem[];
};

export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  imageHint: string;
  author: {
    name: string;
    avatarUrl: string;
  };
  publishedAt: string;
};

export type Event = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  imageHint: string;
  date: string;
  location: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  imageHint: string;
  status: 'Ongoing' | 'Completed' | 'Planning';
  tags: string[];
};

export type Partner = {
  id: string;
  name: string;
  logoUrl: string;
  website: string;
};

export type Media = {
  id: string;
  url: string;
  altText: string;
  imageHint: string;
};
