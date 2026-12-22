import type { Metadata } from "next";
import CaseStudy, { prose } from "@/components/case-study/CaseStudy";
import Facts from "@/components/case-study/Facts";
import ProblemDecision from "@/components/case-study/ProblemDecision";
import PullQuote from "@/components/case-study/PullQuote";
import Kicker from "@/components/Kicker";

export const metadata: Metadata = {
  title: "Talia Alon Bakery | Talia Alon",
  description:
    "A live ordering site and admin for my home bakery. I designed the site in Figma and took it into production.",
};

const dir = "/images/work/bakery";

// Real screens of the live site, captured 22 Dec 2026.
const flow = [
  { src: `${dir}/home-mobile.webp`, w: 486, h: 992, alt: "Mobile home screen: wave header, pickup details, category pills and the first products", caption: "Browse by category." },
  { src: `${dir}/quantity-mobile.webp`, w: 486, h: 992, alt: "Mobile home screen with one product showing a quantity badge and another an open quantity control", caption: "Add with one tap." },
  { src: `${dir}/summary-mobile.webp`, w: 500, h: 992, alt: "Order summary with two items, two suggestions, a name field and a send on WhatsApp button showing the total", caption: "Check the order and send it on WhatsApp." },
];

type Change = {
  title: string;
  first: string;
  changed: string;
  why: string;
  shot: { src: string; w: number; h: number; alt: string; caption: string };
};

const changes: Change[] = [
  {
    title: "The category switcher",
    first:
      "The categories sat on a coloured strip across the page. It looked dated and out of place next to the white background.",
    changed:
      "I removed the strip. The categories now sit directly on the white page, and only the active one gets a filled red pill. It works the same way on mobile and desktop.",
    why: "The row blends into the page, so the one thing that stands out is the category you are in.",
    shot: { src: `${dir}/categories.webp`, w: 486, h: 155, alt: "Pickup details above three category names, the active one in a filled red pill", caption: "The filled pill marks the active category." },
  },
  {
    title: "The order summary",
    first:
      "The cart rows gave the photo, category badge, product name, price and quantity control equal visual weight. Nothing told the eye where to land. The screen felt cluttered despite holding very little information.",
    changed:
      "I rebuilt the hierarchy so the price is the dominant element in every row, the product name reads clearly but second, and the quantity and remove controls pull back to a quiet outlined style.",
    why: "The price is what a customer checks twice before sending an order. Everything else in the row should support that glance, not compete with it.",
    shot: { src: `${dir}/summary-rows.webp`, w: 500, h: 290, alt: "Two order rows, each with a photo, a name, a large price and small outlined controls", caption: "Price first, controls last." },
  },
  {
    title: "The quantity control",
    first:
      "A full-width plus and minus control worked well as an add to cart action, but felt oversized once a product already had a quantity, especially inside the compact cart list.",
    changed:
      "I designed a control with two states: a small count badge at rest, which opens into a compact plus and minus control when you tap it and closes again when you are done.",
    why: "The control should only be prominent while someone is using it. The rest of the time it is information, not an invitation to act.",
    shot: { src: `${dir}/quantity.webp`, w: 486, h: 465, alt: "Three products: the first with a red count badge, the second with a plus button, the third with an open plus and minus control", caption: "Top: the count badge at rest. Bottom: the control in use." },
  },
];

const frame = "block h-auto w-full rounded-[10px] ring-1 ring-rule";

