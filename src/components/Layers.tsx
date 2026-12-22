"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/*
 * One real screen, taken apart into four layers. The block pins while the
 * reader scrolls, and each stretch of scroll adds a layer: structure, then
 * hierarchy in grey, then colour, then one decision up close.
 */
const steps = [
  {
    name: "Structure",
    text: "Where things go, before any colour: navigation on the side, skills first, suggestions beside them.",
  },
  {
    name: "Hierarchy",
    text: "In grey, the page still has to read. Each skill card has one bar and one next step.",
  },
  {
    name: "Colour",
    text: "One red, kept for progress and for the next action. Everything else stays neutral.",
  },
  {
    name: "Decision",
    text: "Rank comes from mastering skills. Each card shows the level, the XP to the next one and one suggested step. No leaderboard.",
  },
];

// Blocks of the wireframe, in the screen's own 1920 x 1080 space: [x, y, w, h, radius].
type B = [number, number, number, number, number];
const side: B[] = [[24, 24, 190, 30, 6], ...[101, 153, 206, 258, 310, 363].map((y) => [24, y, 192, 42, 8] as B)];
const top: B[] = [[720, 18, 720, 44, 22], [1525, 22, 235, 34, 6], [1795, 22, 34, 34, 17], [1850, 22, 34, 34, 17]];
const cards: B[] = [234, 396].flatMap((y) => [280, 653, 1024].map((x) => [x, y, 355, 145, 10] as B));
const picks: B[] = [275, 357, 439].map((y) => [1446, y, 364, 74, 14] as B);
const chips: B[] = [[280, 126], [443, 93], [549, 111], [672, 127], [813, 139]].map(([x, w]) => [x, 654, w, 36, 18] as B);
const thumbs: B[] = [280, 686, 1093, 1498].map((x) => [x, 722, 382, 200, 10] as B);

function Wire() {
  const fill = "#e4e4e7";
  const line = "#a1a1aa";
  const solid = (b: B, k: string) => <rect key={k} x={b[0]} y={b[1]} width={b[2]} height={b[3]} rx={b[4]} fill={fill} />;
  const outline = (b: B, k: string) => (
    <rect key={k} x={b[0]} y={b[1]} width={b[2]} height={b[3]} rx={b[4]} fill="none" stroke={line} strokeWidth={2} strokeDasharray="8 6" />
  );
  return (
    <svg viewBox="0 0 1920 1080" className="h-full w-full" aria-hidden>
      <rect width="1920" height="1080" fill="#fafafa" />
      {side.map((b, i) => solid(b, `s${i}`))}
      {top.map((b, i) => solid(b, `t${i}`))}
      {solid([280, 80, 1310, 66, 33], "hello")}
      {solid([1671, 86, 209, 55, 27], "cta")}
      {solid([280, 172, 150, 36, 6], "h1")}
      {cards.map((b, i) => (
        <g key={`c${i}`}>
          {outline(b, `co${i}`)}
          <circle cx={b[0] + 36} cy={b[1] + 36} r={20} fill={fill} />
          <rect x={b[0] + 68} y={b[1] + 22} width={140} height={14} rx={4} fill={fill} />
          <rect x={b[0] + 16} y={b[1] + 70} width={b[2] - 32} height={6} rx={3} fill={line} />
          <rect x={b[0] + 16} y={b[1] + 106} width={200} height={14} rx={4} fill={fill} />
        </g>
      ))}
      {outline([1421, 170, 413, 371, 14], "picks")}
      {picks.map((b, i) => solid(b, `p${i}`))}
      {solid([280, 585, 145, 34, 6], "h2")}
      {chips.map((b, i) => solid(b, `ch${i}`))}
      {thumbs.map((b, i) => (
        <g key={`th${i}`}>
          {solid(b, `tb${i}`)}
          <line x1={b[0]} y1={b[1]} x2={b[0] + b[2]} y2={b[1] + b[3]} stroke={line} strokeWidth={2} />
          <line x1={b[0] + b[2]} y1={b[1]} x2={b[0]} y2={b[1] + b[3]} stroke={line} strokeWidth={2} />
          <rect x={b[0]} y={936} width={200} height={18} rx={4} fill={fill} />
        </g>
      ))}
    </svg>
  );
}

