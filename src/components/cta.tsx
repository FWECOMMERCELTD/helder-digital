import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/cn";

const styles = {
  primary: "bg-accent text-on-accent hover:bg-ink",
  secondary: "border border-line bg-transparent text-ink hover:border-ink",
  inverse: "bg-paper text-ink hover:bg-card",
  ghost: "border border-line-inverse text-paper hover:bg-paper hover:text-ink",
} as const;

export function Cta({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof styles;
  className?: string;
}) {
  const classNames = cn(
    "press inline-flex min-h-11 items-center justify-center rounded-full px-6 text-center text-sm font-medium transition-colors",
    styles[variant],
    className,
  );
  if (href.startsWith("#") || href.includes("#") || href.includes("?")) {
    return (
      <a href={href} className={classNames}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href as "/"} className={classNames}>
      {children}
    </Link>
  );
}