export default function BakeryPage() {
  return (
    <CaseStudy
      slug="bakery"
      meta="Solo, live product"
      title="Talia Alon Bakery"
      subtitle="Ordering site and admin system"
      intro="My own home bakery. I designed the ordering site in Figma, built an admin for it, took it live, and customers order from it."
      cover={{ src: "/images/work/bakery-cover.webp", alt: "The Talia Alon Bakery site on a laptop", width: 2000, height: 1500 }}
    >
      <Facts
        items={[
          { label: "Role", value: "Design and product direction, solo" },
          { label: "Scope", value: "Public ordering site and private admin" },
          { label: "Tools", value: "Figma, Claude Code, Supabase, Vercel" },
          { label: "Timeline", value: "2026, ongoing" },
        ]}
      />

      <section className="space-y-5">
        <Kicker>What I needed</Kicker>
        <p className={prose}>
          I run a home bakery under my own name. I needed an ordering flow a customer can finish in under a minute:
          browse, add to an order, send it to me on WhatsApp, with no payment processing to manage. I also needed to
          change a price, a photo or a seasonal menu myself, without asking a developer.
        </p>
        <p className={prose}>
          I designed the ordering site in Figma, then directed its build with Claude Code into a live site. Every UX
          and visual decision on it is mine.
        </p>
        <p>
          <a
            href="https://talia-alon-bakery-5xt7.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-graphite px-5 py-2.5 text-[15px] font-medium text-frame transition-colors hover:bg-white"
          >
            Open the live site
          </a>
        </p>
      </section>

      <section>
        <Kicker>What I built</Kicker>
        <p className={prose}>
          The header is the first thing a customer sees, so it sets the tone: full-width waves in red, teal and cream,
          the bakery name on a dark brown sign, and a button that goes straight to the menu. To me the waves feel like a
          premium chocolate brand, and that is the association I wanted for the bakery.
        </p>
        <figure className="mt-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${dir}/home-desktop.webp`} width={1309} height={911} alt="Desktop home page: wave header with the bakery name, pickup details, category pills and three product cards" className={frame} />
          <figcaption className="mt-3 text-[15px] leading-[1.5] text-graphite-soft">The home page on desktop. The site is in Hebrew and reads right to left.</figcaption>
        </figure>
        <p className={`mt-10 ${prose}`}>An order takes three steps. There is no account to open and no online payment.</p>
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 sm:gap-x-8">
          {flow.map((f, i) => (
            <figure key={f.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.src} width={f.w} height={f.h} alt={f.alt} loading="lazy" decoding="async" className={frame} />
              <figcaption className="mt-3 text-[15px] leading-[1.45] text-graphite-soft">
                <span className="font-semibold text-graphite">{i + 1}. </span>
                {f.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section>
        <Kicker>What I changed after the first version</Kicker>
        <p className={`mb-8 ${prose}`}>
          Once the first version was built, I went over it myself and changed what bothered me. Three of those changes:
        </p>
        <div className="space-y-10">
          {changes.map((c) => (
            <ProblemDecision
              key={c.title}
              title={c.title}
              problem={c.first}
              decision={c.changed}
              why={c.why}
              labels={["First version.", "What I changed.", "Why."]}
            >
              <figure className="md:ml-[calc(5/13*100%+1.55rem)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.shot.src} width={c.shot.w} height={c.shot.h} alt={c.shot.alt} loading="lazy" decoding="async" className={`${frame} max-w-[340px]`} />
                <figcaption className="mt-2 text-[15px] leading-snug text-graphite-soft">{c.shot.caption}</figcaption>
              </figure>
            </ProblemDecision>
          ))}
        </div>
      </section>

      <section>
        <Kicker>The admin</Kicker>
        <div className="grid items-start gap-x-10 gap-y-8 md:grid-cols-[minmax(0,8fr)_minmax(0,5fr)]">
          <div className="space-y-5">
            <p className={prose}>
              Without an admin, every price update, new photo or seasonal promotion would mean editing code. That
              doesn&apos;t work for a one-person business.
            </p>
            <p className={prose}>
              I am the admin&apos;s only user, so I skipped Figma and built it directly with Claude Code. It has a live
              theme editor: colours, type and corner radius with a real-time preview, a built-in check that flags any
              colour pairing failing WCAG contrast before it ships, and simple tools to add sections to the home page
              without touching a file.
            </p>
          </div>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${dir}/admin.webp`} width={956} height={1480} alt="Theme editor in the admin with a live preview of a product card above a list of colour fields" loading="lazy" decoding="async" className={`${frame} max-w-[340px]`} />
            <figcaption className="mt-2 text-[15px] leading-snug text-graphite-soft">The theme editor. Preview on top, colours below.</figcaption>
          </figure>
        </div>
      </section>

      <section>
        <Kicker>What I took from it</Kicker>
        <p className={prose}>
          The site is live and takes real orders. The site and the admin share one set of design tokens, so I can
          change a colour, a text size or a whole seasonal section without waiting on a developer.
        </p>
        <div className="mt-8">
          <PullQuote>Design it, ship it, refine. That loop is what I want to bring to a team.</PullQuote>
        </div>
      </section>
    </CaseStudy>
  );
}
