import Avatar from "@/app/_components/avatar";
import CoverImage from "@/app/_components/cover-image";
import { type Author } from "@/interfaces/author";
import Link from "next/link";
import DateFormatter from "./date-formatter";

type Props = {
  title: string;
  coverImage: string;
  date: string;
  excerpt: string;
  author: Author;
  slug: string;
  blogSlug: string;
};

export function HeroPost({
  title,
  coverImage,
  date,
  excerpt,
  author,
  slug,
  blogSlug,
}: Props) {
  return (
    <section className="mb-20 md:mb-28">
      <div className="md:grid md:grid-cols-2 md:gap-x-8 lg:gap-x-12 items-center">
        <div className="rounded-lg overflow-hidden mb-8 md:mb-0">
          <CoverImage title={title} src={coverImage} slug={slug} blogSlug={blogSlug} />
        </div>
        <div>
          <h3 className="mb-4 text-4xl lg:text-5xl leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
            <Link href={`/${blogSlug}/posts/${slug}`} className="hover:underline">
              {title}
            </Link>
          </h3>
          <div className="mb-4 text-lg" style={{ color: "var(--color-text-secondary)" }}>
            <DateFormatter dateString={date} />
          </div>
          <p className="text-lg leading-relaxed mb-4">{excerpt}</p>
          <Avatar name={author.name} picture={author.picture} />
        </div>
      </div>
    </section>
  );
}
