/**
 * One real screen from the design file, at its true proportions, with an
 * optional label above (Before / After) and a caption below.
 */
export default function Shot({
  src,
  alt,
  width,
  height,
  label,
  caption,
  eager = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  label?: string;
  caption?: string;
  eager?: boolean;
}) {
  return (
    <figure>
      {label ? <p className="mb-2 text-[15px] font-medium text-graphite">{label}</p> : null}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="block h-auto w-full rounded-[10px] ring-1 ring-rule"
      />
      {caption ? <figcaption className="mt-3 max-w-[70ch] text-[15px] leading-[1.5] text-graphite-soft">{caption}</figcaption> : null}
    </figure>
  );
}
