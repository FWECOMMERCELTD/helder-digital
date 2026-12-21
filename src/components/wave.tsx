import { cn } from "@/lib/cn";

const still = {
  a: "M0,52 C200,96 340,8 560,40 C800,74 940,10 1160,42 C1320,64 1380,24 1440,46 L1440,120 L0,120 Z",
  b: "M0,28 C220,4 380,92 600,58 C820,24 980,96 1180,50 C1320,22 1380,70 1440,36 L1440,120 L0,120 Z",
};

const swell = {
  rest: "M0,46 C240,18 480,78 720,46 C960,14 1200,80 1440,46 L1440,120 L0,120 Z",
  rise: "M0,46 C240,78 480,18 720,46 C960,82 1200,16 1440,46 L1440,120 L0,120 Z",
};

export function Wave({ className, flip = false, drift = false }: { className?: string; flip?: boolean; drift?: boolean }) {
  if (!drift) {
    return (
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={cn("-mb-px block h-16 w-full md:h-24", className)}
      >
        <path fill="currentColor" d={flip ? still.b : still.a} />
      </svg>
    );
  }

  const rest = flip ? swell.rise : swell.rest;
  const rise = flip ? swell.rest : swell.rise;

  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" className={cn("-mb-px block h-16 w-full md:h-24", className)}>
      <style>{`@media (prefers-reduced-motion: reduce) { animate { display: none } }`}</style>
      <path fill="currentColor" d={rest}>
        <animate
          attributeName="d"
          dur="9s"
          repeatCount="indefinite"
          calcMode="spline"
          keyTimes="0;0.5;1"
          keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
          values={`${rest};${rise};${rest}`}
        />
      </path>
    </svg>
  );
}