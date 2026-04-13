import { type Author } from "./author";

export type Post = {
  slug: string;
  title: string;
  date: string;
  coverImage: string;
  author: Author;
  excerpt: string;
  ogImage: {
    url: string;
  };
  content: string;
};

export type SupabasePost = {
  slug: string;
  title: string;
  excerpt: string;
  body_html: string;
  cover_image: string;
  author_name: string;
  author_picture: string;
  og_image_url: string;
  published_at: string;
  status: string;
};

export function toPostView(row: SupabasePost): Post {
  return {
    slug: row.slug,
    title: row.title,
    date: row.published_at,
    coverImage: row.cover_image || "/assets/blog/default/cover.jpg",
    author: {
      name: row.author_name,
      picture: row.author_picture || "/assets/blog/authors/default.png",
    },
    excerpt: row.excerpt,
    ogImage: {
      url: row.og_image_url || "",
    },
    content: row.body_html,
  };
}
