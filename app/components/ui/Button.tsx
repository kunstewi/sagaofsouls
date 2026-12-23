import Link from "next/link";

type ButtonProps = {
  href: string;
  children: string;
};

export default function ButtonCreativeTop({ href, children }: ButtonProps) {
  return (
    <Link
      href={href}
      className="group relative inline-flex h-11 w-32 items-center justify-center overflow-hidden rounded-full border border-primary bg-primary text-center font-semibold text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <span className="group-hover:-translate-y-12 group-hover:opacity-0 group-focus-visible:-translate-y-12 group-focus-visible:opacity-0 motion-safe:transition-all motion-safe:duration-300">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 flex translate-y-12 items-center justify-center rounded-full bg-primary-dark text-background opacity-0 group-hover:translate-y-0 group-hover:rounded-none group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:rounded-none group-focus-visible:opacity-100 motion-safe:transition-all motion-safe:duration-300"
      >
        {children}
      </span>
    </Link>
  );
}
