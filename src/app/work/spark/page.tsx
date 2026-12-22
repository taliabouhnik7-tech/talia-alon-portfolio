import type { Metadata } from "next";
import CaseStudy, { prose } from "@/components/case-study/CaseStudy";
import Facts from "@/components/case-study/Facts";
import Shot from "@/components/case-study/Shot";
import FactGrid from "@/components/case-study/FactGrid";
import FigmaEmbed from "@/components/case-study/FigmaEmbed";
import Kicker from "@/components/Kicker";
import ScreenRow from "@/components/case-study/ScreenRow";
import ProblemDecision from "@/components/case-study/ProblemDecision";

export const metadata: Metadata = {
  title: "SPARK | Talia Alon",
  description: "A short-video learning app with AI-generated lessons, cliffhanger endings and a community of curious people.",
};

export default function SparkPage() {
  return (
    <CaseStudy
      slug="spark"
      meta="Solo concept, mobile app"
      title="SPARK"
      subtitle="Learn like you scroll"
      intro="A short-video app that uses the scrolling habit for learning, and shows where every fact comes from."
      cover={{ src: "/images/work/spark-cover.webp", alt: "SPARK screens: onboarding, discovery, video feed and profile", width: 808, height: 628 }}
    >
      <Facts
        items={[
          { label: "Role", value: "UX and UI, solo" },
          { label: "Platform", value: "Mobile, dark mode" },
          { label: "Tools", value: "Figma, Lovable" },
          { label: "Year", value: "2026" },
        ]}
      />
          <section>
            <p className={prose}>
              People already spend hours a day in short-video feeds. SPARK uses the same habit for learning:
              short videos with AI-generated lessons, cliffhanger endings that make you tap &ldquo;next&rdquo;, and
              a community of curious people to learn with.
            </p>
          </section>

          <section>
            <Kicker>The flow</Kicker>
            <p className={`mb-8 ${prose}`}>
              From the first screen to your own profile, in the order a new user
              meets them.
            </p>
            <ScreenRow
              screens={[
                { src: "/images/work/spark/welcome.webp", alt: "SPARK welcome screen: Learn like you scroll", caption: "Welcome. One promise and one main action." },
                { src: "/images/work/spark/signup.webp", alt: "SPARK sign-up screen with name, email and password", caption: "Sign up. Three fields, nothing else." },
                { src: "/images/work/spark/feed.webp", alt: "SPARK video feed with a science video and action buttons", caption: "Feed. Full-screen video, the question as the caption." },
                { src: "/images/work/spark/explore.webp", alt: "SPARK explore screen with search, trending topics and topic cards", caption: "Explore. Search, trending topics, and cards that ask a question." },
                { src: "/images/work/spark/profile.webp", alt: "SPARK profile with interests, videos and replies", caption: "Profile. Interests you can edit, your videos and replies." },
              ]}
            />
          </section>

          <section>
            <Kicker>Key decisions</Kicker>
            <div className="space-y-10">
              <ProblemDecision
                title="A question, not a title"
                problem="A topic name like “Astronomy” gives no reason to stop scrolling."
                decision="Every video and card leads with a question: “Is the moon actually bigger near the horizon?”, “Why is the sky actually blue?”. Curiosity does the work a thumbnail usually does."
              />
              <ProblemDecision
                title="Showing where the facts come from"
                problem="The lessons are AI-generated, so users need a way to check them."
                decision="A shield icon on every video opens a Sources sheet that links to the original references, such as NASA Science, Sky & Telescope and the American Psychological Association."
              />
              <ProblemDecision
                title="Familiar gestures, a new purpose"
                problem="A new learning app has to be learned before it can teach anything."
                decision="The feed borrows patterns people already know from short-video apps: vertical swipe, like, comment, save and share on the right edge, and a four-tab bar at the bottom."
              />
            </div>
          </section>

          <section>
            <Kicker>Trust built in</Kicker>
            <div className="grid items-center gap-8 sm:grid-cols-[1fr_1.1fr]">
              <Shot
                src="/images/work/spark/sources.webp"
                alt="The Sources sheet listing NASA Science, Sky & Telescope and the American Psychological Association"
                width={804}
                height={376}
              />
              <p className={prose}>
                The Sources sheet slides up over the video, so checking a fact
                never means leaving the lesson. Each source opens in one tap.
              </p>
            </div>
          </section>

          <section>
            <Kicker>Design system</Kicker>
            <FactGrid
              facts={[
                { label: "Dark mode", description: "Near-black surfaces so the videos carry the colour, with one bright teal accent for what is active." },
                { label: "States", description: "Every icon and chip has a default and an active state, built as Figma component variants." },
                { label: "Category labels", description: "A small label on each video and card (Science, Physics, Psychology) tells you the subject at a glance." },
              ]}
            />
          </section>

          <section>
            <Kicker>Try the prototype</Kicker>
            <FigmaEmbed fileKey="Q9MFFJCJAWS7Cco8mSn6l0" fileName="SPARK" nodeId="23:885" title="SPARK prototype" poster="/images/work/spark/feed.webp" />
          </section>
    </CaseStudy>
  );
}
