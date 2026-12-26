"use client";

import { useEffect, useRef, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode } from "react";

// An endless sliding row. The slide itself is a CSS animation, so it runs off
// the main thread. A touch drag scrubs that same animation, which keeps the
// row endless in both directions and leaves vertical page scrolling alone.
// Under prefers-reduced-motion the row stands still and scrolls natively.
export default function Marquee({
  children,
  seconds,
  reverse = false,
  copies = 2,
  className = "",
  label,
}: {
  children: ReactNode;
  // time for half the track to pass
  seconds: number;
  // reverse slides right
  reverse?: boolean;
  // even number, high enough that half the track is wider than the screen
  copies?: 2 | 4 | 8;
  className?: string;
  label: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; last: number; at: number; speed: number; moved: boolean } | null>(null);
  const glide = useRef(0);

  useEffect(() => {
    // The copies are for the eye only: keep them out of the tab order.
    track.current
      ?.querySelectorAll<HTMLElement>('[aria-hidden="true"] a, [aria-hidden="true"] button')
      .forEach((el) => (el.tabIndex = -1));
    return () => cancelAnimationFrame(glide.current);
  }, []);

  function shift(dx: number) {
    const el = track.current;
    const animation = el?.getAnimations()[0];
    if (!el || !animation) return;
    const duration = seconds * 1000;
    const step = (dx / (el.scrollWidth / 2)) * duration * (reverse ? 1 : -1);
    const time = Number(animation.currentTime ?? 0) + step;
    animation.currentTime = ((time % duration) + duration) % duration;
  }

  const hold = (on: boolean) => {
    if (track.current) track.current.style.animationPlayState = on ? "paused" : "";
  };

  function onPointerDown(e: PointerEvent) {
    if (e.pointerType === "mouse") return;
    cancelAnimationFrame(glide.current);
    drag.current = { x: e.clientX, y: e.clientY, last: e.clientX, at: e.timeStamp, speed: 0, moved: false };
    hold(true);
  }

  function onPointerMove(e: PointerEvent) {
    const d = drag.current;
    if (!d) return;
    if (!d.moved && Math.abs(e.clientX - d.x) < 8) return;
    d.moved = true;
    const dx = e.clientX - d.last;
    const dt = Math.max(e.timeStamp - d.at, 1);
    d.speed = d.speed * 0.6 + (dx / dt) * 0.4;
    d.last = e.clientX;
    d.at = e.timeStamp;
    shift(dx);
  }

  function onPointerEnd(e: PointerEvent) {
    const d = drag.current;
    if (!d) return;
    // Let the flick carry on briefly, then hand back to the slide.
    let speed = d.moved && e.type === "pointerup" ? d.speed : 0;
    let then = performance.now();
    const coast = (now: number) => {
      const dt = now - then;
      then = now;
      speed *= Math.pow(0.995, dt);
      if (Math.abs(speed) < 0.03) return hold(false);
      shift(speed * dt);
      glide.current = requestAnimationFrame(coast);
    };
    glide.current = requestAnimationFrame(coast);
    // The click that follows a swipe is swallowed in onClickCapture.
    if (!d.moved || e.type !== "pointerup") drag.current = null;
    else
      window.setTimeout(() => {
        if (drag.current === d) drag.current = null;
      }, 50);
  }

  function onClickCapture(e: MouseEvent) {
    if (!drag.current?.moved) return;
    e.preventDefault();
    e.stopPropagation();
  }

  return (
    <div
      className={`zm-mq ${className}`}
      role="group"
      aria-label={label}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onClickCapture={onClickCapture}
      // Focusing a card can scroll the clipped box; put it back afterwards.
      onBlur={(e) => {
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) e.currentTarget.scrollLeft = 0;
      }}
    >
      <div
        ref={track}
        className={`zm-mq-track${reverse ? " zm-mq-right" : ""}`}
        style={{ "--zm-mq-time": `${seconds}s` } as CSSProperties}
      >
        {Array.from({ length: copies }, (_, i) => (
          <div className="zm-mq-set" key={i} aria-hidden={i > 0 ? true : undefined}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
