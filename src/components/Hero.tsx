import Image from "next/image";
import HeroBuild from "@/components/HeroBuild";

export default function Hero() {
  return (
    <section id="top" className="hero-build relative mx-auto w-full max-w-[1200px] px-5 pt-14 pb-12 sm:px-8 sm:pt-20 sm:pb-16">
      <HeroBuild />
      <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-stretch lg:gap-16">
      <div className="flex flex-col gap-8">
        <div>
          <h1 data-build="name" className="w-fit text-[56px] leading-[0.95] font-semibold tracking-[-0.045em] text-graphite sm:text-[88px] lg:text-[112px]">
            Talia Alon
          </h1>
          <p data-build="role" className="mt-3 w-fit text-[26px] leading-tight font-medium tracking-[-0.025em] text-graphite-soft sm:text-[34px]">
            UX/UI designer
          </p>
        </div>

        <div className="max-w-[56ch]">
          <p data-build="bio" className="text-[18px] leading-[1.6] text-graphite-soft">
            I studied how people think (B.Sc. in Cognitive and Brain Sciences), taught math and
            science for five years, and now design digital products. One of them is live and
            takes real orders.
          </p>
          <p data-build="place" className="mt-3 w-fit text-[16px] leading-[1.6] text-graphite-soft">Based in Hadera, Israel.</p>
          <div data-build="actions" className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:w-fit sm:flex-wrap">
            <a
              href="#work"
              className="col-span-2 rounded-full bg-graphite px-5 py-3 text-center text-[15px] font-medium text-frame transition-colors hover:bg-white sm:py-2.5"
            >
              See my work
            </a>
            <a
              href="mailto:taliabouhnik7@gmail.com"
              className="rounded-full border border-graphite/25 px-5 py-3 text-center text-[15px] font-medium text-graphite transition-colors hover:border-graphite sm:py-2.5"
            >
              Email me
            </a>
            <a
              href="/cv/Talia_Alon_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-graphite/25 px-5 py-3 text-center text-[15px] font-medium text-graphite transition-colors hover:border-graphite sm:py-2.5"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
      {/* On desktop the photo spans exactly from the name to the buttons. */}
      <div data-build="photo" className="relative order-first aspect-[4/5] w-[132px] overflow-hidden rounded-[14px] bg-canvas sm:w-[168px] lg:order-none lg:mt-[9px] lg:aspect-auto lg:h-[calc(100%-9px)] lg:w-[280px]">
        <Image
          src="/images/talia.webp"
          alt="Talia Alon"
          fill
          priority
          sizes="(min-width: 1024px) 280px, 168px"
          className="object-cover object-[center_25%]"
        />
      </div>
      </div>
    </section>
  );
}
