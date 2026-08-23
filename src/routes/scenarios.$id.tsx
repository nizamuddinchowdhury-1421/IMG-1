import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, ChevronDown, Lightbulb } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { getScenario, scenarios } from "@/lib/content/scenarios";
import { useProgress } from "@/lib/progress";

export const Route = createFileRoute("/scenarios/$id")({
  component: ScenarioPage,
  notFoundComponent: ScenarioMissing,
});

function ScenarioMissing() {
  return (
    <div className="mx-auto max-w-lg py-10">
      <h1 className="text-3xl text-fg">Scenario not found</h1>
      <p className="mt-2 text-muted">That case is not in this set.</p>
      <Button asChild className="mt-6">
        <Link to="/scenarios">All scenarios</Link>
      </Button>
    </div>
  );
}

function ScenarioPage() {
  const { id } = Route.useParams();
  const scenario = getScenario(id);
  if (!scenario) throw notFound();

  const idx = scenarios.findIndex((s) => s.id === id);
  const prev = idx > 0 ? scenarios[idx - 1] : undefined;
  const next = idx < scenarios.length - 1 ? scenarios[idx + 1] : undefined;

  const done = useProgress((s) => s.scenariosDone.includes(id));
  const markScenario = useProgress((s) => s.markScenario);
  const revealed = useProgress((s) => s.revealed[id]);
  const opened = revealed ?? [];
  const allRevealed = scenario.questions.every((q) => opened.includes(q.id));

  return (
    <article className="mx-auto max-w-2xl">
      <Link
        to="/scenarios"
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg"
      >
        <ArrowLeft className="size-3.5" />
        All scenarios
      </Link>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Badge>{scenario.industry}</Badge>
        <Badge tone="accent">{scenario.pillar}</Badge>
        {done ? <Badge tone="success">Done</Badge> : null}
      </div>

      <h1 className="mt-3 text-3xl text-fg md:text-4xl">{scenario.title}</h1>
      <p className="mt-2 text-sm text-subtle">
        {scenario.questions.length} questions · about {scenario.minutes} minutes
      </p>

      <section className="mt-8">
        <h2 className="text-xl text-fg">What happened</h2>
        {scenario.setup.map((p) => (
          <p key={p} className="mt-3 text-[15px] leading-relaxed text-muted">
            {p}
          </p>
        ))}
      </section>

      <ol className="mt-10 space-y-8">
        {scenario.questions.map((q, i) => (
          <li key={q.id}>
            <QuestionBlock scenarioId={id} index={i + 1} question={q} />
          </li>
        ))}
      </ol>

      {allRevealed ? (
        <aside className="mt-10 rounded-lg bg-paper px-4 py-4 text-ink">
          <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
            Takeaway
          </p>
          <p className="mt-1.5 text-sm leading-relaxed">{scenario.takeaway}</p>
        </aside>
      ) : (
        <p className="mt-10 text-sm text-subtle">
          Open every model answer to unlock the takeaway.
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-3">
        {done ? (
          <p className="inline-flex items-center gap-2 text-sm text-success">
            <Check className="size-4" />
            Marked complete
          </p>
        ) : (
          <Button
            type="button"
            onClick={() => markScenario(id)}
            disabled={!allRevealed}
          >
            Mark as understood
          </Button>
        )}
      </div>

      <nav className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-6">
        {prev ? (
          <Link
            to="/scenarios/$id"
            params={{ id: prev.id }}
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
            to="/scenarios/$id"
            params={{ id: next.id }}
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

function QuestionBlock({
  scenarioId,
  index,
  question,
}: {
  scenarioId: string;
  index: number;
  question: {
    id: string;
    prompt: string;
    hint: string;
    shortAnswer: string;
    why: string;
  };
}) {
  const [hintOpen, setHintOpen] = useState(false);
  const note = useProgress((s) => s.notes[scenarioId]?.[question.id] ?? "");
  const setNote = useProgress((s) => s.setNote);
  const isRevealed = useProgress((s) =>
    Boolean(s.revealed[scenarioId]?.includes(question.id)),
  );
  const reveal = useProgress((s) => s.reveal);

  return (
    <div className="rounded-xl bg-surface p-5 shadow-[var(--shadow-border)]">
      <p className="text-xs font-medium uppercase tracking-wider text-subtle">
        Question {index}
      </p>
      <h3 className="mt-1.5 text-lg text-fg">{question.prompt}</h3>

      <button
        type="button"
        onClick={() => setHintOpen((v) => !v)}
        className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm text-accent"
      >
        <Lightbulb className="size-3.5" />
        {hintOpen ? "Hide hint" : "Need a hint?"}
        <ChevronDown
          className={`size-3.5 transition-transform duration-150 ${hintOpen ? "rotate-180" : ""}`}
        />
      </button>
      {hintOpen ? (
        <p className="text-sm text-muted">{question.hint}</p>
      ) : null}

      <label className="mt-2 block">
        <span className="text-xs font-medium uppercase tracking-wider text-subtle">
          Your take (optional)
        </span>
        <Textarea
          className="mt-2"
          value={note}
          onChange={(e) => setNote(scenarioId, question.id, e.target.value)}
          placeholder="Write a few sentences, then compare with the model answer."
        />
      </label>

      {isRevealed ? (
        <div className="mt-4 space-y-3 rounded-md bg-elevated p-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-accent">
              Short answer
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-fg">
              {question.shortAnswer}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-subtle">
              Why this is right
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {question.why}
            </p>
          </div>
        </div>
      ) : (
        <Button
          type="button"
          variant="secondary"
          className="mt-4"
          onClick={() => reveal(scenarioId, question.id)}
        >
          Show model answer
        </Button>
      )}
    </div>
  );
}
