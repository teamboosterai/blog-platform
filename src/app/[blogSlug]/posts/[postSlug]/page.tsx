import { getBlogBySlug, getPostBySlug, getPublishedPosts } from "@/lib/api";
import { notFound } from "next/navigation";
import Container from "@/app/_components/container";
import Header from "@/app/_components/header";
import { PostHeader } from "@/app/_components/post-header";
import { PostBody } from "@/app/_components/post-body";
import type { Metadata } from "next";

export const revalidate = 1800;

type Props = {
  params: Promise<{ blogSlug: string; postSlug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { blogSlug, postSlug } = await params;
  const post = await getPostBySlug(blogSlug, postSlug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    openGraph: {
      title: post.title,
      images: post.ogImage.url ? [post.ogImage.url] : [],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { blogSlug, postSlug } = await params;
  const blog = await getBlogBySlug(blogSlug);
  if (!blog) notFound();

  const post = await getPostBySlug(blogSlug, postSlug);
  if (!post) notFound();

  return (
    <Container>
      <Header blogName={blog.name} blogSlug={blogSlug} accentColor={blog.colors.accent} />
      <article className="mb-32">
        <PostHeader
          title={post.title}
          coverImage={post.coverImage}
          date={post.date}
          author={post.author}
        />
        <PostBody content={post.content} />
      </article>
    </Container>
  );
}
