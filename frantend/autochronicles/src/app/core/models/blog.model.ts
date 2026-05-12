export interface Blog {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  publishDate?: Date;
  status: 'published' | 'draft' | 'archived';
  category: string;
  tags: string[];
  featuredImage?: string;
  readTime: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface BlogForm {
  title: string;
  content: string;
  excerpt: string;
  author: string;
  status: 'published' | 'draft' | 'archived';
  category: string;
  tags: string[];
  featuredImage: string;
}
