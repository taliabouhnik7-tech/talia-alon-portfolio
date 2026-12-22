import Link from "next/link";
import BackLink from "@/components/BackLink";

/** `back` is set on project pages: a Back button stays in the sticky bar, so it is reachable at any scroll position. */
export default function Nav({ back = false }: { back?: boolean }) {
  return (
    <header className="sticky top-0 z-50 border-b border-rule/70 bg-frame/70 backdrop-blur-xl backdrop-saturate-150">
      <nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-4">
          {back ? (
            <BackLink className="-ml-1 inline-flex min-h-9 items-center gap-1.5 rounded-full border border-rule bg-canvas py-1.5 pr-3.5 pl-2.5 text-[15px] font-medium text-graphite transition-colors hover:border-graphite-soft">
              <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 3.5 5.5 8l4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back
            </BackLink>
          ) : null}
          <Link href="/" className={`font-semibold tracking-[-0.01em] text-graphite ${back ? "hidden sm:block" : ""}`}>
            Talia Alon
          </Link>
        </div>
        <ul className="flex items-center gap-6 text-[15px] text-graphite-soft sm:gap-8">
          <li>
            <Link href="/#work" className="transition-colors hover:text-graphite">
              Work
            </Link>
          </li>
          <li>
            <Link href="/#about" className="transition-colors hover:text-graphite">
              Background
            </Link>
          </li>
          <li>
            <Link href="/#contact" className="transition-colors hover:text-graphite">
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
