"use client";

import { useEffect, useRef } from "react";
import { POINTS_B64, POINT_COUNT } from "@/data/brain3d";

/*
 * The brain, built by the page itself. It sits behind the content and never
 * stops the scroll: at the top it is a loose scatter of faint points, and as
 * the reader moves down through the work the points gather into a brain. When
 * the Background section arrives it is whole, and it docks into the empty
 * stage there and brightens. The points are from fsaverage, an average of
 * real MRI scans, the same data the site has always used.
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
    const bri = new Float32Array(N), nx = new Float32Array(N), ny = new Float32Array(N), nz = new Float32Array(N);
    const sx0 = new Float32Array(N), sy0 = new Float32Array(N), order = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const o = i * 8;
      x[i] = bin.charCodeAt(o) - 128 - CX;
      y[i] = bin.charCodeAt(o + 1) - 128 - CY;
      z[i] = bin.charCodeAt(o + 2) - 128 - CZ;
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
    let form = reduce ? 1 : 0, dock = 0, cx = 0, cy = 0, size = 0;
    let frame = 0, prev = performance.now(), first = true;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      const k = first ? 1 : 1 - Math.exp(-dt * 5);

      // how far down the page the reader is, measured up to the stage
      const sr = stage?.getBoundingClientRect();
      const stageTop = sr ? sr.top + window.scrollY : document.documentElement.scrollHeight;
      const travel = Math.max(1, stageTop - h * 0.6);
      const goalForm = reduce ? 1 : smooth(clamp(window.scrollY / travel));
      form += (goalForm - form) * k;

      // docking: the stage's share of the viewport
      const seen = sr ? clamp((Math.min(sr.bottom, h) - Math.max(sr.top, 0)) / Math.min(sr.height, h)) : 0;
      dock += (smooth(seen) - dock) * k;

      const wide = w >= 1024;
      const restX = wide ? w * 0.72 : w * 0.5;
      const restY = wide ? h * 0.52 : h * 0.4;
      const restSize = wide ? Math.min(460, w * 0.34) : Math.min(300, w * 0.8);
      const tx = sr ? sr.left + sr.width / 2 : restX;
      const ty = sr ? Math.max(sr.top, 0) + (Math.min(sr.bottom, h) - Math.max(sr.top, 0)) / 2 : restY;
      const tSize = sr ? Math.min(sr.width, sr.height, 520) * 0.74 : restSize;
      const gx = restX + (tx - restX) * dock, gy = restY + (ty - restY) * dock, gs = restSize + (tSize - restSize) * dock;
      cx += (gx - cx) * k;
      cy += (gy - cy) * k;
      size += (gs - size) * k;
      first = false;

      const yaw = 0.35 + (reduce ? 0 : Math.sin(now / 5200) * 0.16) + (1 - form) * 0.9;
      const pitch = 0.12;
      const ca = Math.cos(yaw), sa = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const unit = size / 190; // the brain is about 190 mm across
      // quiet behind the content, bright only once it has a place of its own
      const level = 0.2 + 0.14 * form + 0.66 * dock;
      const dot = Math.max(1, (wide ? 1.25 : 1.1) * (0.8 + 0.5 * dock));
      const gutter = Math.max(18, (w - 1200) / 2 + 22);
      // the waiting points drift slowly upward as the page moves, like dust in a beam
      const drift = window.scrollY * 0.35 + (reduce ? 0 : now / 60);

      ctx.clearRect(0, 0, w, h);
      for (const b of buckets) b.length = 0;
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
        const a = (0.5 * (1 - fi) + level * (shape + 0.25) * fi) * (0.55 + 0.45 * bri[i]);
        if (a < 0.03) continue;
        buckets[Math.min(9, Math.floor(a * 10))].push(i);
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
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 h-full w-full" />;
}
