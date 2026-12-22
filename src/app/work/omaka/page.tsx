import type { Metadata } from "next";
import CaseStudy, { prose } from "@/components/case-study/CaseStudy";
import Facts from "@/components/case-study/Facts";
import SlideStack from "@/components/case-study/SlideStack";
import FactGrid from "@/components/case-study/FactGrid";
import Kicker from "@/components/Kicker";

export const metadata: Metadata = {
  title: "OMAKA brand book | Talia Alon",
  description: "Brand identity and brand book for Omaka, a sushi brand: logo, typography and colour rules.",
};

// Full-resolution pages (1400 x 788), captured losslessly from the Behance originals.
const slide = (k: number) => `/images/work/omaka/slide-${String(k).padStart(2, "0")}.webp`;

export default function OmakaPage() {
  return (
    <CaseStudy
      slug="omaka"
      meta="Solo, brand identity"
      title="OMAKA"
      subtitle="Brand book for a sushi brand"
      intro="I designed the identity for Omaka, a sushi brand, and wrote the brand book that keeps it consistent wherever it appears."
      cover={{ src: slide(2), alt: "The Omaka logo: two white rings forming a fish, above the name in red", width: 1400, height: 788 }}
    >
      <Facts
        items={[
          { label: "Role", value: "Brand identity, solo" },
          { label: "Deliverable", value: "Brand book, 13 pages" },
          { label: "Tools", value: "Illustrator, Photoshop" },
          { label: "Year", value: "2026" },
        ]}
      />
          <section>
            <Kicker>What&apos;s in the brand book</Kicker>
            <FactGrid
              facts={[
                { label: "Logo", description: "Two rings that overlap to form a fish, simple enough to work as an icon on its own." },
                { label: "Typography", description: "Comfortaa, a rounded typeface, for the logo and across the brand." },
                { label: "Colour", description: "Black, white and a single strong red, so the name stands out wherever it sits." },
                { label: "Applications", description: "Business cards, signage, posters, a billboard, social posts and stories, and branded chopsticks." },
              ]}
            />
          </section>

          <section>
            <Kicker>The brand book</Kicker>
            <p className={`mb-8 ${prose}`}>All 13 pages, in order.</p>
            <SlideStack
              slides={[
                "Cover",
                "Primary logo",
                "Logo versions: colour, outline and white",
                "Typography: Comfortaa for the logo and the brand",
                "Brand colours: white, red and black",
                "Business cards",
                "Roll-up banner: one bite, endless joy",
                "Instagram post",
                "Poster for new club members",
                "Instagram story",
                "Billboard: Roll into Love",
                "Branded chopsticks",
                "Thank you",
              ].map((alt, k) => ({ src: slide(k + 1), alt }))}
            />
          </section>
    </CaseStudy>
  );
}
