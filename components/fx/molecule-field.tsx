"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface Atom {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Radius in CSS pixels. */
  r: number;
  /** Offset for the glow pulse. */
  phase: number;
  /** A larger atom with a pulsing glow. */
  hub: boolean;
}

/**
 * Where the network is visible: an ellipse (fractions of the canvas) that is
 * solid out to `inner` of its radius and fades to nothing at `outer`. The
 * canvas fades its own edges, so no CSS mask has to be composited each frame.
 */
interface Focus {
  x: number;
  y: number;
  rx: number;
  ry: number;
  inner: number;
  outer: number;
}

interface MoleculeFieldProps {
  className?: string;
  /** Multiplier for the number of atoms. */
  density?: number;
  focus?: Focus;
}

const WHOLE: Focus = { x: 0.5, y: 0.5, rx: 1, ry: 1, inner: 1, outer: 2 };

/** Distance within which atoms bond to the pointer. */
const POINTER_REACH = 180;
/** Bonds are drawn in this many opacity bands, one stroke per band. */
const BANDS = 4;
/** How long after the last scroll event the network stays still. */
const SCROLL_PAUSE = 160;
/** How long the network drifts when it comes into view, and after the pointer moves. */
const DRIFT_ON_VIEW = 6000;
const DRIFT_ON_POINTER = 3000;
/** The drift slows to a stop over the last part of that time. */
const SETTLE = 1800;

/**
 * A living molecular network: atoms drift and bond when they pass close to
 * each other, and bond to the pointer as it moves across. Colours follow the
 * theme (`--molecule-*` in styles/globals.css).
 *
 * Redrawing a canvas this large is the most expensive thing on the page, so
 * it never runs for its own sake: it drifts for a few seconds when it comes
 * into view, slows to a stop, and wakes when the pointer moves across it.
 * At rest there is no animation loop at all. Touch screens and visitors who
 * prefer reduced motion get a single frame, shown as an image: even a still
 * canvas makes scrolling heavier. It starts once the page is
 * idle, pauses off screen, in background tabs and while the page scrolls,
 * and runs at 30 fps at no more than 1.5× pixel density. Purely decorative.
 */
