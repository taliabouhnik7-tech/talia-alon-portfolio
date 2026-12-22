"use client";

import { useEffect, useRef } from "react";
import { POINTS_B64, POINT_COUNT, REGION_CODES } from "@/data/brain3d";

/*
 * One brain, three moments, all on ordinary scroll with nothing pinned.
 * 1. In the header it is inside the photo: the first bit of scroll (or pointing
 *    at the photo) shows it in the head.
 * 2. As the header leaves, it comes apart into loose points that keep to the
 *    side margins, clear of the work.
 * 3. At the Background section the points gather again into a whole brain in
 *    the empty stage beside the list, and the region for the step being read
 *    lights up.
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
    const sx0 = new Float32Array(N), sy0 = new Float32Array(N), order = new Float32Array(N);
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
      // where the point waits before it is called in: anywhere on the screen, in 0..1
      sx0[i] = rand(i, 12.9898);
      sy0[i] = rand(i, 78.233);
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

    // the empty place the brain docks into: beside the list on wide screens, above it on small ones
    const pickStage = () =>
      [...document.querySelectorAll<HTMLElement>("[data-brain-stage], [data-brain-stage-mobile]")].find((e) => e.offsetParent !== null) ?? null;
    let stage = pickStage();
    const repick = () => (stage = pickStage());
    window.addEventListener("resize", repick);
    const buckets: number[][] = Array.from({ length: 10 }, () => []);
    const px = new Float32Array(N), py = new Float32Array(N);
    const head = document.querySelector<HTMLElement>("[data-brain-head]");
    const rows = [...document.querySelectorAll<HTMLElement>("[data-brain-region]")];
    const lit = new Float32Array(REGION_CODES.length);
    const hot: number[][] = Array.from({ length: 10 }, () => []);
    let form = 1, dock = 0, cx = 0, cy = 0, size = 0, reveal = 0, hover = 0;
    // pointing at the photo, or tapping it, shows the brain too
    const over = () => (hover = 1);
    const out = () => (hover = 0);
    const tap = () => (hover = hover ? 0 : 1);
    head?.addEventListener("pointerenter", over);
    head?.addEventListener("pointerleave", out);
    head?.addEventListener("touchstart", tap, { passive: true });
    let frame = 0, prev = performance.now(), first = true;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      const k = first ? 1 : 1 - Math.exp(-dt * 5);

      const sy = window.scrollY;
      const sr = stage?.getBoundingClientRect();
      const hr = head?.getBoundingClientRect();
      const wide = w >= 1024;

      // 1. In the photo: the first stretch of scroll shows the brain inside the head.
      const goalReveal = reduce ? 0 : Math.max(smooth(clamp((sy - 4) / 70)), hover);
      reveal += (goalReveal - reveal) * k;
      // 2. Leaving: as the header scrolls away the brain lets go and becomes loose points.
      const leave = reduce ? 1 : smooth(clamp((sy - h * 0.34) / (h * 0.3)));
      // 3. Arriving: the points gather again on the way to the Background section.
      const stageTop = sr ? sr.top + sy : document.documentElement.scrollHeight;
      const startGather = stageTop - h * 2.2;
      const arrive = reduce ? 1 : smooth(clamp((sy - startGather) / Math.max(1, stageTop - h * 0.7 - startGather)));
      const goalForm = Math.max(1 - leave, arrive);
      form += (goalForm - form) * k;
      const atHead = arrive > 0.001 ? 0 : 1;

      const seen = sr ? clamp((Math.min(sr.bottom, h) - Math.max(sr.top, 0)) / Math.min(sr.height, h)) : 0;
      dock += (smooth(seen) - dock) * k;

      // where the brain sits: over the head in the photo, or in the stage beside the list
      let gx: number, gy: number, gs: number;
      if (atHead && hr) {
        gx = hr.left + hr.width * 0.53;
        gy = hr.top + hr.height * 0.165;
        gs = hr.width * 0.5;
      } else if (sr) {
        gx = sr.left + sr.width / 2;
        gy = sr.top + sr.height / 2;
        gs = Math.min(sr.width, sr.height, 520) * 0.74;
      } else {
        gx = w * 0.5;
        gy = h * 0.5;
        gs = 300;
      }
      // the photo and the stage move with the page, so follow them exactly; only the hand-over is eased
      const follow = first || (atHead ? leave < 0.02 : arrive > 0.98) ? 1 : k;
      cx += (gx - cx) * follow;
      cy += (gy - cy) * follow;
      size += (gs - size) * follow;
      first = false;

      // which step of the list is being read: its region lights up
      let active = -1;
      if (dock > 0.2) {
        let best = 1e9;
        for (const row of rows) {
          const r = row.getBoundingClientRect();
          const dist = Math.abs(r.top + r.height / 2 - h * 0.46);
          if (dist < best) {
            best = dist;
            active = REGION_CODES.indexOf(row.dataset.brainRegion as (typeof REGION_CODES)[number]);
          }
        }
      }
      let litMax = 0;
      for (let r = 0; r < lit.length; r++) {
        lit[r] += ((r === active ? 1 : 0) - lit[r]) * k;
        litMax = Math.max(litMax, lit[r]);
      }

      const yaw = 0.35 + (reduce ? 0 : Math.sin(now / 5200) * 0.16) * dock + (1 - form) * 0.9;
      const pitch = 0.12;
      const ca = Math.cos(yaw), sa = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const unit = size / 190; // the brain is about 190 mm across
      // quiet behind the content, bright only once it has a place of its own
      const level = atHead ? reveal * 0.95 * Math.min(1, 0.25 + size / 190) : 0.2 + 0.14 * form + 0.66 * dock;
      const dot = atHead ? Math.max(0.7, size / 150) : Math.max(1, (wide ? 1.25 : 1.1) * (0.8 + 0.5 * dock));
      const gutter = Math.max(18, (w - 1200) / 2 + 22);
      // the waiting points drift slowly upward as the page moves, like dust in a beam
      const drift = window.scrollY * 0.35 + (reduce ? 0 : now / 60);

      ctx.clearRect(0, 0, w, h);
      // the photo darkens a little as the brain shows through it
      if (atHead && hr && reveal > 0.01 && hr.bottom > 0) {
        ctx.fillStyle = `rgba(9,12,19,${0.5 * reveal * (1 - leave)})`;
        ctx.beginPath();
        if (typeof ctx.roundRect === "function") ctx.roundRect(hr.left, hr.top, hr.width, hr.height, 14);
        else ctx.rect(hr.left, hr.top, hr.width, hr.height);
        ctx.fill();
      }
      for (const b of buckets) b.length = 0;
      for (const b of hot) b.length = 0;
      for (let i = 0; i < N; i++) {
        const fi = ease(clamp(form * 1.6 - order[i] * 0.6));
        // points still waiting are thinned out, so the top of the page stays calm
        if (fi < 0.02 && order[i] > 0.3) continue;
        const xr = x[i] * ca - y[i] * sa;
        const yr = x[i] * sa + y[i] * ca;
        const d = xr * cp - z[i] * sp;
        const up = z[i] * cp + xr * sp;
        const pf = F / (F + d);
        const bx = cx - yr * unit * pf, by = cy - up * unit * pf;
        // waiting points keep to the side margins, clear of the content
        const u = sx0[i];
        const ax = u < 0.5 ? u * 2 * gutter : w - (u - 0.5) * 2 * gutter;
        const ay = ((sy0[i] * h * 1.4 - drift * (0.4 + order[i])) % (h * 1.4) + h * 1.4) % (h * 1.4) - h * 0.2;
        px[i] = ax + (bx - ax) * fi;
        py[i] = ay + (by - ay) * fi;
        const nxr = nx[i] * ca - ny[i] * sa;
        const facing = -(nxr * cp - nz[i] * sp);
        const light = facing > 0 ? 0.14 + 0.86 * Math.pow(facing, 0.8) : 0.05;
        const shape = (0.3 + 0.7 * bri[i]) * light;
        const glow = lit[reg[i]] * dock;
        const dust = (atHead ? reveal : 1) * 0.5 * (1 - fi);
        let a = (dust + level * (shape + 0.25) * fi * (1 - 0.45 * litMax * dock)) * (0.55 + 0.45 * bri[i]);
        if (glow > 0.05) a = Math.min(1, a + glow * (0.35 + 0.65 * bri[i]) * (facing > 0 ? 1 : 0.25));
        if (a < 0.03) continue;
        (glow > 0.4 ? hot : buckets)[Math.min(9, Math.floor(a * 10))].push(i);
      }
      ctx.globalCompositeOperation = "lighter";
      for (let b = 0; b < 10; b++) {
        const list = buckets[b];
        if (!list.length) continue;
        ctx.fillStyle = `rgba(${b > 5 ? "168,210,255" : "93,142,255"},${(b + 0.5) / 10})`;
        ctx.beginPath();
        for (const i of list) ctx.rect(px[i] - dot / 2, py[i] - dot / 2, dot, dot);
        ctx.fill();
      }
      for (let b = 0; b < 10; b++) {
        const list = hot[b];
        if (!list.length) continue;
        ctx.fillStyle = `rgba(190,225,255,${(b + 0.5) / 10})`;
        ctx.beginPath();
        const d2 = dot * 1.5;
        for (const i of list) ctx.rect(px[i] - d2 / 2, py[i] - d2 / 2, d2, d2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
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
      head?.removeEventListener("touchstart", tap);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-20 h-full w-full" />;
}
