import Container from "@/app/_components/container";

type Props = {
  blogName: string;
};

export function Footer({ blogName }: Props) {
  return (
    <footer className="bg-neutral-50 border-t border-neutral-200 dark:bg-slate-800">
      <Container>
        <div className="py-28 flex flex-col lg:flex-row items-center">
          <h3
            className="text-4xl lg:text-[2.5rem] font-bold tracking-tighter leading-tight text-center lg:text-left mb-10 lg:mb-0 lg:pr-4 lg:w-1/2"
            style={{ color: "var(--color-primary)", fontFamily: "var(--font-heading)" }}
          >
            {blogName}
          </h3>
          <div className="flex flex-col lg:flex-row justify-center items-center lg:pl-4 lg:w-1/2">
            <p style={{ color: "var(--color-text-secondary)" }} className="text-center lg:text-left">
              Stay informed. Stay protected.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
