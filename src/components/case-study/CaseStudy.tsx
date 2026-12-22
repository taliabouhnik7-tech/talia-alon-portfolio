import BackLink from "@/components/BackLink";
import Image from "next/image";
import Nav from "@/components/Nav";
import ContactFooter from "@/components/ContactFooter";
import CaseStudyHeader from "@/components/case-study/CaseStudyHeader";
import NextProject from "@/components/case-study/NextProject";

/** The frame every case study shares: header, cover, the page's own sections, then the next project. */
export default function CaseStudy({
  slug,
  meta,
  title,
  subtitle,
  intro,
  cover,
  children,
}: {
  slug: string;
  meta: string;
  title: string;
  subtitle?: string;
  intro: string;
  cover: { src: string; alt: string; width: number; height: number };
  children: React.ReactNode;
}) {
  return (
    <>
      <Nav />
      {/* Floats over the page, so it is always reachable and moves nothing else. */}
      <BackLink className="fixed bottom-5 left-5 z-40 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-rule bg-canvas/95 py-2 pr-4 pl-3 text-[15px] font-medium text-graphite shadow-[0_6px_24px_rgba(0,0,0,0.45)] backdrop-blur transition-colors hover:border-graphite-soft sm:bottom-8 sm:left-8">
        <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10 3.5 5.5 8l4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back
      </BackLink>
      <main id="main" className="flex-1">
        <CaseStudyHeader meta={meta} title={title} subtitle={subtitle} intro={intro} />
        <div className="mx-auto max-w-4xl space-y-14 px-5 py-12 sm:space-y-16 sm:px-8 sm:py-16">
          <Image
            src={cover.src}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            priority
            sizes="(min-width: 896px) 832px, 92vw"
            className="block h-auto w-full rounded-[12px] bg-canvas ring-1 ring-rule"
          />
          {children}
        </div>
        <NextProject current={slug} />
      </main>
      <ContactFooter />
    </>
  );
}

/** Body paragraph style for case study prose. */
export const prose = "max-w-[68ch] text-[17px] leading-[1.65] text-graphite-soft sm:text-[18px]";
