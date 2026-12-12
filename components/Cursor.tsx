"use client";

import { useEffect, useRef } from "react";

const LABELS: Record<string, string> = {
  link: "Open",
  media: "View",
};

/**
 * A soft ring that trails the pointer and changes with what is under it:
 * bigger with a label over links and screenshots, a spotlight on cards.
 * The normal cursor stays visible. Only for mouse/trackpad users who
 * haven't asked for reduced motion.
 */
export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!ring || !label) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;

    let x = -100,
      y = -100,
      rx = -100,
      ry = -100,
      frame = 0;

    function loop() {
      // Ease towards the pointer so the ring feels attached, not glued.
      rx += (x - rx) * 0.22;
      ry += (y - ry) * 0.22;
      ring!.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame =
        Math.abs(x - rx) + Math.abs(y - ry) > 0.2
          ? requestAnimationFrame(loop)
          : 0;
    }

    function react(target: Element | null, cx: number, cy: number) {
      const hit = target?.closest<HTMLElement>(
        "[data-cursor], a, button"
      );
      const kind =
        hit?.dataset.cursor ?? (hit ? "link" : "");
      ring!.dataset.kind = kind;
      label!.textContent = LABELS[kind] ?? "";

      // Spotlight: tell the card where the pointer is.
      const card = target?.closest<HTMLElement>(".card");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${cx - r.left}px`);
        card.style.setProperty("--my", `${cy - r.top}px`);
      }
    }

    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      ring!.classList.add("visible");
      if (!frame) frame = requestAnimationFrame(loop);
      react(e.target as Element | null, x, y);
    }

    // Scrolling moves the page under a still pointer: re-check what's there.
    let scrollFrame = 0;
    function onScroll() {
      if (scrollFrame || x < 0) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        react(document.elementFromPoint(x, y), x, y);
      });
    }

    function onLeave() {
      ring!.classList.remove("visible");
    }
    function onDown() {
      ring!.classList.add("pressed");
    }
    function onUp() {
      ring!.classList.remove("pressed");
    }

    document.documentElement.classList.add("has-cursor");
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      if (frame) cancelAnimationFrame(frame);
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
    };
  }, []);

  return (
    <div className="cursor" ref={ringRef} aria-hidden="true">
      <span className="cursor-label" ref={labelRef} />
    </div>
  );
}
