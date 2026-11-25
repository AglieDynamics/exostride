"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

interface HeroVideoProps {
  src: string;
  poster: string;
  label: string;
  className?: string;
}

export function HeroVideo({ src, poster, label, className }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reducedMotion) {
      video.pause();
      return;
    }

    // React sets `muted` as a property only; make sure it is on before asking the browser to play.
    video.muted = true;
    video.play().catch(() => {
      // Autoplay can still be refused (for example in power-saving modes). The poster stays visible.
    });
  }, [reducedMotion]);

  return (
    <video
      ref={videoRef}
      className={className}
      autoPlay
      muted
      loop
      playsInline
      poster={poster}
      aria-label={label}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
