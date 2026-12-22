import type { Metadata } from "next";
import CaseStudy, { prose } from "@/components/case-study/CaseStudy";
import Facts from "@/components/case-study/Facts";
import ProblemDecision from "@/components/case-study/ProblemDecision";
import PullQuote from "@/components/case-study/PullQuote";
import Kicker from "@/components/Kicker";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Talia Alon Bakery | Talia Alon",
  description:
    "A live ordering site and admin for my home bakery. I designed it in Figma and took it into production.",
};

type Moment = {
  number: string;
  title: string;
  problem: string;
  decision: string;
  why: string;
  shot?: { src: string; w: number; h: number; alt: string; caption: string };
};

const moments: Moment[] = [
  {
    number: "01",
    title: "A mobile pattern that didn't belong on desktop",
    problem:
      "The category switcher was a filled, pill-shaped toggle. Natural on a phone, but once the layout opened up to desktop width, it read as an app control sitting inside a website.",
    decision:
      "Kept the filled pill on mobile. On desktop, gave it an outlined treatment that matches the site's other buttons, with a filled state only when a category is active.",
    why: "The two versions need to feel like one product, not look identical. Each fits how people tap or click at that size.",
    shot: { src: "/images/work/bakery/tabs.webp", w: 680, h: 120, alt: "Mobile category switcher with the active category filled in", caption: "On mobile, the filled pill marks the active category." },
  },
  {
    number: "02",
    title: "A header pattern that changed its mind by screen width",
    problem:
      "The decorative stripe pattern behind the logo scaled unevenly across phone widths: a different number of stripes depending on the device, some barely wide enough to register. It read as noise, not a calm brand backdrop.",
    decision:
      "Rebuilt it as a single CSS gradient locked to exactly seven equal-width stripes at any screen size. An odd count so the strong brand color always lands on both outer edges.",
    why: "A pattern that shifts density with viewport width reads as accidental. One that holds its rhythm at every size reads as designed.",
    shot: { src: "/images/work/bakery/stripes.webp", w: 790, h: 400, alt: "Site header with red, teal and cream swirls behind a dark sign with the bakery name", caption: "The header on the live site today." },
  },
  {
    number: "03",
    title: "An order summary with no clear focal point",
    problem:
      "Early cart rows gave the photo, category badge, product name, price, and quantity control equal visual weight. Nothing told the eye where to land. The screen felt cluttered despite holding very little information.",
    decision:
      "Rebuilt the hierarchy so price is the dominant element in every row, the product name reads clearly but secondary, and the quantity/remove controls pull back to a quiet, outlined style.",
    why: "The price is what a customer checks twice before sending an order. Everything else in the row should support that glance, not compete with it.",
    shot: { src: "/images/work/bakery/summary.webp", w: 976, h: 1168, alt: "Order summary listing two items with prices, two suggestions and a total of 99 shekels", caption: "The order summary. Orders are sent on WhatsApp." },
  },
  {
    number: "04",
    title: "A stepper that only needs to be loud sometimes",
    problem:
      "A full-width +/- stepper worked well as an 'add to cart' action, but felt oversized and out of place once a product already had a quantity attached, especially inside the compact cart list.",
    decision:
      "Designed a two-state control: a small, quiet count badge at rest, which expands into a compact +/- stepper on demand and collapses again once you're done.",
    why: "The control should only be prominent while someone is using it. The rest of the time it is information, not an invitation to act.",
    shot: { src: "/images/work/bakery/stepper.webp", w: 940, h: 576, alt: "A product with a small quantity badge above a product with an open quantity stepper", caption: "Top: the resting count badge. Below: the stepper in use." },
  },
  {
    number: "05",
    title: "An admin built for the person who runs the shop",
    problem:
      "Without an admin, every price update, new photo or seasonal promotion would mean editing code. That doesn't work for a one-person business.",
    decision:
      "Designed an admin dashboard with a live theme editor (colors, type and spacing with a real-time preview), plus a built-in check that flags any color pairing failing WCAG contrast before it ships, and simple tools to add curated homepage sections without touching a file.",
    why: "The user of this screen is a business owner on a busy Tuesday, not a developer in a demo. The design has to hold up for her.",
    shot: { src: "/images/work/bakery/admin.webp", w: 956, h: 1480, alt: "Theme editor in the admin with a live preview of a product card above a list of colour fields", caption: "The theme editor in the admin. Preview on top, colours below." },
  },
];

export default function BakeryPage() {
  return (
    <CaseStudy
      slug="bakery"
      meta="Solo, live product"
      title="Talia Alon Bakery"
      subtitle="Ordering site and admin system"
      intro="My own home bakery. I designed the site and its admin in Figma, took it live, and customers order from it."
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
        <p className={prose}>
          I run a home bakery under my own name. I needed an ordering flow a customer can finish in under a minute:
          browse, add to an order, send it to me on WhatsApp, with no payment processing to manage. I also needed to
          change a price, a photo or a seasonal menu myself, without asking a developer.
        </p>
        <p className={prose}>
          I designed the whole product in Figma, then directed its build with Claude Code into a live site. Every UX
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
        <Kicker>Five design decisions</Kicker>
        <div className="space-y-10">
          {moments.map((m) => (
            <ProblemDecision key={m.number} title={m.title} problem={m.problem} decision={m.decision} why={m.why}>
              {m.shot ? (
                <figure className="md:ml-[calc(5/13*100%+1.55rem)]">
                  <Image
                    src={m.shot.src}
                    width={m.shot.w}
                    height={m.shot.h}
                    alt={m.shot.alt}
                    sizes="300px"
                    className="block h-auto w-full max-w-[300px] rounded-[10px] ring-1 ring-rule"
                  />
                  <figcaption className="mt-2 text-[15px] leading-snug text-graphite-soft">{m.shot.caption}</figcaption>
                </figure>
              ) : null}
            </ProblemDecision>
          ))}
        </div>
      </section>

      <section>
        <Kicker>What I took from it</Kicker>
        <p className={prose}>
          The site is live and takes real orders. The site and the admin share one set of design tokens, so I can
          change a colour, a spacing scale or a whole seasonal section without waiting on a developer.
        </p>
        <div className="mt-8">
          <PullQuote>Design it, ship it, watch what customers do, refine. That loop is what I want to bring to a team.</PullQuote>
        </div>
      </section>
    </CaseStudy>
  );
}
