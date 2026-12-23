import Link from "next/link";

type ButtonProps = {
  href: string;
  children: string;
};

export default function ButtonCreativeRight({ href, children }: ButtonProps) {
  return (
    <Link
      href={href}
      className="group relative isolate inline-flex h-11 items-center justify-center overflow-hidden rounded-full border border-primary bg-background px-8 text-sm font-semibold whitespace-nowrap text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <span
        aria-hidden="true"
        className="absolute top-1/2 left-4 -z-10 size-2 -translate-y-1/2 rounded-full bg-primary group-hover:scale-[50] group-focus-visible:scale-[50] motion-safe:transition-transform motion-safe:duration-300"
      />
      <span className="translate-x-1 group-hover:translate-x-12 group-hover:opacity-0 group-focus-visible:translate-x-12 group-focus-visible:opacity-0 motion-safe:transition-all motion-safe:duration-300">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 flex translate-x-12 items-center justify-center gap-2 text-background opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-safe:transition-all motion-safe:duration-300"
      >
        {children}
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12h16m-7-7 7 7-7 7" />
        </svg>
      </span>
    </Link>
  );
}
