import { useState } from "react";
import { BookOpen, ExternalLink } from "lucide-react";
import type { Landmark } from "@/lib/landmarks";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

type Group = { label: string; trials: (Landmark & { id: string })[] };

/** Landmark trials listed by name and year; clicking one opens a short summary with a link to the paper. */
export function LandmarkLiterature({ groups }: { groups: Group[] }) {
  const [open, setOpen] = useState<Landmark | null>(null);
  return (
    <>
      <div className="space-y-4">
        {groups.map((g) => (
          <div key={g.label}>
            {groups.length > 1 && <p className="eyebrow mb-1.5">{g.label}</p>}
            <div className="flex flex-wrap gap-2">
              {g.trials.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setOpen(t)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-sm transition-colors hover:bg-accent active:scale-[0.98]"
                >
                  <BookOpen size={13} className="text-primary" />
                  <span className="font-medium">{t.name}</span>
                  <span className="text-muted-foreground">{t.year}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-lg">
          {open && (
            <>
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl">
                  {open.name} <span className="text-base text-muted-foreground">({open.year})</span>
                </DialogTitle>
                <p className="text-sm italic text-muted-foreground">
                  {open.journal} {open.year}
                </p>
              </DialogHeader>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="eyebrow">Population</dt>
                  <dd className="mt-0.5">{open.population}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Number</dt>
                  <dd className="mt-0.5">{open.n}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Outcomes</dt>
                  <dd className="mt-0.5">{open.outcomes}</dd>
                </div>
              </dl>
              <a
                href={open.url}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                Full paper <ExternalLink size={13} />
              </a>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
