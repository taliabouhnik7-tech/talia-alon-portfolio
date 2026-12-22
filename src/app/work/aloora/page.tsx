import type { Metadata } from "next";
import CaseStudy from "@/components/case-study/CaseStudy";
import Facts from "@/components/case-study/Facts";
import PersonaCard from "@/components/case-study/PersonaCard";
import ProblemDecision from "@/components/case-study/ProblemDecision";
import PullQuote from "@/components/case-study/PullQuote";
import FigmaEmbed from "@/components/case-study/FigmaEmbed";
import Kicker from "@/components/Kicker";
import Shot from "@/components/case-study/Shot";

export const metadata: Metadata = {
  title: "ALOORA | Talia Alon",
  description: "A jewelry shop for web and mobile, designed around the doubts people have when buying diamonds online.",
};

export default function AlooraPage() {
  return (
    <CaseStudy
      slug="aloora"
      meta="Team of four, e-commerce for web and mobile"
      title="ALOORA"
      subtitle="A jewelry shop for web and mobile"
      intro="Buying a diamond online means paying a lot for something you haven't seen. We designed the shop around the three doubts that stop that purchase."
      cover={{ src: "/images/work/aloora-cover.png", alt: "The ALOORA shop on a phone held in a hand", width: 808, height: 632 }}
    >
      <Facts
        items={[
          { label: "Team", value: "Four people. We split the screens between us, and I also built the presentation." },
          { label: "Platform", value: "Desktop and mobile web" },
          { label: "Tools", value: "Figma" },
          { label: "Process", value: "Persona, wireframes, UI for both sizes, prototype" },
        ]}
      />

      <section>
        <Kicker>Who it is for</Kicker>
        <PersonaCard
          name="Maya"
          meta="34, product manager, Tel Aviv"
          description="Maya likes to research and compare diamonds online, without a salesperson pushing. She is anxious about buying something expensive she hasn't seen."
        />
      </section>

      <section>
        <Kicker>Key decisions</Kicker>
        <div className="space-y-10">
          <ProblemDecision
            title="“Is it real?”"
            problem="High-value purchases online come with a trust gap, here sharpened by the question of lab-grown versus natural stones."
            decision="International certification badges (GIA and IGI) sit directly on the home page, for instant credibility."
          />
          <ProblemDecision
            title="“Will it suit me?”"
            problem="Scale and proportion are hard to judge on a screen."
            decision="Photography on real models, so a shopper sees how a piece sits on the body and how big it is, not only an isolated product shot."
          >
            <Shot
              src="/images/work/aloora/collections.webp"
              alt="The Our Collections section of the ALOORA home page: four collections, each shown on a model"
              width={1536}
              height={570}
              caption="Home page, collections. Captured from the Figma prototype."
            />
          </ProblemDecision>
          <ProblemDecision
            title="Luxury that doesn’t look like a sale"
            problem="Cluttered pages full of sale banners make jewelry feel cheap."
            decision="An editorial layout with full-width imagery, closer to a magazine than to a typical storefront."
          />
        </div>
      </section>

      <section>
        <PullQuote>Each decision answers one moment where Maya would hesitate, then leave.</PullQuote>
      </section>

      <section>
        <Kicker>Try the prototype</Kicker>
        {/* Start nodes are the file's own "Web UI" and "Mobile UI" prototype flows. */}
        <div className="space-y-8">
          <FigmaEmbed fileKey="IRFsINNlcfcSURNApbJEKT" fileName="ALOORA" nodeId="1634:1357" title="ALOORA on desktop" poster="/images/work/aloora/collections.webp" />
          <FigmaEmbed fileKey="IRFsINNlcfcSURNApbJEKT" fileName="ALOORA" nodeId="1205:2099" title="ALOORA on mobile" device="mobile" />
        </div>
      </section>

      <section>
        <Kicker>Presentation</Kicker>
        <FigmaEmbed fileKey="IRFsINNlcfcSURNApbJEKT" fileName="ALOORA" nodeId="1904:993" title="ALOORA presentation" />
      </section>
    </CaseStudy>
  );
}
