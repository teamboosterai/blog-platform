import Link from "next/link";

type Props = {
  blogName: string;
  blogSlug: string;
  accentColor: string;
};

const Header = ({ blogName, blogSlug, accentColor }: Props) => {
  return (
    <h2
      className="text-2xl md:text-4xl font-bold tracking-tight md:tracking-tighter leading-tight mb-20 mt-8 flex items-center"
      style={{ color: accentColor, fontFamily: "var(--font-heading)" }}
    >
      <Link href={`/${blogSlug}`} className="hover:underline">
        {blogName}
      </Link>
    </h2>
  );
};

export default Header;
