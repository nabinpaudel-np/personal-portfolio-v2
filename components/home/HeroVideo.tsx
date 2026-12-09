"use client";

import { useEffect, useRef } from "react";

/** Muted background loop. Pauses for users who prefer reduced motion. Also used for the About page's life clips. */
export default function HeroVideo({
  sources,
  className = "absolute inset-0 -z-20 size-full object-cover",
}: {
  sources: { src: string; type: string }[];
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => (mq.matches ? video.pause() : void video.play().catch(() => {}));
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <video
      ref={ref}
      aria-hidden
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      className={className}
    >
      {sources.map((s) => (
        <source key={s.src} src={s.src} type={s.type} />
      ))}
    </video>
  );
}
