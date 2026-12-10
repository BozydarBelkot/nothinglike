"use client";

import { useEffect, useRef } from "react";

/**
 * Desktop-only custom cursor. Touch devices and reduced-motion users keep
 * the native pointer. The cursor is decorative and never captures events.
 */
export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let frame = 0;
    let visible = false;

    const ease = reducedMotion.matches ? 1 : 0.2;

    const render = () => {
      ringX += (targetX - ringX) * ease;
      ringY += (targetY - ringY) * ease;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      frame = window.requestAnimationFrame(render);
    };

    const show = () => {
      ring.style.opacity = "1";
      if (ring.dataset.state !== "view") dot.style.opacity = "1";
      visible = true;
    };

    const hide = () => {
      ring.style.opacity = "0";
      dot.style.opacity = "0";
      visible = false;
    };

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;

      const element = event.target as Element | null;
      const viewTarget = element?.closest?.('[data-cursor="view"]');
      const interactive = element?.closest?.("a, button, [role='button']");

      const nextState = viewTarget ? "view" : interactive ? "link" : "idle";
      ring.dataset.state = nextState;
      dot.style.opacity = nextState === "view" ? "0" : "1";

      if (!visible) show();
    };

    const onLeaveWindow = (event: MouseEvent) => {
      if (!event.relatedTarget) hide();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseout", onLeaveWindow);
    frame = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseout", onLeaveWindow);
      root.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        className="cursor-ring"
        data-state="idle"
        style={{ opacity: 0 }}
        aria-hidden
      >
        <span>VIEW</span>
      </div>
      <div
        ref={dotRef}
        className="cursor-dot"
        style={{ opacity: 0 }}
        aria-hidden
      />
    </>
  );
}
