"use client";

import { useEffect, useRef, useState } from "react";

/*
 * The header gets built in front of you. A flock of small cursors flies in,
 * draws a selection box around each part of the header, the way a design tool
 * shows it, and the part appears. Then the flock leaves. It runs once per
 * visit, takes about four seconds, and can be replayed.
 */
const ORDER = ["name", "role", "bio", "place", "actions", "photo"];
const COLORS = ["#5d8eff", "#e8ecf4", "#86abff", "#5fd4c4", "#e8ecf4", "#5d8eff"];
const STEP = 470; // ms between parts
const START = 650;

type Bird = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; seed: number; el: HTMLDivElement };

export default function HeroBuild() {
  const layer = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const host = layer.current?.closest("section");
    const root = layer.current;
    if (!host || !root) return;
    const parts = ORDER.map((k) => host.querySelector<HTMLElement>(`[data-build="${k}"]`)).filter((e): e is HTMLElement => !!e);
    const finish = () => {
      parts.forEach((p) => p.classList.add("is-in"));
      host.classList.remove("hero-build");
      setDone(true);
    };
    const seen = run === 0 && sessionStorage.getItem("hero-built") === "1";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || seen) {
      finish();
      return;
    }

    host.classList.add("hero-build");
    parts.forEach((p) => p.classList.remove("is-in"));
    root.innerHTML = "";
    const W = host.clientWidth;
    const H = host.clientHeight;
    const rectOf = (el: HTMLElement) => {
      const a = el.getBoundingClientRect();
      const b = host.getBoundingClientRect();
      return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
    };
    const rects = parts.map(rectOf);
    const count = W < 640 ? 12 : 20;
    const rnd = (i: number, k: number) => {
      const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
      return v - Math.floor(v);
    };

    const birds: Bird[] = Array.from({ length: count }, (_, i) => {
      const el = document.createElement("div");
      el.style.cssText = "position:absolute;left:0;top:0;width:14px;height:14px;opacity:0;will-change:transform;transition:opacity .4s";
      el.innerHTML = `<svg viewBox="0 0 14 14" width="14" height="14"><path d="M1 1l4.2 11 1.7-4.6L11.5 5.7z" fill="${COLORS[i % COLORS.length]}" stroke="#090c13" stroke-width="0.8" stroke-linejoin="round"/></svg>`;
      root.appendChild(el);
      // enter from beyond the right and top edges, as one loose flock
      const x = W + 40 + rnd(i, 1) * 260;
      const y = -60 + rnd(i, 2) * H * 0.5;
      return { x, y, vx: 0, vy: 0, tx: W * 0.6, ty: H * 0.4, seed: rnd(i, 3) * 100, el };
    });

    const boxes = rects.map((r) => {
      const box = document.createElement("div");
      box.style.cssText = `position:absolute;left:${r.x - 6}px;top:${r.y - 6}px;width:${r.w + 12}px;height:${r.h + 12}px;border:1px solid #5d8eff;border-radius:2px;opacity:0;transform:scale(0.2);transform-origin:0 0;transition:transform .26s cubic-bezier(0.22,1,0.36,1),opacity .2s`;
      const tag = document.createElement("span");
      tag.textContent = `${Math.round(r.w)} × ${Math.round(r.h)}`;
      tag.style.cssText = "position:absolute;left:50%;top:100%;transform:translate(-50%,4px);background:#5d8eff;color:#fff;font-size:10px;line-height:1;padding:3px 5px;border-radius:3px;white-space:nowrap;font-variant-numeric:tabular-nums";
      box.appendChild(tag);
      for (const [l, t] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
        const h = document.createElement("i");
        h.style.cssText = `position:absolute;left:${l * 100}%;top:${t * 100}%;width:6px;height:6px;margin:-3px;background:#fff;border:1px solid #5d8eff`;
        box.appendChild(h);
      }
      root.appendChild(box);
      return box;
    });

    const aim = (k: number) => {
      const r = rects[k];
      birds.forEach((b, i) => {
        if (i < 4) {
          // four take the corners, like hands on the frame
          b.tx = r.x - 6 + (i % 2) * (r.w + 12);
          b.ty = r.y - 6 + Math.floor(i / 2) * (r.h + 12);
        } else {
          b.tx = r.x - 30 + rnd(i, k + 5) * (r.w + 60);
          b.ty = r.y - 26 + rnd(i, k + 9) * (r.h + 52);
        }
      });
    };

    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    at(60, () => birds.forEach((b) => (b.el.style.opacity = "1")));
    rects.forEach((_, k) => {
      const t = START + k * STEP;
      at(t, () => aim(k));
      at(t + 190, () => {
        boxes[k].style.opacity = "1";
        boxes[k].style.transform = "scale(1)";
      });
      at(t + 400, () => parts[k].classList.add("is-in"));
      at(t + 760, () => (boxes[k].style.opacity = "0"));
    });
    const end = START + rects.length * STEP + 350;
    at(end, () =>
      birds.forEach((b, i) => {
        b.tx = W + 80 + rnd(i, 21) * 200;
        b.ty = -80 - rnd(i, 22) * 120;
      }),
    );
    at(end + 500, () => birds.forEach((b) => (b.el.style.opacity = "0")));
    at(end + 1000, () => {
      sessionStorage.setItem("hero-built", "1");
      root.innerHTML = "";
      finish();
    });

    let frame = 0;
    let prev = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - prev) / 1000);
      prev = now;
      for (const b of birds) {
        // a soft spring toward the target, plus a little wander so it reads as a flock
        const wx = Math.sin(now / 420 + b.seed) * 10;
        const wy = Math.cos(now / 360 + b.seed * 1.7) * 8;
        b.vx += ((b.tx + wx - b.x) * 46 - b.vx * 11) * dt;
        b.vy += ((b.ty + wy - b.y) * 46 - b.vy * 11) * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.el.style.transform = `translate(${b.x}px,${b.y}px)`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      root.innerHTML = "";
    };
  }, [run]);

  return (
    <>
      <div ref={layer} aria-hidden className="pointer-events-none absolute inset-0 z-10 overflow-visible" />
      {done ? (
        <button
          type="button"
          onClick={() => {
            setDone(false);
            setRun((n) => n + 1);
          }}
          className="absolute right-5 bottom-3 text-[14px] text-graphite-soft underline decoration-graphite/20 underline-offset-4 hover:text-graphite sm:right-8"
        >
          Replay the build
        </button>
      ) : null}
    </>
  );
}
