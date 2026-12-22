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
      <Nav back />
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
