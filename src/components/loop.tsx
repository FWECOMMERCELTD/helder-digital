import { useEffect, useRef } from "react";

export function Loop({ src, label, className }: { src: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }
    video.play().catch(() => {});
  }, []);

  return (
    <video ref={ref} className={className} autoPlay muted loop playsInline aria-label={label}>
      <source src={src} type="video/mp4" />
    </video>
  );
}
