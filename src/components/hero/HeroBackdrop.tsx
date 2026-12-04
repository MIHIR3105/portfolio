import { useEffect, useRef } from 'react';

/**
 * Hero backdrop: an isometric lattice, the same geometry as the career illustrations, that undulates like a
 * signal field. A soft ripple follows the pointer (or wanders on touch devices) and small "packets" travel
 * along the edges like requests through a system.
 *
 * Performance guards: DPR capped at 2, point count scales with viewport, paused when off-screen or the tab is
 * hidden, and a single static frame is drawn for users who prefer reduced motion.
 */

type RGB = [number, number, number];

const hexToRgb = (hex: string): RGB => {
  const h = hex.trim().replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

interface Packet {
  u: number;
  v: number;
  dir: 1 | -1; // 1 = (u+1, v+1), -1 = (u-1, v+1)
  progress: number;
  edges: number;
  speed: number;
}

export function HeroBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.matchMedia('(max-width: 719px)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let inView = true;
    let last = 0;
    let time = reduce ? 2.4 : 0;

    let plum: RGB = [114, 81, 163];
    let violet: RGB = [181, 162, 213];
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      plum = hexToRgb(cs.getPropertyValue('--plum') || '#7251a3');
      violet = hexToRgb(cs.getPropertyValue('--violet') || '#b5a2d5');
    };
    readColors();
    const scheme = window.matchMedia('(prefers-color-scheme: dark)');
    const onScheme = () => {
      readColors();
      if (reduce) draw(0);
    };
    scheme.addEventListener('change', onScheme);

    // lattice
    let cell = 56;
    let dx = 0;
    let dy = 0;
    let cols = 0; // u range
    let rows = 0; // v range
    let packets: Packet[] = [];

    const pointer = { x: 0.72, y: 0.32, tx: 0.72, ty: 0.32, lastMove: -1e9 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = small ? 46 : width > 1700 ? 72 : 60;
      dx = cell * 0.866;
      dy = cell * 0.5;
      cols = Math.ceil(width / dx) + 4;
      rows = Math.ceil(height / dy) + 6;
      packets = Array.from({ length: small ? 4 : 8 }, () => spawn());
      if (reduce) draw(0);
    };

    function spawn(): Packet {
      return {
        u: Math.floor(Math.random() * cols),
        v: Math.floor(Math.random() * (rows - 6)),
        dir: Math.random() > 0.5 ? 1 : -1,
        progress: 0,
        edges: 5 + Math.floor(Math.random() * 9),
        speed: 0.55 + Math.random() * 0.8,
      };
    }

    // wave height at lattice point (u, v), in pixels
    const heightAt = (u: number, v: number, px: number, py: number, t: number) => {
      let z =
        9 * Math.sin(u * 0.26 + t * 0.8) * Math.cos(v * 0.21 - t * 0.55) +
        6 * Math.sin((u + v) * 0.14 - t * 0.45);
      const ddx = px - pointer.x * width;
      const ddy = py - pointer.y * height;
      const d2 = ddx * ddx + ddy * ddy;
      const falloff = Math.exp(-d2 / (2 * 190 * 190));
      z += 24 * falloff * Math.cos(Math.sqrt(d2) * 0.04 - t * 2.6);
      return z;
    };

    const pos = (u: number, v: number, t: number): [number, number, number] => {
      const px = u * dx - dx * 2;
      const py = v * dy - dy * 2;
      const z = heightAt(u, v, px, py, t);
      return [px, py - z, z];
    };

    function draw(t: number) {
      ctx!.clearRect(0, 0, width, height);
      ctx!.lineWidth = 1;

      // edges
      for (let v = 0; v < rows; v++) {
        for (let u = v % 2; u < cols; u += 2) {
          const [x, y, z] = pos(u, v, t);
          const lift = Math.max(0, Math.min(1, (z + 12) / 36));
          const a = 0.2 + lift * 0.4;
          ctx!.strokeStyle = `rgba(${violet[0]},${violet[1]},${violet[2]},${a})`;
          ctx!.beginPath();
          const [x1, y1] = pos(u + 1, v + 1, t);
          ctx!.moveTo(x, y);
          ctx!.lineTo(x1, y1);
          if (u > 0) {
            const [x2, y2] = pos(u - 1, v + 1, t);
            ctx!.moveTo(x, y);
            ctx!.lineTo(x2, y2);
          }
          ctx!.stroke();
        }
      }

      // nodes
      for (let v = 0; v < rows; v++) {
        for (let u = v % 2; u < cols; u += 2) {
          const [x, y, z] = pos(u, v, t);
          const lift = Math.max(0, Math.min(1, (z + 10) / 34));
          const r = 1.4 + lift * 2.8;
          const a = 0.35 + lift * 0.6;
          ctx!.fillStyle = lift > 0.62 ? `rgba(${plum[0]},${plum[1]},${plum[2]},${a})` : `rgba(${violet[0]},${violet[1]},${violet[2]},${a})`;
          ctx!.beginPath();
          ctx!.arc(x, y, r, 0, Math.PI * 2);
          ctx!.fill();
        }
      }

      // packets travelling along edges
      for (const p of packets) {
        const e = Math.floor(p.progress);
        const f = p.progress - e;
        const u0 = p.u + p.dir * e;
        const v0 = p.v + e;
        const [ax, ay] = pos(u0, v0, t);
        const [bx, by] = pos(u0 + p.dir, v0 + 1, t);
        const x = ax + (bx - ax) * f;
        const y = ay + (by - ay) * f;
        const fade = Math.min(1, p.progress / 1.5, (p.edges - p.progress) / 1.5);
        const grad = ctx!.createRadialGradient(x, y, 0, x, y, 14);
        grad.addColorStop(0, `rgba(${plum[0]},${plum[1]},${plum[2]},${0.55 * fade})`);
        grad.addColorStop(1, `rgba(${plum[0]},${plum[1]},${plum[2]},0)`);
        ctx!.fillStyle = grad;
        ctx!.beginPath();
        ctx!.arc(x, y, 14, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.fillStyle = `rgba(${plum[0]},${plum[1]},${plum[2]},${0.95 * fade})`;
        ctx!.beginPath();
        ctx!.arc(x, y, 2.6, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    const frame = (now: number) => {
      raf = 0;
      if (!inView || document.hidden) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      time += dt;
      // ease the ripple toward the pointer; wander on its own when nobody is moving a mouse
      const idle = now - pointer.lastMove > 2500;
      if (idle) {
        pointer.tx = 0.5 + 0.34 * Math.sin(time * 0.23);
        pointer.ty = 0.38 + 0.2 * Math.cos(time * 0.31);
      }
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      for (const p of packets) {
        p.progress += dt * p.speed * 2.2;
        if (p.progress >= p.edges) Object.assign(p, spawn());
      }
      draw(time);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (reduce || raf || !inView) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = (e.clientX - rect.left) / rect.width;
      pointer.ty = (e.clientY - rect.top) / rect.height;
      pointer.lastMove = performance.now();
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const onVisibility = () => !document.hidden && start();
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pointermove', onMove, { passive: true });

    resize();
    start();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      scheme.removeEventListener('change', onScheme);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-backdrop" aria-hidden="true" />;
}