export function MoleculeField({ className, density = 1, focus = WHOLE }: MoleculeFieldProps) {
  const fieldRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const field = fieldRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!field || !canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const canDrift = () => finePointer && !reducedMotion.matches;
    const frameInterval = 1000 / 30;
    const maxPixelRatio = 1.5;
    const bands: number[][] = Array.from({ length: BANDS }, () => []);
    const dots: number[][] = Array.from({ length: BANDS }, () => []);
    let fades = new Float32Array(0);
    const { x: fx, y: fy, rx, ry, inner, outer } = focus;
    /** 1 inside the focus ellipse, fading to 0 at its edge. */
    const fadeAt = (x: number, y: number) => {
      const dx = (x / width - fx) / rx;
      const dy = (y / height - fy) / ry;
      const d = Math.sqrt(dx * dx + dy * dy);
      return d <= inner ? 1 : d >= outer ? 0 : 1 - (d - inner) / (outer - inner);
    };
    let lastDraw = 0;
    let driftUntil = 0;
    /** Time as the network sees it: slows down and stops with the drift. */
    let clock = 0;
    let resume: ReturnType<typeof setTimeout> | undefined;
    /** The canvas in page coordinates, so the pointer needs no layout reads. */
    let left = 0;
    let top = 0;
    const pointer = { x: 0, y: 0, active: false };
    let width = 0;
    let height = 0;
    let atoms: Atom[] = [];
    let colors = { node: "", link: "", glow: "" };
    let frame = 0;
    let inView = true;
    let ready = false;
    let still = "";
    let stillRequest = 0;

    const readColors = () => {
      const style = getComputedStyle(field);
      const rgb = (name: string) => `rgb(${style.getPropertyValue(name).trim() || "18 163 134"})`;
      colors = {
        node: rgb("--molecule-node"),
        link: rgb("--molecule-link"),
        glow: rgb("--molecule-glow"),
      };
    };

    const spawn = (): Atom => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.08 + Math.random() * 0.2;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 1 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
        hub: Math.random() < 0.14,
      };
    };

    const resize = () => {
      const rect = field.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      left = rect.left + window.scrollX;
      top = rect.top + window.scrollY;
      const dpr = Math.min(window.devicePixelRatio || 1, maxPixelRatio);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round(Math.min(96, Math.max(24, (width * height) / 15000)) * density);
      atoms = atoms.slice(0, count);
      for (const atom of atoms) {
        atom.x = Math.min(atom.x, width);
        atom.y = Math.min(atom.y, height);
      }
      while (atoms.length < count) atoms.push(spawn());
    };

    /** `step` is how far the network moves on, in 60 fps frames. */
    const draw = (step = 0) => {
      ctx.clearRect(0, 0, width, height);
      const reach = Math.max(90, Math.min(150, width / 8));
      const reachSquared = reach * reach;

      if (fades.length !== atoms.length) fades = new Float32Array(atoms.length);
      atoms.forEach((atom, index) => {
        if (step > 0) {
          atom.x += atom.vx * step;
          atom.y += atom.vy * step;
          if (atom.x < -12) atom.x = width + 12;
          else if (atom.x > width + 12) atom.x = -12;
          if (atom.y < -12) atom.y = height + 12;
          else if (atom.y > height + 12) atom.y = -12;
        }
        fades[index] = fadeAt(atom.x, atom.y);
      });

      // Bonds between nearby atoms, fading with distance and towards the
      // edges: sorted into a few opacity bands, so each band is one stroke.
      for (const band of bands) band.length = 0;
      for (let i = 0; i < atoms.length; i++) {
        if (fades[i] === 0) continue;
        const a = atoms[i];
        for (let j = i + 1; j < atoms.length; j++) {
          if (fades[j] === 0) continue;
          const b = atoms[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const squared = dx * dx + dy * dy;
          if (squared > reachSquared) continue;
          const strength = (1 - Math.sqrt(squared) / reach) * Math.min(fades[i], fades[j]);
          if (strength < 0.05) continue;
          bands[Math.min(BANDS - 1, Math.floor(strength * BANDS))].push(a.x, a.y, b.x, b.y);
        }
      }
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = colors.link;
      bands.forEach((band, index) => {
        if (band.length === 0) return;
        ctx.globalAlpha = ((index + 0.5) / BANDS) * 0.4;
        ctx.beginPath();
        for (let k = 0; k < band.length; k += 4) {
          ctx.moveTo(band[k], band[k + 1]);
          ctx.lineTo(band[k + 2], band[k + 3]);
        }
        ctx.stroke();
      });

      // The pointer acts as one more atom: a soft glow that bonds to its neighbours.
      const pointerFade = pointer.active ? fadeAt(pointer.x, pointer.y) : 0;
      if (pointerFade > 0) {
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          POINTER_REACH,
        );
        glow.addColorStop(0, colors.glow);
        glow.addColorStop(1, "transparent");
        ctx.globalAlpha = 0.12 * pointerFade;
        ctx.fillStyle = glow;
        ctx.fillRect(
          pointer.x - POINTER_REACH,
          pointer.y - POINTER_REACH,
          POINTER_REACH * 2,
          POINTER_REACH * 2,
        );

        ctx.lineWidth = 1;
        ctx.strokeStyle = colors.glow;
        atoms.forEach((atom, index) => {
          const dx = pointer.x - atom.x;
          const dy = pointer.y - atom.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance > POINTER_REACH || fades[index] === 0) return;
          ctx.globalAlpha =
            (1 - distance / POINTER_REACH) * 0.7 * Math.min(pointerFade, fades[index]);
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(atom.x, atom.y);
          ctx.stroke();
        });
      }

      // Atoms: the small ones in one fill per band; hubs pulse with a soft halo.
      for (const dot of dots) dot.length = 0;
      atoms.forEach((atom, index) => {
        if (!atom.hub && fades[index] > 0.05) {
          dots[Math.min(BANDS - 1, Math.floor(fades[index] * BANDS))].push(index);
        }
      });
      ctx.fillStyle = colors.node;
      dots.forEach((dot, band) => {
        if (dot.length === 0) return;
        ctx.globalAlpha = 0.7 * ((band + 1) / BANDS);
        ctx.beginPath();
        for (const index of dot) {
          const atom = atoms[index];
          ctx.moveTo(atom.x + atom.r, atom.y);
          ctx.arc(atom.x, atom.y, atom.r, 0, Math.PI * 2);
        }
        ctx.fill();
      });
      atoms.forEach((atom, index) => {
        const fade = fades[index];
        if (!atom.hub || fade < 0.05) return;
        const pulse = 0.5 + 0.5 * Math.sin(clock * 0.0016 + atom.phase);
        ctx.globalAlpha = (0.1 + pulse * 0.16) * fade;
        ctx.fillStyle = colors.glow;
        ctx.beginPath();
        ctx.arc(atom.x, atom.y, atom.r * 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.95 * fade;
        ctx.fillStyle = colors.node;
        ctx.beginPath();
        ctx.arc(atom.x, atom.y, atom.r * 1.7, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    };

    const loop = (time: number) => {
      const remaining = driftUntil - time;
      if (remaining <= 0) {
        stop();
        return;
      }
      frame = requestAnimationFrame(loop);
      // Keep to the frame budget.
      if (time - lastDraw < frameInterval - 1) return;
      const elapsed =
        (lastDraw ? Math.min(time - lastDraw, 50) : 16) * Math.min(1, remaining / SETTLE);
      lastDraw = time;
      clock += elapsed;
      draw(elapsed / (1000 / 60));
    };
    /** Swap the canvas for an image of what it shows. */
    const showStill = () => {
      const request = ++stillRequest;
      canvas.toBlob(async (blob) => {
        if (!blob || request !== stillRequest) return;
        const url = URL.createObjectURL(blob);
        const image = new Image();
        image.src = url;
        await image.decode().catch(() => {});
        if (request !== stillRequest) {
          URL.revokeObjectURL(url);
          return;
        }
        URL.revokeObjectURL(still);
        still = url;
        field.style.backgroundImage = `url(${url})`;
        canvas.hidden = true;
        field.dataset.ready = "";
      });
    };
    const hideStill = () => {
      stillRequest++;
      if (!still) return;
      canvas.hidden = false;
      field.style.backgroundImage = "";
      URL.revokeObjectURL(still);
      still = "";
    };
    const start = () => {
      if (!ready || frame || !inView || !width || document.hidden || !canDrift()) return;
      if (performance.now() >= driftUntil) return;
      hideStill();
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      clearTimeout(resume);
      cancelAnimationFrame(frame);
      frame = 0;
      lastDraw = 0;
    };
    const drift = (duration: number) => {
      driftUntil = Math.max(driftUntil, performance.now() + duration);
      start();
    };
    const redraw = () => {
      // No size yet, e.g. while a navigation puts the page back: the resize
      // observer calls again once there is one.
      if (!ready || frame || !width || !height) return;
      draw();
      if (!canDrift()) showStill();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!inView) return;
      const wasActive = pointer.active;
      pointer.x = event.pageX - left;
      pointer.y = event.pageY - top;
      pointer.active =
        pointer.x >= 0 && pointer.y >= 0 && pointer.x <= width && pointer.y <= height;
      if (pointer.active || wasActive) drift(DRIFT_ON_POINTER);
    };
    const onPointerLeave = () => {
      if (!pointer.active) return;
      pointer.active = false;
      drift(DRIFT_ON_POINTER);
    };
    // Hold still while the page scrolls: no loop runs until it has stopped.
    const onScroll = () => {
      if (!inView || performance.now() > driftUntil) return;
      stop();
      resume = setTimeout(start, SCROLL_PAUSE);
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    const onMotionChange = () => {
      stop();
      redraw();
      start();
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      redraw();
    });
    const viewObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) drift(DRIFT_ON_VIEW);
      else stop();
    });
    const themeObserver = new MutationObserver(() => {
      readColors();
      redraw();
    });

    // Start once the page has settled, so the hero paints first.
    const begin = () => {
      ready = true;
      resize();
      readColors();
      redraw();
      if (!canDrift()) return;
      field.dataset.ready = "";
      if (inView) drift(DRIFT_ON_VIEW);
    };
    // Safari has no requestIdleCallback; a short timeout does the same job.
    const hasIdle = typeof window.requestIdleCallback === "function";
    const idle = hasIdle
      ? window.requestIdleCallback(begin, { timeout: 1500 })
      : setTimeout(begin, 400);

    resizeObserver.observe(field);
    viewObserver.observe(field);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    document.addEventListener("visibilitychange", onVisibility);
    reducedMotion.addEventListener("change", onMotionChange);
    if (finePointer) {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
    }

    return () => {
      if (hasIdle) window.cancelIdleCallback(idle as number);
      else clearTimeout(idle);
      stop();
      hideStill();
      resizeObserver.disconnect();
      viewObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("scroll", onScroll);
      reducedMotion.removeEventListener("change", onMotionChange);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [density, focus]);

  return (
    <div
      ref={fieldRef}
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 bg-[length:100%_100%] opacity-0 transition-opacity duration-[1.6s] ease-smooth data-ready:opacity-100",
        className,
      )}
    >
      <canvas ref={canvasRef} className="size-full" />
    </div>
  );
}
