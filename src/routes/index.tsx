import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Gauge,
  Layers,
  ListChecks,
  MessagesSquare,
  RefreshCw,
  Sparkles,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { lessons } from "@/lib/content/lessons";
import { scenarios } from "@/lib/content/scenarios";
import { quizQuestions } from "@/lib/content/quiz";
import { useProgress } from "@/lib/progress";
import { useHydrated } from "@/lib/use-hydrated";

export const Route = createFileRoute("/")({ component: Home });

const pillars = [
  {
    icon: Layers,
    title: "Process",
    text: "The steps that turn inputs into something useful.",
  },
  {
    icon: Users,
    title: "Resources",
    text: "People, tools, time, and money — used on purpose.",
  },
  {
    icon: Gauge,
    title: "Capacity",
    text: "How much the system can handle without breaking.",
  },
  {
    icon: Sparkles,
    title: "Quality",
    text: "Doing the right thing the same way, as the customer sees it.",
  },
  {
    icon: RefreshCw,
    title: "Improvement",
    text: "Measure, learn, adjust. Never treat launch as the end.",
  },
];

function Home() {
  const hydrated = useHydrated();
  const lessonsDone = useProgress((s) => s.lessonsDone);
  const scenariosDone = useProgress((s) => s.scenariosDone);
  const quizBest = useProgress((s) => s.quizBest);
  const reset = useProgress((s) => s.reset);
  const started =
    hydrated &&
    (lessonsDone.length + scenariosDone.length > 0 || quizBest > 0);

  return (
    <div className="flex flex-col gap-12">
      <section className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
        <div>
          <Badge tone="accent">Industry & operations</Badge>
          <h1 className="mt-4 max-w-xl text-4xl text-fg md:text-5xl">
            Operations, explained simply.
          </h1>
          <p className="mt-4 max-w-lg text-base text-muted">
            Short lessons in plain language, then workplace scenarios with a
            short model answer and a “why.” Built from the industry landscape
            and operations fundamentals lectures.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/scenarios">
                Try a scenario
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="secondary">
              <Link to="/learn">Read the basics</Link>
            </Button>
          </div>
        </div>

        <div className="rounded-xl bg-surface p-5 shadow-[var(--shadow-border)]">
          <p className="text-xs font-medium uppercase tracking-wider text-subtle">
            Your progress
          </p>
          {started ? (
            <>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex justify-between text-muted">
                  Lessons
                  <span className="tabular-nums text-fg">
                    {lessonsDone.length}/{lessons.length}
                  </span>
                </li>
                <li className="flex justify-between text-muted">
                  Scenarios
                  <span className="tabular-nums text-fg">
                    {scenariosDone.length}/{scenarios.length}
                  </span>
                </li>
                <li className="flex justify-between text-muted">
                  Best quiz
                  <span className="tabular-nums text-fg">
                    {quizBest > 0 ? `${quizBest}%` : "—"}
                  </span>
                </li>
              </ul>
              <button
                type="button"
                onClick={reset}
                className="mt-4 text-xs text-subtle hover:text-muted"
              >
                Reset progress
              </button>
            </>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {lessons.length} short lessons. {scenarios.length} scenarios with
              model answers. {quizQuestions.length} practice questions. Nothing
              is locked — start with a story.
            </p>
          )}
        </div>
      </section>

      <section>
        <h2 className="text-2xl text-fg">Five ideas that show up everywhere</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          If a system is failing, one of these was ignored. Learn to name them
          out loud.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {pillars.map((p) => (
            <li
              key={p.title}
              className="rounded-lg bg-surface p-4 shadow-[var(--shadow-border)]"
            >
              <p.icon className="size-4 text-accent" strokeWidth={1.75} />
              <p className="mt-3 font-medium text-fg">{p.title}</p>
              <p className="mt-1 text-sm text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-3 md:grid-cols-3">
        <PathCard
          to="/learn"
          icon={BookOpen}
          kicker={`${lessons.length} lessons`}
          title="Learn the basics"
          body="Plain-language notes. Everyday pictures. Four to five minutes each."
        />
        <PathCard
          to="/scenarios"
          icon={MessagesSquare}
          kicker={`${scenarios.length} cases`}
          title="Work a scenario"
          body="Read a workplace story, write your take, then open the short answer and the why."
        />
        <PathCard
          to="/practice"
          icon={ListChecks}
          kicker={`${quizQuestions.length} questions`}
          title="Test yourself"
          body="Short multiple-choice with an explanation after every item."
        />
      </section>
    </div>
  );
}

function PathCard({
  to,
  icon: Icon,
  kicker,
  title,
  body,
}: {
  to: "/learn" | "/scenarios" | "/practice";
  icon: typeof BookOpen;
  kicker: string;
  title: string;
  body: string;
}) {
  return (
    <Link
      to={to}
      className="group flex flex-col rounded-xl bg-surface p-5 shadow-[var(--shadow-border)] transition-[box-shadow,transform] duration-200 ease-out hover:shadow-[var(--shadow-border-hover)]"
    >
      <Icon className="size-4 text-accent" strokeWidth={1.75} />
      <p className="mt-4 text-xs font-medium uppercase tracking-wider text-subtle">
        {kicker}
      </p>
      <p className="mt-1 font-display text-xl text-fg">{title}</p>
      <p className="mt-2 flex-1 text-sm text-muted">{body}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm text-accent">
        Open
        <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
