import { getBlogBySlug, getPublishedPosts } from "@/lib/api";
import { notFound } from "next/navigation";
import Container from "@/app/_components/container";
import { Intro } from "@/app/_components/intro";
import { HeroPost } from "@/app/_components/hero-post";
import { MoreStories } from "@/app/_components/more-stories";

export const revalidate = 1800;

type Props = {
  params: Promise<{ blogSlug: string }>;
};

export default async function BlogHomePage({ params }: Props) {
  const { blogSlug } = await params;
  const blog = await getBlogBySlug(blogSlug);
  if (!blog) notFound();

  const posts = await getPublishedPosts(blogSlug);

  const heroPost = posts[0];
  const morePosts = posts.slice(1);

  return (
    <Container>
      <Intro blogName={blog.name} blogDescription={blog.description} />
      {heroPost && (
        <HeroPost
          title={heroPost.title}
          coverImage={heroPost.coverImage}
          date={heroPost.date}
          author={heroPost.author}
          slug={heroPost.slug}
          excerpt={heroPost.excerpt}
          blogSlug={blogSlug}
        />
      )}
      {morePosts.length > 0 && (
        <MoreStories posts={morePosts} blogSlug={blogSlug} />
      )}
      {posts.length === 0 && (
        <p className="text-lg mt-10" style={{ color: "var(--color-text-secondary)" }}>
          No posts published yet. Check back soon!
        </p>
      )}
    </Container>
  );
}
