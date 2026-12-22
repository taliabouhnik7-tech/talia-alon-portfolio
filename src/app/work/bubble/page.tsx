import type { Metadata } from "next";
import CaseStudy, { prose } from "@/components/case-study/CaseStudy";
import Facts from "@/components/case-study/Facts";
import StatGrid from "@/components/case-study/StatGrid";
import TierList from "@/components/case-study/TierList";
import PullQuote from "@/components/case-study/PullQuote";
import ScrollBoard from "@/components/case-study/ScrollBoard";
import FigmaEmbed from "@/components/case-study/FigmaEmbed";
import Kicker from "@/components/Kicker";

export const metadata: Metadata = {
  title: "Bubble | Talia Alon",
  description:
    "A location-based app for getting help from, and meeting, the people around you: survey research, scenarios, feature priorities and a Figma prototype.",
};

const scenarios = [
  "A train passenger who is lost, with no one nearby to ask.",
  "Someone abroad looking for people to share a trip or a villa with.",
  "A woman who has to walk 20 minutes alone at night, and is scared.",
  "Someone who lost their earphones at a train station and hopes a stranger finds them.",
];

export default function BubblePage() {
  return (
    <CaseStudy
      slug="bubble"
      meta="Team of four, mobile app"
      title="Bubble"
      subtitle="Connecting people who are near each other"
      intro="An app for reaching the people physically near you, in Israel or abroad: to ask a question, get a recommendation, meet someone, or get a lost item back to its owner."
      cover={{
        src: "/images/work/bubble-cover.png",
        alt: "Four Bubble screens on phones: map view, list view, proximity chat and profile menu",
        width: 808,
        height: 632,
      }}
    >
      <Facts
        items={[
          { label: "Team", value: "Four people. I worked on screens across the app. One flow that is entirely mine is the intro after sign-up, where the bubble characters show you around." },
          { label: "Platform", value: "Mobile app" },
          { label: "Tools", value: "Figma" },
          { label: "Process", value: "Survey, scenarios, feature priorities, wireframes, UI, prototype" },
        ]}
      />

      <section>
        <Kicker>The problem</Kicker>
        <p className={prose}>
          The people around you can often answer your question, and you have no way to ask them. Which stop is next
          on this train. Where to eat in a town you are visiting for the first time. Who nearby would like to meet.
          Bubble lets people who are physically close help each other, in Israel and abroad.
        </p>
      </section>

      <section>
        <Kicker>What the survey said</Kicker>
        <p className={`mb-8 ${prose}`}>
          We surveyed the target audience. People wanted this to exist, and they trusted other Israelis in
          particular to provide it.
        </p>
        <StatGrid
          stats={[
            { value: "93.9%", label: "wanted a way to get help from, or talk to, people around them" },
            { value: "98.5%", label: "believe other Israelis want to help, even without knowing them" },
            { value: "96.9%", label: "prefer a recommendation from a person over a business describing itself" },
            { value: "89.2%", label: "trust Israelis more when they are abroad" },
          ]}
        />
      </section>

      <section>
        <Kicker>Scenarios we designed for</Kicker>
        <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
          {scenarios.map((scenario) => (
            <li key={scenario} className="border-t border-rule py-5 text-[17px] leading-[1.6] text-graphite-soft">
              {scenario}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <Kicker>What we built first</Kicker>
        <p className={`mb-8 ${prose}`}>
          We ranked every feature by its value to the user, its value to the community and how hard it is to build.
        </p>
        <TierList
          tiers={[
            { label: "High priority", items: ["Map with smart filtering", "Proximity group chat (“the Bubble”)", "User profiles"] },
            { label: "Medium priority", items: ["Lost and found", "Points", "AI escort mode for walking alone"] },
            { label: "Low priority", items: ["Dating", "Coupons", "Games"] },
          ]}
        />
        <div className="mt-10">
          <PullQuote>Trust and locality are the product. Finding and safely reaching nearby people came before anything that was only fun.</PullQuote>
        </div>
      </section>

      <section>
        <Kicker>Try the prototype</Kicker>
        <FigmaEmbed fileKey="jF3JgkJZQszBSHgztRcIAl" fileName="Bubble" nodeId="419:1128" title="Bubble prototype" device="mobile" />
      </section>

      <section>
        <Kicker>Presentation</Kicker>
        {/* The board is served from Talia's own Behance project. In Figma it is clipped to a phone, because the file is set to a phone. */}
        <ScrollBoard
          src="https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/612a94246050713.69c331c2899dc.jpg"
          width={1401}
          height={8635}
          alt="The Bubble presentation board, in Hebrew: pain points and solutions, survey results, personas, feature priorities, scenarios, information architecture, colours and type, and the final screens"
          title="Bubble presentation"
          href="https://www.behance.net/gallery/246050713/Bubble-Social-App-(UXUI-Case-Study)"
          hrefLabel="Open on Behance"
        />
      </section>
    </CaseStudy>
  );
}
