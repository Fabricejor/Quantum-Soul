"use client";

import React, { useEffect, useRef, useState } from "react";

interface SectionVideoIconProps {
  webmSrc: string;
  mp4Src: string;
  posterSrc: string;
  className?: string;
}

export function SectionVideoIcon({
  webmSrc,
  mp4Src,
  posterSrc,
  className = "w-16 h-16 md:w-20 md:h-20 relative rounded-2xl overflow-hidden",
}: SectionVideoIconProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Précharge 1000px avant l'arrivée à l'écran pour que la vidéo soit déjà prête
    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "1000px 0px" }
    );
    preloadObserver.observe(el);

    // Lecture dès l'approche de l'écran, pause hors écran pour préserver les performances
    const playbackObserver = new IntersectionObserver(
      (entries) => {
        const video = videoRef.current;
        if (!video) return;
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          const playPromise = video.play();
          if (playPromise) {
            playPromise.catch(() => {});
          }
        } else {
          video.pause();
        }
      },
      { rootMargin: "250px 0px" }
    );
    playbackObserver.observe(el);

    return () => {
      preloadObserver.disconnect();
      playbackObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!shouldLoad) return;
    const video = videoRef.current;
    if (!video) return;
    if (video.readyState === 0) {
      video.load();
    }
  }, [shouldLoad]);

  return (
    <div ref={containerRef} className={className}>
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        poster={posterSrc}
        preload={shouldLoad ? "auto" : "none"}
        className="w-full h-full object-cover"
      >
        <source src={webmSrc} type="video/webm" />
        <source src={mp4Src} type="video/mp4" />
      </video>
    </div>
  );
}
