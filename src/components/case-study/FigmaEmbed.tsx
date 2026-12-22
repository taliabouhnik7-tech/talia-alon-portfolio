"use client";

import { useState } from "react";

/**
 * A Figma prototype or deck. It loads only when asked for: the page stays fast,
 * and nobody is left looking at an empty frame while Figma starts up. A direct
 * link to Figma is always there as well.
 */
export default function FigmaEmbed({
  fileKey,
  fileName,
  nodeId,
  title,
  poster,
  device = "desktop",
}: {
  fileKey: string;
  fileName: string;
  nodeId: string;
  title: string;
  poster?: string;
  /**
   * A phone prototype is scaled to fit whole, in a taller frame, so the phone is never cut off.
   * Slides are fitted whole too, without the phone body Figma adds when the file is set to a phone.
   */
  device?: "desktop" | "mobile" | "slides";
}) {
  const [open, setOpen] = useState(false);
  const dash = nodeId.replace(":", "-");
  const slug = encodeURIComponent(fileName.replace(/\s+/g, "-"));
  const params = `node-id=${dash}&starting-point-node-id=${dash}&scaling=${device === "desktop" ? "scale-down-width" : "scale-down"}&content-scaling=fixed${device === "slides" ? "&device-frame=0" : ""}`;
  const openUrl = `https://www.figma.com/proto/${fileKey}/${slug}?${params}`;
  const embedUrl = `https://embed.figma.com/proto/${fileKey}/${slug}?${params}&embed-host=talia-alon-portfolio&hide-ui=1`;

  return (
    <div className="overflow-hidden rounded-[12px] bg-canvas ring-1 ring-rule">
      <div className={`relative w-full ${device === "mobile" ? "aspect-[3/4] sm:aspect-[4/3]" : "aspect-[4/3] sm:aspect-[16/10]"}`}>
        {open ? (
          <>
            <p aria-hidden className="absolute inset-0 flex items-center justify-center px-6 text-center text-[15px] text-graphite-soft">
              Loading from Figma. If nothing appears, use the Open in Figma link below.
            </p>
            <iframe src={embedUrl} title={title} allowFullScreen className="absolute inset-0 h-full w-full" />
          </>
        ) : (
          <>
            {poster ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top opacity-25" />
            ) : null}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="rounded-full bg-graphite px-5 py-3 text-[15px] font-medium text-frame transition-colors hover:bg-white"
              >
                Load it here
              </button>
              <p className="text-[15px] text-graphite">Interactive, from Figma. Takes a few seconds to load.</p>
            </div>
          </>
        )}
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-rule px-4 py-3 text-[15px]">
        <span className="text-graphite-soft">{title}</span>
        <a href={openUrl} target="_blank" rel="noopener noreferrer" className="shrink-0 font-medium text-accent-strong underline decoration-accent-strong/40 underline-offset-4 hover:decoration-accent-strong">
          Open in Figma
        </a>
      </div>
    </div>
  );
}