export default function Layers() {
  const wrap = useRef<HTMLDivElement>(null);
  const [scrollStep, setStep] = useState(0);
  // People who ask for less motion get the finished screen and all four notes, with no pinning.
  const still = useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia("(prefers-reduced-motion: reduce)");
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  const step = still ? 2 : scrollStep;

  useEffect(() => {
    if (still) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.max(0, Math.min(0.999, -r.top / span)) : 0;
      setStep(Math.floor(p * steps.length));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [still]);

  const zoom = step === 3;
  return (
    <section aria-labelledby="layers-title" className="border-t border-rule">
      <div ref={wrap} className={still ? "" : "h-[340vh]"}>
        <div className={`${still ? "" : "sticky top-16 h-[calc(100vh-4rem)]"} flex flex-col justify-center`}>
          <div className="mx-auto w-full max-w-[1200px] px-5 py-8 sm:px-8">
            <h2 id="layers-title" className="text-[28px] leading-tight font-semibold tracking-[-0.025em] text-graphite sm:text-[40px]">
              One screen, in four layers
            </h2>
            <p className="mt-2 max-w-[56ch] text-[16px] leading-[1.55] text-graphite-soft sm:text-[18px]">
              The Chef Coach dashboard, taken apart. Keep scrolling.
            </p>

            <div className="mt-6 grid items-center gap-6 lg:mt-10 lg:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)] lg:gap-12">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[12px] bg-[#fafafa] ring-1 ring-rule">
                <div
                  className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transformOrigin: "17% 25%", transform: zoom ? "scale(2.3)" : "scale(1)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/work/chef-coach/dashboard-top.webp"
                    alt="The Chef Coach dashboard: skills, the coach's picks and recommended lessons"
                    width={1920}
                    height={1080}
                    className="absolute inset-0 h-full w-full transition-[filter] duration-700"
                    style={{ filter: step === 1 ? "grayscale(1)" : "none" }}
                  />
                  <div className={`absolute inset-0 transition-opacity duration-700 ${step === 0 ? "opacity-100" : "opacity-0"}`}>
                    <Wire />
                  </div>
                  <div
                    aria-hidden
                    className={`absolute rounded-[0.5%] ring-2 ring-select transition-opacity duration-500 ${zoom ? "opacity-100 delay-500" : "opacity-0"}`}
                    style={{ left: "14.4%", top: "21.3%", width: "19%", height: "14.2%" }}
                  />
                </div>
              </div>

              <ol className="grid min-h-[136px] content-start gap-1 lg:min-h-0">
                {steps.map((s, i) => {
                  const on = still || i === step;
                  return (
                    <li
                      key={s.name}
                      aria-current={!still && i === step ? "step" : undefined}
                      className={`border-l-2 py-2 pl-4 transition-colors duration-300 lg:py-3 ${
                        on ? "border-select" : "hidden border-rule lg:block"
                      }`}
                    >
                      <p className={`text-[17px] font-semibold tracking-[-0.01em] lg:text-[20px] ${on ? "text-graphite" : "text-graphite-soft"}`}>
                        <span className="mr-2 tabular-nums text-graphite-soft">{i + 1}</span>
                        {s.name}
                      </p>
                      <p className={`mt-1 max-w-[44ch] text-[15px] leading-[1.5] text-graphite-soft lg:text-[16px] ${on ? "" : "lg:hidden"}`}>
                        {s.text}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>

            <p className="mt-6 text-[15px] lg:mt-8">
              <Link href="/work/chef-coach" className="text-graphite underline decoration-graphite/30 underline-offset-4 hover:decoration-select">
                Read the Chef Coach case study
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
