import React, { useEffect, useRef } from "react";

const GRID = 48;
const PULSE_INTERVAL = 5000;
const PULSE_DURATION = 2400;
const TRAIL = 0.16;

function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildTraces(w, h) {
  const rand = mulberry32(2024);
  const cols = Math.ceil(w / GRID);
  const rows = Math.ceil(h / GRID);
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const count = Math.max(14, Math.round((cols * rows) / 28));
  const traces = [];

  for (let i = 0; i < count; i++) {
    let x = Math.floor(rand() * cols);
    let y = Math.floor(rand() * rows);
    const pts = [[x * GRID, y * GRID]];
    let d = dirs[Math.floor(rand() * 4)];
    const segs = 3 + Math.floor(rand() * 4);
    for (let s = 0; s < segs; s++) {
      const len = 2 + Math.floor(rand() * 5);
      x += d[0] * len;
      y += d[1] * len;
      pts.push([x * GRID, y * GRID]);
      // turn 90 degrees, or take a 45 degree bend
      const cur = d;
      const turn = dirs.filter((n) => n[0] * cur[0] + n[1] * cur[1] === 0);
      d = turn[Math.floor(rand() * 2)];
      if (rand() < 0.3) {
        x += d[0] * 1 + d[1] * 0;
        y += d[1] * 1 + d[0] * 0;
        pts.push([x * GRID, y * GRID]);
      }
    }
    let total = 0;
    const lens = [];
    for (let k = 1; k < pts.length; k++) {
      const l = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
      lens.push(l);
      total += l;
    }
    traces.push({ pts, lens, total });
  }
  return traces;
}

function pointAt(trace, dist) {
  let d = Math.max(0, Math.min(trace.total, dist));
  for (let i = 0; i < trace.lens.length; i++) {
    if (d <= trace.lens[i]) {
      const t = trace.lens[i] ? d / trace.lens[i] : 0;
      const a = trace.pts[i];
      const b = trace.pts[i + 1];
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    }
    d -= trace.lens[i];
  }
  const last = trace.pts[trace.pts.length - 1];
  return [last[0], last[1]];
}

export default function CircuitBackground() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let traces = [];
    let pulses = [];
    let raf;
    let w = 0;
    let h = 0;
    let lastSpawn = -PULSE_INTERVAL + 600;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      traces = buildTraces(w, h);
    };

    const drawTraces = (dark) => {
      ctx.lineWidth = 1.5;
      ctx.lineJoin = "round";
      ctx.strokeStyle = dark ? "rgba(90, 160, 255, 0.16)" : "rgba(30, 100, 200, 0.16)";
      ctx.fillStyle = dark ? "rgba(90, 160, 255, 0.28)" : "rgba(30, 100, 200, 0.28)";
      traces.forEach((t) => {
        ctx.beginPath();
        t.pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
        ctx.stroke();
        [t.pts[0], t.pts[t.pts.length - 1]].forEach((p) => {
          ctx.beginPath();
          ctx.arc(p[0], p[1], 4, 0, Math.PI * 2);
          ctx.fill();
        });
      });
    };

    const drawPulse = (p, now, dark) => {
      const prog = (now - p.start) / PULSE_DURATION;
      const head = prog * (1 + TRAIL) * p.trace.total;
      const tail = head - TRAIL * p.trace.total;
      const steps = 14;
      ctx.lineCap = "round";
      for (let i = 0; i < steps; i++) {
        const a = pointAt(p.trace, tail + ((head - tail) * i) / steps);
        const b = pointAt(p.trace, tail + ((head - tail) * (i + 1)) / steps);
        const alpha = (i + 1) / steps;
        ctx.strokeStyle = dark ? `rgba(80, 180, 255, ${alpha})` : `rgba(10, 110, 255, ${alpha})`;
        ctx.shadowColor = dark ? "#4db8ff" : "#1e90ff";
        ctx.shadowBlur = 12;
        ctx.lineWidth = 2 + alpha * 1.5;
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      }
      ctx.shadowBlur = 0;
    };

    const frame = (now) => {
      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      ctx.clearRect(0, 0, w, h);
      drawTraces(dark);

      if (now - lastSpawn >= PULSE_INTERVAL) {
        lastSpawn = now;
        const n = Math.min(5, traces.length);
        for (let i = 0; i < n; i++) {
          pulses.push({ trace: traces[Math.floor(Math.random() * traces.length)], start: now + i * 150 });
        }
      }
      pulses = pulses.filter((p) => now - p.start < PULSE_DURATION);
      pulses.forEach((p) => {
        if (now >= p.start) drawPulse(p, now, dark);
      });
      raf = requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener("resize", resize);
    if (reduced) {
      drawTraces(document.documentElement.getAttribute("data-theme") === "dark");
    } else {
      raf = requestAnimationFrame(frame);
    }
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} className="circuit-bg" aria-hidden="true" />;
}
