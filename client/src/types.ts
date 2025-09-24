export interface Section {
  id: string;
  slug: string;
  title: string;
  content: string;
  order: number;
  visible: boolean;
  createdAt?: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  instructorName: string;
  instructorImage: string;
  content: string;
  createdAt: string;
}

export interface Media {
  id: string;
  url: string;
  alt: string;
  type: string;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface SiteData {
  sections: Section[];
  courses: Course[];
}