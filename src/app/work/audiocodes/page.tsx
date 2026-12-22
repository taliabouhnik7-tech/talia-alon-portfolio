import type { Metadata } from "next";
import CaseStudy, { prose } from "@/components/case-study/CaseStudy";
import Facts from "@/components/case-study/Facts";
import FigmaEmbed from "@/components/case-study/FigmaEmbed";
import Kicker from "@/components/Kicker";
import Shot from "@/components/case-study/Shot";
import StatGrid from "@/components/case-study/StatGrid";

export const metadata: Metadata = {
  title: "AudioCodes Meeting Insights | Talia Alon",
  description:
    "A redesign of the main screen of AudioCodes Meeting Insights, based on interviews with two people who build the product.",
};

export default function AudioCodesPage() {
  return (
    <CaseStudy
      slug="audiocodes"
      meta="Solo, enterprise SaaS redesign"
      title="AudioCodes Meeting Insights"
      intro="A redesign of the main screen of an existing product. I interviewed two people who build it, its UI lead and a frontend developer, and redesigned the Summary and Transcription views."
      cover={{ src: "/images/work/audiocodes-cover.webp", alt: "The redesigned Meeting Insights screen on a laptop", width: 1600, height: 1200 }}
    >
      <Facts
        items={[
          { label: "Role", value: "Research through UI, solo" },
          { label: "Scope", value: "Summary and Transcription views" },
          { label: "Platform", value: "Enterprise desktop web app, English UI" },
          { label: "Tools", value: "Figma" },
        ]}
      />

      <section>
        <Kicker>The problem</Kicker>
        <p className={prose}>
          Meeting Insights records a meeting and gives you its summary and transcript. On the original screen the
          header alone holds about twenty controls, two rows of tabs sit above the content, and a large AI warning pushes the
          summary down the page.
        </p>
        <div className="mt-8">
          <StatGrid
            stats={[
              { value: "About 20 to 4", label: "Controls in the screen header, before and after" },
              { value: "2", label: "Views redesigned: Summary and Transcription" },
            ]}
          />
        </div>
      </section>

      <section>
        <Kicker>Summary view</Kicker>
        <p className={`mb-8 ${prose}`}>
          After: one row of three tabs, a search field for the summary, and two clear panes, the meeting on the left
          and its content on the right. The AI warning becomes one line under the assistant.
        </p>
        <div className="space-y-8">
          <Shot label="Before" src="/images/work/audiocodes/summary-before.webp" alt="The original Meeting Insights screen, Summary tab: a crowded header, two rows of tabs and a large AI warning above the summary" width={1498} height={734} caption="The product as it was." />
          <Shot label="After" src="/images/work/audiocodes/summary-after.webp" alt="The redesigned Summary view with two panes, three tabs and a search field" width={1440} height={900} />
        </div>
      </section>

      <section>
        <Kicker>Transcription view</Kicker>
        <p className={`mb-8 ${prose}`}>
          Before, the transcript ran in a narrow column and the speaker filter sat in the header, far from the text
          it filters. After, search runs the full width, the speaker filter sits directly above the transcript with
          a Reset, and each line of speech has more room.
        </p>
        <div className="space-y-8">
          <Shot label="Before" src="/images/work/audiocodes/transcription-before.webp" alt="The original Transcription tab: a narrow transcript column, with the speaker filter up in the header" width={1498} height={736} caption="The product as it was." />
          <Shot label="After" src="/images/work/audiocodes/transcription-after.webp" alt="The redesigned Transcription view: full-width search, speaker filter above the transcript" width={1440} height={900} />
        </div>
      </section>

      <section>
        <Kicker>Try the prototype</Kicker>
        <FigmaEmbed fileKey="sSPEp6OTLlFkzOQc11lA2k" fileName="AudioCodes Meeting Insights" nodeId="113:6415" title="Meeting Insights prototype" poster="/images/work/audiocodes/summary-after.webp" />
      </section>
    </CaseStudy>
  );
}
