import type { Metadata } from "next";
import CaseStudy, { prose } from "@/components/case-study/CaseStudy";
import Facts from "@/components/case-study/Facts";
import FigmaEmbed from "@/components/case-study/FigmaEmbed";
import ProblemDecision from "@/components/case-study/ProblemDecision";
import Shot from "@/components/case-study/Shot";
import Kicker from "@/components/Kicker";

export const metadata: Metadata = {
  title: "Chef Coach | Talia Alon",
  description:
    "A training dashboard for professional cooks: skill tracking, an AI coach called Luca, and a place to decompress after service.",
};

export default function ChefCoachPage() {
  return (
    <CaseStudy
      slug="chef-coach"
      meta="Solo, AI coaching product"
      title="Chef Coach"
      intro="A training dashboard for professional cooks: skill tracking, an AI coach called Luca, and a place to decompress after service. The screen layout came out of a stakeholder interview."
      cover={{ src: "/images/work/chef-coach-cover.webp", alt: "The Chef Coach dashboard on a desktop screen", width: 1600, height: 1200 }}
    >
      <Facts
        items={[
          { label: "Role", value: "UX and UI, solo" },
          { label: "Platform", value: "Desktop web, English UI" },
          { label: "Tools", value: "Figma" },
          { label: "Research", value: "Three personas, a 13-scenario use case script, a competitor analysis and a stakeholder interview" },
        ]}
      />

      <section>
        <Kicker>The dashboard</Kicker>
        <p className={`mb-8 ${prose}`}>
          One screen, top to bottom: where my skills stand, what to learn next, this week&apos;s challenge, and
          somewhere to let the pressure out.
        </p>
        <Shot
          src="/images/work/chef-coach/dashboard.webp"
          alt="The full Chef Coach dashboard: My Skills, Luca's Picks, Discover, Your Playbook and Off the Pass"
          width={1920}
          height={2370}
          eager
        />
      </section>

      <section>
        <Kicker>Key decisions</Kicker>
        <div className="space-y-12">
          <ProblemDecision
            title="Check-in, not Start a Shift"
            problem="Cooks use the coach off service, not during a shift in the kitchen."
            decision="I renamed the entry point from “Start a Shift” to “Check-in”, so the language matches the moment people open it."
          />
          <ProblemDecision
            title="Mastery, not leaderboards"
            problem="A cook's progress has to be visible over time without turning the kitchen into a ranking."
            decision="Rank comes from mastering skills. Each skill shows its level, the XP to the next one and one suggested next step. There is no leaderboard."
          >
            <Shot
              src="/images/work/chef-coach/skills.webp"
              alt="My Skills: six skill cards with a level, an XP bar and a suggested next lesson, beside Luca's Picks"
              width={1680}
              height={408}
            />
          </ProblemDecision>
          <ProblemDecision
            title="A habit loop, not an addiction loop"
            problem="There was a request for more “addictive” engagement mechanics."
            decision="I kept engagement to habit-building: a short check-in, a coach tone each user picks (supportive or tough), and Off the Pass, a wellbeing zone for pressure."
          >
            <Shot
              src="/images/work/chef-coach/off-the-pass.webp"
              alt="Off the Pass: stories from other chefs about pressure, and a guided breathing session"
              width={1680}
              height={790}
              caption="Off the Pass: other cooks' stories, and a guided breathing session."
            />
          </ProblemDecision>
        </div>
      </section>

      <section>
        <Kicker>Try the prototype</Kicker>
        <FigmaEmbed fileKey="uuDXGI4ppJTTvwjodTGOHx" fileName="Chef Coach" nodeId="197:5143" title="Chef Coach prototype" poster="/images/work/chef-coach/dashboard.webp" />
      </section>
    </CaseStudy>
  );
}
