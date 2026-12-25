"use client";

import { useEffect, useRef, useState } from "react";
import type { VideoCreative } from "@/lib/clients";

// Loads nothing until the tile is near the screen, then plays muted while at
// least half of it is in view. A tap turns the sound on, one tile at a time.
// Under prefers-reduced-motion it waits on the poster until tapped.
export default function VideoTile({ item }: { item: VideoCreative & { src: string } }) {
  const video = useRef<HTMLVideoElement>(null);
  const wanted = useRef(false);
  const [near, setNear] = useState(false);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const load = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        load.disconnect();
      },
      { rootMargin: "200px" },
    );
    const play = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5) {
          wanted.current = !still;
          if (!still) el.play().catch(() => {});
        } else {
          wanted.current = false;
          el.pause();
          el.muted = true;
        }
      },
      { threshold: [0, 0.5] },
    );
    load.observe(el);
    play.observe(el);
    return () => {
      load.disconnect();
      play.disconnect();
    };
  }, []);

  // Already in view when the source arrives, so start it here.
  useEffect(() => {
    if (near && wanted.current) video.current?.play().catch(() => {});
  }, [near]);

  function toggle() {
    const el = video.current;
    if (!el) return;
    if (el.muted || el.paused) {
      document.querySelectorAll<HTMLVideoElement>(".zm-tile video").forEach((other) => {
        if (other !== el) other.muted = true;
      });
      el.muted = false;
      el.play().catch(() => {});
    } else {
      el.muted = true;
    }
  }

  return (
    <button
      type="button"
      className="zm-tile zm-tile-video"
      data-sound={sound ? "on" : "off"}
      aria-pressed={sound}
      aria-label={`${item.label}, sound`}
      onClick={toggle}
    >
      <video
        ref={video}
        src={near ? item.src : undefined}
        poster={near ? item.poster : undefined}
        muted
        loop
        playsInline
        preload="none"
        onVolumeChange={(e) => setSound(!e.currentTarget.muted)}
      />
      <span className="zm-tile-sound">{sound ? "sound on" : "tap for sound"}</span>
      {item.creator && <span className="zm-tile-credit">filmed by creator, ad by zafaye</span>}
    </button>
  );
}
