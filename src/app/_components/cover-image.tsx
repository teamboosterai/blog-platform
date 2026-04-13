import cn from "classnames";
import Link from "next/link";
import Image from "next/image";

type Props = {
  title: string;
  src: string;
  slug?: string;
  blogSlug?: string;
};

const CoverImage = ({ title, src, slug, blogSlug }: Props) => {
  const image = (
    <Image
      src={src}
      alt={`Cover Image for ${title}`}
      className={cn("rounded-lg shadow-sm w-full", {
        "hover:shadow-lg transition-shadow duration-200 rounded-lg": slug,
      })}
      width={1300}
      height={630}
    />
  );
  return (
    <div className="sm:mx-0">
      {slug && blogSlug ? (
        <Link href={`/${blogSlug}/posts/${slug}`} aria-label={title}>
          {image}
        </Link>
      ) : (
        image
      )}
    </div>
  );
};

export default CoverImage;
