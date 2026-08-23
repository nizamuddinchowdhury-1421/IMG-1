import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { lessons } from "@/lib/content/lessons";
import { useProgress } from "@/lib/progress";
import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/learn/")({ component: LearnIndex });

function LearnIndex() {
  const hydrated = useHydrated();
  const done = useProgress((s) => s.lessonsDone);

  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wider text-subtle">
        Lessons
      </p>
      <h1 className="mt-2 text-3xl text-fg md:text-4xl">Learn the basics</h1>
      <p className="mt-3 max-w-xl text-muted">
        Ten short reads. Simple language, an everyday picture, then a few
        things to remember. Mark a lesson complete when it makes sense — then
        try the matching scenario.
      </p>

      <ol className="mt-8 grid gap-3">
        {lessons.map((lesson) => {
          const complete = hydrated && done.includes(lesson.slug);
          return (
            <li key={lesson.slug}>
              <Link
                to="/learn/$slug"
                params={{ slug: lesson.slug }}
                className={cn(
                  "flex gap-4 rounded-xl bg-surface p-4 shadow-[var(--shadow-border)] transition-[box-shadow] duration-150 hover:shadow-[var(--shadow-border-hover)] sm:p-5",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-md font-display text-sm",
                    complete
                      ? "bg-success/15 text-success"
                      : "bg-elevated text-muted",
                  )}
                >
                  {complete ? <Check className="size-4" /> : lesson.number}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-lg text-fg">
                      {lesson.title}
                    </span>
                    {complete ? <Badge tone="success">Done</Badge> : null}
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {lesson.oneSentence}
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs text-subtle">
                    <Clock className="size-3.5" />
                    {lesson.minutes} min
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
