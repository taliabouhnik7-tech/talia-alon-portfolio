import type { Metadata } from "next";
import CaseStudy, { prose } from "@/components/case-study/CaseStudy";
import Facts from "@/components/case-study/Facts";
import PullQuote from "@/components/case-study/PullQuote";
import FigmaEmbed from "@/components/case-study/FigmaEmbed";
import Kicker from "@/components/Kicker";
import Shot from "@/components/case-study/Shot";

export const metadata: Metadata = {
  title: "Tangled fan experience | Talia Alon",
  description:
    "A microsite for a charity screening of Tangled, where ticket proceeds and a hair-donation station support cancer patients.",
};

export default function TangledPage() {
  return (
    <CaseStudy
      slug="tangled"
      meta="Team of four, campaign microsite"
      title="Tangled fan experience"
      intro="A microsite for a charity screening of the film. Ticket proceeds and a hair-donation station at the event support cancer patients."
      cover={{ src: "/images/work/tangled-cover.png", alt: "The Tangled fan experience site on a laptop", width: 808, height: 632 }}
    >
      <Facts
        items={[
          { label: "Team", value: "Four people" },
          { label: "Platform", value: "Desktop web" },
          { label: "Tools", value: "Figma" },
          { label: "Process", value: "Research, wireframes, UI, prototype" },
        ]}
      />

      <section>
        <Kicker>Research</Kicker>
        <p className={prose}>
          We rewatched the film and reviewed social content and comparable sites. The audience we identified is
          girls and women with a nostalgic connection to it.
        </p>
      </section>

      <section>
        <Kicker>The decision</Kicker>
        <p className={prose}>
          The film&apos;s central image is hair, and its theme is chasing a dream. That led us to hair donation for
          cancer patients, and we built the whole flow around that one real-world action. Around it sit lighter
          experiences: a karaoke mode, merchandise and an at-home lantern-making kit.
        </p>
        <div className="mt-8">
          <Shot
            src="/images/work/tangled/dream.webp"
            alt="The Make a dream come true section: a lantern-making card and a card about the charity screening and hair donation"
            width={1536}
            height={790}
            caption="Home page, second section. The screening and the donation are introduced before the trailer and the cast."
          />
        </div>
        <div className="mt-10">
          <PullQuote>A nostalgia site with a donate button feels like a transaction. Tied to the braid and the lanterns, giving becomes part of the story.</PullQuote>
        </div>
      </section>

      <section>
        <Kicker>Try the prototype</Kicker>
        <FigmaEmbed fileKey="TpRdmFdcmavII0exeZN0Ao" fileName="Tangled Fan Experience" nodeId="609:808" title="Tangled fan experience prototype" poster="/images/work/tangled/dream.webp" />
      </section>

      <section>
        <Kicker>Presentation</Kicker>
        <FigmaEmbed fileKey="TpRdmFdcmavII0exeZN0Ao" fileName="Tangled Fan Experience" nodeId="811:456" title="Tangled fan experience presentation" />
      </section>
    </CaseStudy>
  );
}
