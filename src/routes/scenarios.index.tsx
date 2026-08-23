import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { scenarios } from "@/lib/content/scenarios";
import { useProgress } from "@/lib/progress";
import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/scenarios/")({
  component: ScenariosIndex,
});

function ScenariosIndex() {
  const hydrated = useHydrated();
  const done = useProgress((s) => s.scenariosDone);

  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wider text-subtle">
        Scenarios
      </p>
      <h1 className="mt-2 text-3xl text-fg md:text-4xl">
        Workplace stories, with answers
      </h1>
      <p className="mt-3 max-w-xl text-muted">
        Read a short case. Write your take if you want. Then open the model
        answer — a short line first, then why it is right.
      </p>

      <ol className="mt-8 grid gap-3">
        {scenarios.map((s, i) => {
          const complete = hydrated && done.includes(s.id);
          return (
            <li key={s.id}>
              <Link
                to="/scenarios/$id"
                params={{ id: s.id }}
                className="flex gap-4 rounded-xl bg-surface p-4 shadow-[var(--shadow-border)] transition-[box-shadow] duration-150 hover:shadow-[var(--shadow-border-hover)] sm:p-5"
              >
                <span
                  className={cn(
                    "mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-md font-display text-sm",
                    complete
                      ? "bg-success/15 text-success"
                      : "bg-elevated text-muted",
                  )}
                >
                  {complete ? (
                    <Check className="size-4" />
                  ) : (
                    String(i + 1).padStart(2, "0")
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-lg text-fg">
                      {s.title}
                    </span>
                    {complete ? <Badge tone="success">Done</Badge> : null}
                  </span>
                  <span className="mt-2 flex flex-wrap gap-2">
                    <Badge>{s.industry}</Badge>
                    <Badge tone="accent">{s.pillar}</Badge>
                  </span>
                  <span className="mt-2 block text-sm text-muted">
                    {s.questions.length} questions · model answers included
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs text-subtle">
                    <Clock className="size-3.5" />
                    {s.minutes} min
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
