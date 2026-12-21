import { cn } from "@/lib/cn";

export function Logo({
  className,
}: {
  tone?: "ink" | "paper";
  className?: string;
}) {
  return (
    <img
      src="/images/brand/logo.png"
      alt="HELDER Digital"
      className={cn("h-10 w-auto", className)}
    />
  );
}

export function Mark({ className }: { className?: string; tone?: "ink" | "paper" }) {
  return <Logo className={cn("h-10", className)} />;
}
