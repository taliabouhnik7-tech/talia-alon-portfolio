"use client";

import { useEffect, useRef } from "react";
import { POINTS_B64, POINT_COUNT, REGION_CODES } from "@/data/brain3d";

/*
 * One brain, two moments, on ordinary scroll with nothing pinned.
 * 1. In the header it is inside the photo. The first stretch of scroll, or
 *    pointing at the photo, opens a soft dark window in the head and the
 *    brain glows through it.
 * 2. At the Background section it comes together again, whole, in the stage
 *    beside the list, and the region for the step being read lights up.
 * The points are from fsaverage, an average of real MRI scans.
 */
const N = POINT_COUNT;
const CX = 0, CY = -17, CZ = 12; // brain centre, mm
const F = 520;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smooth = (x: number) => x * x * (3 - 2 * x);
const rand = (i: number, k: number) => {
  const v = Math.sin(i * k) * 43758.5453;
  return v - Math.floor(v);
};

export default function AmbientBrain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // geometry, decoded once
    const bin = atob(POINTS_B64);
    const x = new Float32Array(N), y = new Float32Array(N), z = new Float32Array(N);
    const reg = new Uint8Array(N);
    const bri = new Float32Array(N), nx = new Float32Array(N), ny = new Float32Array(N), nz = new Float32Array(N);
    const ox = new Float32Array(N), oy = new Float32Array(N), order = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const o = i * 8;
      x[i] = bin.charCodeAt(o) - 128 - CX;
      y[i] = bin.charCodeAt(o + 1) - 128 - CY;
      z[i] = bin.charCodeAt(o + 2) - 128 - CZ;
      reg[i] = bin.charCodeAt(o + 3);
      bri[i] = bin.charCodeAt(o + 4) / 255;
      nx[i] = (bin.charCodeAt(o + 5) - 128) / 127;
      ny[i] = (bin.charCodeAt(o + 6) - 128) / 127;
      nz[i] = (bin.charCodeAt(o + 7) - 128) / 127;
      // where a point starts before it settles: a soft cloud around the brain's own place
      const a = rand(i, 12.9898) * Math.PI * 2, r = 0.55 + rand(i, 78.233) * 0.75;
      ox[i] = Math.cos(a) * r;
      oy[i] = Math.sin(a) * r * 0.8;
      order[i] = rand(i, 4.1414);
    }

    let w = 0, h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const head = document.querySelector<HTMLElement>("[data-brain-head]");
    const rows = [...document.querySelectorAll<HTMLElement>("[data-brain-region]")];
    // the empty place the brain takes: beside the list on wide screens, above it on small ones
    const pickStage = () =>
      [...document.querySelectorAll<HTMLElement>("[data-brain-stage], [data-brain-stage-mobile]")].find((e) => e.offsetParent !== null) ?? null;
    let stage = pickStage();
    const repick = () => (stage = pickStage());
    window.addEventListener("resize", repick);

    let hover = 0;
    const over = () => (hover = 1);
    const out = () => (hover = 0);
    head?.addEventListener("pointerenter", over);
    head?.addEventListener("pointerleave", out);

    const lit = new Float32Array(REGION_CODES.length);
    const cool: number[][] = Array.from({ length: 10 }, () => []);
    const warm: number[][] = Array.from({ length: 10 }, () => []);
    const px = new Float32Array(N), py = new Float32Array(N);
    let reveal = 0, gather = 0;
    let frame = 0, prev = performance.now();

    const drawBrain = (
      now: number, cx: number, cy: number, size: number, yaw: number, level: number, formed: number, every: number, dot: number, useLit: boolean,
    ) => {
      const pitch = 0.12;
      const ca = Math.cos(yaw), sa = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const unit = size / 190; // the brain is about 190 mm across
      let litMax = 0;
      if (useLit) for (let r = 0; r < lit.length; r++) litMax = Math.max(litMax, lit[r]);
      for (const b of cool) b.length = 0;
      for (const b of warm) b.length = 0;
      for (let i = 0; i < N; i += every) {
        const fi = ease(clamp(formed * 1.5 - order[i] * 0.5));
        if (fi < 0.01) continue;
        const xr = x[i] * ca - y[i] * sa;
        const yr = x[i] * sa + y[i] * ca;
        const d = xr * cp - z[i] * sp;
        const up = z[i] * cp + xr * sp;
        const pf = F / (F + d);
        const bx = cx - yr * unit * pf, by = cy - up * unit * pf;
        // unsettled points breathe a little, so the gathering feels alive rather than mechanical
        const wob = (1 - fi) * size * 0.04;
        const sx = cx + ox[i] * size + Math.sin(now / 900 + i) * wob;
        const sy = cy + oy[i] * size + Math.cos(now / 1100 + i * 1.3) * wob;
        px[i] = sx + (bx - sx) * fi;
        py[i] = sy + (by - sy) * fi;
        const nxr = nx[i] * ca - ny[i] * sa;
        const facing = -(nxr * cp - nz[i] * sp);
        const light = facing > 0 ? 0.16 + 0.84 * Math.pow(facing, 0.8) : 0.05;
        const rim = facing > -0.2 ? Math.pow(1 - Math.abs(facing), 3) * 0.3 : 0;
        const glow = useLit ? lit[reg[i]] : 0;
        let a = level * fi * ((0.3 + 0.7 * bri[i]) * light + rim) * (1 - 0.5 * litMax);
        if (glow > 0.03) a = Math.min(1, a + level * glow * (0.3 + 0.7 * bri[i]) * (facing > 0 ? 1 : 0.2));
        if (a < 0.03) continue;
        (glow > 0.35 ? warm : cool)[Math.min(9, Math.floor(a * 10))].push(i);
      }
      ctx.globalCompositeOperation = "lighter";
      for (let b = 0; b < 10; b++) {
        if (cool[b].length) {
          ctx.fillStyle = `rgba(${b > 4 ? "170,205,255" : "100,150,255"},${(b + 0.5) / 10})`;
          ctx.beginPath();
          for (const i of cool[b]) ctx.rect(px[i] - dot / 2, py[i] - dot / 2, dot, dot);
          ctx.fill();
        }
        if (warm[b].length) {
          const d2 = dot * 1.45;
          ctx.fillStyle = `rgba(215,235,255,${(b + 0.5) / 10})`;
          ctx.beginPath();
          for (const i of warm[b]) ctx.rect(px[i] - d2 / 2, py[i] - d2 / 2, d2, d2);
          ctx.fill();
        }
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const halo = (cx: number, cy: number, r: number, color: string, a: number) => {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, `rgba(${color},${a})`);
      g.addColorStop(0.55, `rgba(${color},${a * 0.55})`);
      g.addColorStop(1, `rgba(${color},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      const k = 1 - Math.exp(-dt * 4.5);
      const sy = window.scrollY;
      ctx.clearRect(0, 0, w, h);

      /* --- 1. inside the photo --- */
      const hr = head?.getBoundingClientRect();
      if (hr && hr.bottom > 0 && hr.width > 0) {
        const hx = hr.left + hr.width * 0.53, hy = hr.top + hr.height * 0.165, hs = hr.width * 0.47;
        // the reveal runs over the whole stretch of scroll before the head slips under the top bar
        const room = Math.max(60, hr.top + sy + hr.height * 0.165 - 96);
        const goal = reduce ? 0 : Math.max(smooth(clamp((sy - 2) / (room * 0.75))), hover);
        reveal += (goal - reveal) * k;
        if (reveal > 0.01) {
          ctx.save();
          ctx.beginPath();
          if (typeof ctx.roundRect === "function") ctx.roundRect(hr.left, hr.top, hr.width, hr.height, 14);
          else ctx.rect(hr.left, hr.top, hr.width, hr.height);
          ctx.clip();
          // the whole photo dims a touch, and a dark window opens where the brain is
          ctx.fillStyle = `rgba(9,12,19,${0.34 * reveal})`;
          ctx.fillRect(hr.left, hr.top, hr.width, hr.height);
          halo(hx, hy, hs * 1.05, "6,9,20", 0.92 * reveal);
          ctx.globalCompositeOperation = "lighter";
          halo(hx, hy, hs * 0.8, "60,110,255", 0.16 * reveal);
          ctx.globalCompositeOperation = "source-over";
          const every = hs < 90 ? 5 : hs < 160 ? 2 : 1;
          drawBrain(now, hx, hy, hs, 0.3 + sy * 0.0012 + (reduce ? 0 : Math.sin(now / 4200) * 0.06), reveal * 1.15, 0.35 + 0.65 * reveal, every, Math.max(0.8, hs / 150), false);
          ctx.restore();
        }
      }

      /* --- 2. beside the Background list --- */
      const sr = stage?.getBoundingClientRect();
      if (sr && sr.top < h * 1.15 && sr.bottom > -h * 0.2) {
        const goal = reduce ? 1 : smooth(clamp((h * 1.02 - sr.top) / (h * 0.62)));
        gather += (goal - gather) * k;
        const cx = sr.left + sr.width / 2, cy = sr.top + sr.height / 2;
        const size = Math.min(sr.width * 0.86, sr.height * 1.02, 470);
        // which step is being read: its region lights up
        let active = -1, best = 1e9;
        for (const row of rows) {
          const r = row.getBoundingClientRect();
          const dist = Math.abs(r.top + r.height / 2 - h * 0.5);
          if (dist < best) {
            best = dist;
            active = REGION_CODES.indexOf(row.dataset.brainRegion as (typeof REGION_CODES)[number]);
          }
        }
        if (best > h * 0.45) active = -1;
        for (let r = 0; r < lit.length; r++) lit[r] += ((r === active ? 1 : 0) - lit[r]) * (1 - Math.exp(-dt * 3));
        ctx.globalCompositeOperation = "lighter";
        halo(cx, cy, size * 0.75, "50,95,230", 0.1 * gather);
        ctx.globalCompositeOperation = "source-over";
        drawBrain(now, cx, cy, size, 0.35 + (reduce ? 0 : Math.sin(now / 5200) * 0.2), 0.95 * gather, gather, 1, w >= 1024 ? 1.5 : 1.25, true);
      } else {
        gather += (0 - gather) * k;
      }

      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!frame) {
        prev = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    start();

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("resize", repick);
      document.removeEventListener("visibilitychange", onVis);
      head?.removeEventListener("pointerenter", over);
      head?.removeEventListener("pointerleave", out);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-20 h-full w-full" />;
}
