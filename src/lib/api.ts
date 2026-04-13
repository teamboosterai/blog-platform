import { supabase } from "./supabase";
import { type Blog } from "@/interfaces/blog";
import { type SupabasePost, toPostView, type Post } from "@/interfaces/post";

function blogTableName(slug: string): string {
  return slug.replace(/-/g, "_");
}

export async function getAllBlogs(): Promise<Blog[]> {
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .order("name", { ascending: true });

  if (error) throw error;
  return data as Blog[];
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) return null;
  return data as Blog;
}

export async function getPublishedPosts(blogSlug: string): Promise<Post[]> {
  const table = blogTableName(blogSlug);
  const { data, error } = await supabase
    .from(table)
    .select("slug, title, excerpt, body_html, cover_image, author_name, author_picture, og_image_url, published_at, status")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error) throw error;
  return (data as SupabasePost[]).map(toPostView);
}

export async function getPostBySlug(
  blogSlug: string,
  postSlug: string,
): Promise<Post | null> {
  const table = blogTableName(blogSlug);
  const { data, error } = await supabase
    .from(table)
    .select("slug, title, excerpt, body_html, cover_image, author_name, author_picture, og_image_url, published_at, status")
    .eq("slug", postSlug)
    .eq("status", "published")
    .single();

  if (error) return null;
  return toPostView(data as SupabasePost);
}
