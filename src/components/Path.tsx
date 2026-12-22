/*
 * Background, as a plain list. The brain that has been gathering behind the
 * page arrives here whole and takes the empty stage beside the list.
 */
const steps = [
  {
    where: "Ben Gurion University, 2021 to 2024",
    region: "frontal",
    lights: "Decisions and planning",
    title: "B.Sc. in Cognitive & Brain Sciences, minor in math",
    gives: "Fewer choices per screen, a clear visual hierarchy, and decisions backed by evidence rather than taste.",
  },
  {
    where: "STEM instruction and private tutoring, 2020 to 2025",
    region: "temporal",
    lights: "Language and memory",
    title: "Teaching math and science",
    gives: "The habit I bring to user research: listen longer, find the real question, then design.",
  },
  {
    where: "HackerU, 2025 to 2026",
    region: "parietal",
    lights: "Spatial attention",
    title: "UX/UI design program",
    gives: "A full process on solo and team projects, so nothing gets designed before it is understood.",
  },
  {
    where: "Udemy, 2026",
    region: "cerebellum",
    lights: "Skill, learned through practice",
    title: "Advanced Figma",
    gives: "Organised files a developer can build from, not just screens that look right.",
  },
  {
    where: "Talia Alon Bakery",
    region: "occipital",
    lights: "Vision",
    title: "Designed and launched my own product",
    gives: "Shipping my own design showed me which decisions hold up once real customers use them.",
  },
  {
    where: "Ariel University, since September 2026",
    region: "temporal",
    lights: "Language and memory",
    title: "Marketing communications coordinator",
    gives: "Daily practice in writing for a real audience and working with many people across an organisation.",
  },
];

export default function Path() {
  return (
    <section id="about" className="relative z-10 scroll-mt-16 border-t border-rule">
      <div className="mx-auto grid max-w-[1200px] gap-x-16 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <h2 className="text-[40px] leading-none font-semibold tracking-[-0.03em] text-graphite sm:text-[56px]">Background</h2>
          <p className="mt-4 max-w-[52ch] text-lg leading-[1.6] text-graphite-soft">
            I came to design through cognitive science and teaching. Here is that path, and what each step gives the
            products I design.
          </p>

          {/* On small screens the brain takes its place here, above the list. */}
          <div
            data-brain-stage-mobile
            className="sticky top-16 z-[5] -mx-5 mt-6 h-[34vh] border-b border-rule bg-frame/92 backdrop-blur-md sm:-mx-8 lg:hidden"
          />

          <ol className="mt-4 lg:mt-12">
            {steps.map((s, i) => (
              <li key={s.title} data-brain-region={s.region} className="grid grid-cols-[2.25rem_1fr] border-t border-rule py-6 first:border-t-0 lg:first:border-t">
                <span className="pt-0.5 text-[15px] tabular-nums text-select">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="text-[15px] text-graphite-soft">{s.where}</p>
                  
                  <h3 className="mt-1 text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] text-graphite">{s.title}</h3>
                  <p className="mt-2 max-w-[48ch] text-[16px] leading-[1.55] text-graphite-soft">{s.gives}</p>
                  <p className="mt-2 text-[14px] text-accent-strong">{s.lights}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-rule pt-8">
            <a
              href="mailto:taliabouhnik7@gmail.com"
              className="rounded-full bg-graphite px-6 py-3 text-[15px] font-medium text-frame transition-colors hover:bg-white"
            >
              Email me
            </a>
            <a
              href="#work"
              className="rounded-full border border-graphite/25 px-6 py-3 text-[15px] font-medium text-graphite transition-colors hover:border-graphite"
            >
              Back to my work
            </a>
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-24 flex h-[calc(100vh-8rem)] flex-col">
            <div data-brain-stage className="min-h-0 flex-1" />
            <p className="mx-auto max-w-[46ch] pb-2 text-center text-[13px] leading-[1.5] text-graphite-soft">
              Points from fsaverage, an average of real MRI brain scans. A simplified map: each lobe leads certain functions, but thinking uses many regions together.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
