import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Clock, Lightbulb } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ContentTable } from "@/components/content-table";
import { getLesson, lessonIndex, lessons } from "@/lib/content/lessons";
import { getScenario } from "@/lib/content/scenarios";
import { useProgress } from "@/lib/progress";

export const Route = createFileRoute("/learn/$slug")({
  component: LessonPage,
  notFoundComponent: LessonMissing,
});

function LessonMissing() {
  return (
    <div className="mx-auto max-w-lg py-10">
      <h1 className="text-3xl text-fg">Lesson not found</h1>
      <p className="mt-2 text-muted">That lesson is not in this set.</p>
      <Button asChild className="mt-6">
        <Link to="/learn">All lessons</Link>
      </Button>
    </div>
  );
}

function LessonPage() {
  const { slug } = Route.useParams();
  const lesson = getLesson(slug);
  if (!lesson) throw notFound();

  const idx = lessonIndex(slug);
  const prev = idx > 0 ? lessons[idx - 1] : undefined;
  const next = idx < lessons.length - 1 ? lessons[idx + 1] : undefined;
  const related = lesson.relatedScenario
    ? getScenario(lesson.relatedScenario)
    : undefined;

  const done = useProgress((s) => s.lessonsDone.includes(slug));
  const markLesson = useProgress((s) => s.markLesson);

  return (
    <article className="mx-auto max-w-2xl">
      <Link
        to="/learn"
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg"
      >
        <ArrowLeft className="size-3.5" />
        All lessons
      </Link>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Badge>Lesson {lesson.number}</Badge>
        <span className="inline-flex items-center gap-1 text-xs text-subtle">
          <Clock className="size-3.5" />
          {lesson.minutes} min
        </span>
        {done ? <Badge tone="success">Done</Badge> : null}
      </div>

      <h1 className="mt-3 text-3xl text-fg md:text-4xl">{lesson.title}</h1>
      <p className="mt-3 text-base text-muted">{lesson.oneSentence}</p>

      <aside className="mt-6 rounded-lg bg-paper px-4 py-3.5 text-ink shadow-[var(--shadow-border)]">
        <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-ink-muted">
          <Lightbulb className="size-3.5" />
          Everyday picture
        </p>
        <p className="mt-1.5 text-sm leading-relaxed">{lesson.analogy}</p>
      </aside>

      <div className="mt-10 space-y-8">
        {lesson.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-xl text-fg">{section.heading}</h2>
            {section.body.map((p) => (
              <p key={p} className="mt-3 text-[15px] leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>

      {lesson.table ? (
        <div className="mt-10">
          <ContentTable {...lesson.table} />
        </div>
      ) : null}

      <section className="mt-10 rounded-lg bg-surface p-5 shadow-[var(--shadow-border)]">
        <h2 className="text-lg text-fg">Remember this</h2>
        <ul className="mt-3 space-y-2">
          {lesson.remember.map((item) => (
            <li
              key={item}
              className="flex gap-2.5 text-sm leading-relaxed text-muted"
            >
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      {related ? (
        <Link
          to="/scenarios/$id"
          params={{ id: related.id }}
          className="mt-6 flex items-start justify-between gap-4 rounded-lg bg-surface p-5 shadow-[var(--shadow-border)] transition-[box-shadow] duration-150 hover:shadow-[var(--shadow-border-hover)]"
        >
          <span>
            <span className="text-xs font-medium uppercase tracking-wider text-subtle">
              Try a scenario
            </span>
            <span className="mt-1 block font-display text-lg text-fg">
              {related.title}
            </span>
            <span className="mt-1 block text-sm text-muted">
              {related.industry} · {related.pillar} · write your take, then open
              the model answer
            </span>
          </span>
          <ArrowRight className="mt-1 size-4 shrink-0 text-accent" />
        </Link>
      ) : null}

      <div className="mt-8 flex flex-wrap items-center gap-3">
        {done ? (
          <p className="inline-flex items-center gap-2 text-sm text-success">
            <Check className="size-4" />
            Marked complete
          </p>
        ) : (
          <Button type="button" onClick={() => markLesson(slug)}>
            Mark as understood
          </Button>
        )}
      </div>

      <nav className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-6">
        {prev ? (
          <Link
            to="/learn/$slug"
            params={{ slug: prev.slug }}
            className="min-w-0 text-sm text-muted hover:text-fg"
          >
            <span className="block text-xs uppercase tracking-wider text-subtle">
              Previous
            </span>
            <span className="mt-0.5 block truncate">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            to="/learn/$slug"
            params={{ slug: next.slug }}
            className="min-w-0 text-right text-sm text-muted hover:text-fg"
          >
            <span className="block text-xs uppercase tracking-wider text-subtle">
              Next
            </span>
            <span className="mt-0.5 block truncate">{next.title}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
