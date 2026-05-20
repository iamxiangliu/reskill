export interface Category {
  id: string;
  slug: string;
  label: string;
  description: string;
  gradient: string;
}

export interface Role {
  id: string;
  slug: string;
  label: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  description: string;
  categoryId: string;
  roleIds: string[];
  publishedAt: string;
  readTimeMinutes: number;
  featured: boolean;
  tags: string[];
  body?: string;
}

export interface FilterState {
  categorySlug: string | null;
  roleSlug: string | null;
  query: string;
}
