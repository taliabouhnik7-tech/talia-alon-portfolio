/**
 * A long presentation board shown at full width inside a frame the reader scrolls,
 * the same size as the Figma embeds on the other case studies.
 */
export default function ScrollBoard({
  src,
  width,
  height,
  alt,
  title,
  href,
  hrefLabel,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  href: string;
  hrefLabel: string;
}) {
  return (
    <div className="overflow-hidden rounded-[12px] bg-canvas ring-1 ring-rule">
      <div
        data-lenis-prevent
        tabIndex={0}
        role="region"
        aria-label={`${title}. Scroll to read it.`}
        className="aspect-[4/3] w-full overflow-y-auto overscroll-contain bg-white sm:aspect-[16/10]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async" className="block h-auto w-full" />
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-rule px-4 py-3 text-[15px]">
        <span className="text-graphite-soft">{title}</span>
        <a href={href} target="_blank" rel="noopener noreferrer" className="shrink-0 font-medium text-accent-strong underline decoration-accent-strong/40 underline-offset-4 hover:decoration-accent-strong">
          {hrefLabel}
        </a>
      </div>
    </div>
  );
}
