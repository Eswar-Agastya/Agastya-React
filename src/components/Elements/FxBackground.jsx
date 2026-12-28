import React, { useEffect, useRef } from "react";

const GRID = 40;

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

// 8 headings so traces bend at 45 degrees like real PCB routing.
const DIRS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];

function buildTraces(w, h) {
  const rand = mulberry32(77);
  const cols = Math.ceil(w / GRID);
  const rows = Math.ceil(h / GRID);
  const count = Math.max(18, Math.round((cols * rows) / 22));
  const traces = [];
  for (let i = 0; i < count; i++) {
    let x = Math.floor(rand() * cols);
    let y = Math.floor(rand() * rows);
    let d = Math.floor(rand() * 8);
    const pts = [[x * GRID, y * GRID]];
    const segs = 3 + Math.floor(rand() * 4);
    for (let s = 0; s < segs; s++) {
      const len = 2 + Math.floor(rand() * 6);
      x += DIRS[d][0] * len;
      y += DIRS[d][1] * len;
      pts.push([x * GRID, y * GRID]);
      d = (d + (rand() < 0.5 ? 1 : 7)) % 8;
    }
    let total = 0;
    const lens = [];
    for (let k = 1; k < pts.length; k++) {
      const l = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
      lens.push(l);
      total += l;
    }
    traces.push({ pts, lens, total, speed: 50 + rand() * 70, offset: rand() * total });
  }
  return traces;
}

function pointAt(t, dist) {
  let d = ((dist % t.total) + t.total) % t.total;
  for (let k = 0; k < t.lens.length; k++) {
    if (d <= t.lens[k]) {
      const f = d / t.lens[k];
      return [t.pts[k][0] + (t.pts[k + 1][0] - t.pts[k][0]) * f, t.pts[k][1] + (t.pts[k + 1][1] - t.pts[k][1]) * f];
    }
    d -= t.lens[k];
  }
  return t.pts[t.pts.length - 1];
}

// PCB-style background: copper traces, solder pads and electric pulses.
export default function FxBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let traces = [];
    let raf;
    let last = performance.now();

    const palette = () =>
      document.documentElement.getAttribute("data-theme") === "light"
        ? { trace: "8, 145, 178", pad: "109, 40, 217" }
        : { trace: "34, 211, 238", pad: "167, 139, 250" };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      traces = buildTraces(w, h);
    };

    const draw = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const c = palette();
      ctx.clearRect(0, 0, w, h);
      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      traces.forEach((t) => {
        ctx.beginPath();
        t.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.strokeStyle = `rgba(${c.trace}, 0.13)`;
        ctx.lineWidth = 2;
        ctx.stroke();

        [t.pts[0], t.pts[t.pts.length - 1]].forEach(([x, y]) => {
          ctx.beginPath();
          ctx.arc(x, y, 4.5, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${c.pad}, 0.4)`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(x, y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${c.pad}, 0.5)`;
          ctx.fill();
        });

        if (!reduced) t.offset += t.speed * dt;
        for (let k = 0; k < 14; k++) {
          const [x, y] = pointAt(t, t.offset - k * 5);
          ctx.beginPath();
          ctx.arc(x, y, 2.4 - k * 0.14, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${c.trace}, ${0.9 - k * 0.062})`;
          ctx.fill();
        }
      });

      if (!reduced) raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="fx-bg" aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="vignette" />
    </div>
  );
}
