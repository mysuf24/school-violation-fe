import clsx from "clsx";

type BrandLogoProps = {
  variant?: "light" | "dark";
  compact?: boolean;
  className?: string;
};

const badgeBase =
  "flex h-10 w-10 items-center justify-center rounded-2xl text-sm font-bold tracking-tight";

export function BrandLogo({
  variant = "dark",
  compact = false,
  className,
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <div
      className={clsx(
        "flex items-center gap-3 font-semibold tracking-tight",
        className,
        isLight ? "text-white" : "text-slate-900",
      )}
    >
      <span
        className={clsx(
          badgeBase,
          isLight
            ? "bg-white/20 text-white shadow-inner shadow-black/20"
            : "bg-slate-900 text-white shadow-lg shadow-slate-900/20",
        )}
      >
        SV
      </span>
      {!compact && (
        <div className="leading-tight">
          <p className="text-base">SchoolViolation</p>
          <p
            className={clsx(
              "text-[11px] font-normal uppercase tracking-[0.4em]",
              isLight ? "text-white/70" : "text-slate-500",
            )}
          >
            Discipline System
          </p>
        </div>
      )}
    </div>
  );
}
