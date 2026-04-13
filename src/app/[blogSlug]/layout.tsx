import { getBlogBySlug } from "@/lib/api";
import { notFound } from "next/navigation";
import { Footer } from "@/app/_components/footer";
import type { Metadata } from "next";

type Props = {
  children: React.ReactNode;
  params: Promise<{ blogSlug: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ blogSlug: string }> }): Promise<Metadata> {
  const { blogSlug } = await params;
  const blog = await getBlogBySlug(blogSlug);
  if (!blog) return { title: "Blog Not Found" };
  return {
    title: blog.name,
    description: blog.description,
  };
}

export default async function BlogLayout({ children, params }: Props) {
  const { blogSlug } = await params;
  const blog = await getBlogBySlug(blogSlug);

  if (!blog) notFound();

  const { colors, fonts } = blog;

  const parseWeights = (w: string | string[]): string[] =>
    Array.isArray(w) ? w : JSON.parse(w);

  const headingFontUrl = `https://fonts.googleapis.com/css2?family=${fonts.headingImport}:wght@${parseWeights(fonts.headingWeights).join(";")}&display=swap`;
  const bodyFontUrl = `https://fonts.googleapis.com/css2?family=${fonts.bodyImport}:wght@${parseWeights(fonts.bodyWeights).join(";")}&display=swap`;

  const cssVars = {
    "--color-primary": colors.primary,
    "--color-accent": colors.accent,
    "--color-bg-warm": colors.bgWarm,
    "--color-text-primary": colors.textPrimary,
    "--color-text-secondary": colors.textSecondary,
    "--color-alert-bg": colors.alertBg,
    "--color-alert-accent": colors.alertAccent,
    "--font-heading": `'${fonts.heading}', Georgia, serif`,
    "--font-body": `'${fonts.body}', system-ui, sans-serif`,
  } as React.CSSProperties;

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href={headingFontUrl} rel="stylesheet" />
      <link href={bodyFontUrl} rel="stylesheet" />
      <div style={cssVars}>
        <div
          className="min-h-screen"
          style={{
            backgroundColor: "var(--color-bg-warm)",
            color: "var(--color-text-primary)",
            fontFamily: "var(--font-body)",
          }}
        >
          {children}
          <Footer blogName={blog.name} />
        </div>
      </div>
    </>
  );
}
