import { getAllBlogs } from "@/lib/api";
import Container from "@/app/_components/container";
import Link from "next/link";

export const revalidate = 1800;

export default async function Home() {
  const blogs = await getAllBlogs();

  return (
    <Container>
      <section className="mt-16 mb-16">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight mb-4">
          Insurance Blog Network
        </h1>
        <p className="text-lg mb-12" style={{ color: "var(--color-text-secondary)" }}>
          {blogs.length} blogs covering insurance insights, tips, and guidance.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <Link
              key={blog.slug}
              href={`/${blog.slug}`}
              className="block rounded-lg border border-neutral-200 p-6 no-underline hover:shadow-md transition-shadow"
              style={{ borderLeftColor: blog.colors.accent, borderLeftWidth: 4 }}
            >
              <h2
                className="text-xl font-bold mb-2"
                style={{ color: blog.colors.primary }}
              >
                {blog.name}
              </h2>
              <p className="text-sm" style={{ color: blog.colors.textSecondary }}>
                {blog.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </Container>
  );
}
