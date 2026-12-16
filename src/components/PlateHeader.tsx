import type { ReactNode } from "react";
import type { Plate } from "@/lib/plates";

/**
 * Page header in the style of an anatomical plate: the engraving sits faintly behind the
 * top of the page (fading toward the text), with a serif title, a short rule and a caption.
 */
export function PlateHeader({
  plate,
  eyebrow,
  title,
  subtitle,
  stats,
  action,
}: {
  plate: Plate;
  eyebrow: ReactNode;
  title: string;
  subtitle?: string | undefined;
  stats?: { n: number; label: string }[];
  action?: ReactNode;
}) {
  return (
    <>
      <div
        aria-hidden
        className="plate-backdrop"
        style={{ backgroundImage: `url(${plate.src})` }}
      />
      <div className="relative mb-7">
        <p className="eyebrow">{eyebrow}</p>
        <div className="mt-1 flex items-end justify-between gap-4">
          <h1 className="text-4xl leading-tight md:text-5xl">{title}</h1>
          {action}
        </div>
        <div className="plate-rule mt-2" />
        {subtitle && <p className="mt-2 font-serif italic text-muted-foreground">{subtitle}</p>}
        {stats && stats.length > 0 && (
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            {stats.map((s) => (
              <span key={s.label}>
                <b className="mr-1 font-serif text-lg font-medium text-stat">{s.n}</b>
                {s.label}
              </span>
            ))}
          </p>
        )}
        <p className="mt-3 text-right font-serif text-[0.7rem] italic text-muted-foreground/80">
          {plate.caption}
        </p>
      </div>
    </>
  );
}
