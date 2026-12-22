import type { Metadata } from "next";
import CaseStudy from "@/components/case-study/CaseStudy";
import Facts from "@/components/case-study/Facts";
import PersonaCard from "@/components/case-study/PersonaCard";
import ProblemDecision from "@/components/case-study/ProblemDecision";
import TradeOff from "@/components/case-study/TradeOff";
import PullQuote from "@/components/case-study/PullQuote";
import FigmaEmbed from "@/components/case-study/FigmaEmbed";
import Shot from "@/components/case-study/Shot";
import Kicker from "@/components/Kicker";

export const metadata: Metadata = {
  title: "Y, a math learning platform | Talia Alon",
  description:
    "An online math course platform for grades 7 to 12: user flows, course catalogue, lesson page and the full brand.",
};

export default function YPlatformPage() {
  return (
    <CaseStudy
      slug="y-platform"
      meta="Solo, EdTech, UX/UI and branding"
      title="Y"
      subtitle="An online math course platform"
      intro="Recorded math courses for grades 7 to 12, in Hebrew. I designed the flows, the catalogue, the lesson page and the brand."
      cover={{ src: "/images/work/y-platform-cover.png", alt: "The Y platform on a laptop", width: 808, height: 632 }}
    >
      <Facts
        items={[
          { label: "Role", value: "UX, UI and brand identity, solo" },
          { label: "Platform", value: "Desktop web, Hebrew (RTL)" },
          { label: "Tools", value: "Figma" },
          { label: "Tagline", value: "Making math simple and ending the frustration" },
        ]}
      />

      <section>
        <Kicker>Who it is for</Kicker>
        <PersonaCard
          name="Neta"
          meta="12th grade, 3-unit math, a family on a tight budget"
          description="Neta arrives anxious. She has little patience for friction and needs to control her own pace."
        />
      </section>

      <section>
        <Kicker>Key decisions</Kicker>
        <div className="space-y-12">
          <ProblemDecision
            title="Answer “why us” before the big ask"
            problem="An anxious student needs to feel safe before she commits to anything."
            decision="Right under the hero, three plain reasons to choose Y: study anywhere, understand the why, go at your own pace. Each course card then offers a trial lesson, so she can watch one before she buys."
          >
            <Shot
              src="/images/work/y-platform/home.webp"
              alt="The Y home page: hero with the logo and a call to action, then three reasons to choose Y"
              width={1920}
              height={1640}
              caption="Home page, top. The interface is in Hebrew and reads right to left."
            />
          </ProblemDecision>

          <ProblemDecision
            title="Three light steps beat one confusing step"
            problem="A catalogue that shows every grade, level and topic at once is exactly the dense screen Neta gives up on."
            decision="Choosing a course is three small steps, shown in a stepper at the top: grade, then level, then courses. On the last step each topic can be bought on its own for ₪49 a month, or the full course for ₪169 a month. The price is there because good math help has mostly belonged to families who can pay for a private tutor."
          >
            <Shot
              src="/images/work/y-platform/catalogue.webp"
              alt="The course catalogue for 12th grade, 3 units: a three-step stepper, a full-course price, and topic cards with a price and a trial lesson"
              width={1920}
              height={1410}
              caption="Catalogue, step three of three."
            />
          </ProblemDecision>

          <ProblemDecision
            title="Her pace, not the class's"
            problem="One-size-fits-all teaching doesn't fit every student."
            decision="The lesson page keeps the full lesson list beside the video. She can repeat a lesson or skip ahead, and every lesson has its own summary and review questions. All material is open around the clock."
          >
            <Shot
              src="/images/work/y-platform/lesson.webp"
              alt="The lesson page: a video player with the lesson list and overall progress beside it"
              width={1920}
              height={1000}
              caption="Lesson page. Overall progress sits above the list."
            />
          </ProblemDecision>
        </div>
      </section>

      <section>
        <Kicker>A feature I cut</Kicker>
        <TradeOff
          tension="I considered a daily streak for motivation. A streak can motivate, but it also creates pressure and guilt, and for an anxious student a broken streak is one more reason to stay away."
          resolution="Recognition without punishment. The platform remembers where she stopped and shows her overall progress. It never shows a broken streak."
        />
      </section>

      <section>
        <PullQuote>Every decision goes back to one question: who is Neta, and what does she need right now?</PullQuote>
      </section>

      <section>
        <Kicker>Try the prototype</Kicker>
        <FigmaEmbed fileKey="xHbznNo7CmxfWADbqJk9bo" fileName="Y - Math Learning Platform" nodeId="1:2" title="Y prototype" poster="/images/work/y-platform/home.webp" />
      </section>

      <section>
        <Kicker>Brand book and presentation</Kicker>
        <FigmaEmbed fileKey="xHbznNo7CmxfWADbqJk9bo" fileName="Y - Math Learning Platform" nodeId="583:2062" title="Y brand book and presentation" />
      </section>
    </CaseStudy>
  );
}
