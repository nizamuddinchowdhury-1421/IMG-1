import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as require_jsx_runtime, v as Link, z as notFound } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as Check, l as Lightbulb, m as ChevronDown, v as ArrowLeft } from "../_libs/lucide-react.mjs";
import { i as cn, n as Route } from "./router-BIPANTIv.mjs";
import { t as Button } from "./button-VgCLq8pl.mjs";
import { n as useProgress, t as Badge } from "./progress-BImrVPlp.mjs";
import { n as scenarios, t as getScenario } from "./scenarios-B4B8OVYr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scenarios._id-DwmtbIUw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Textarea({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("min-h-28 w-full resize-y rounded-md bg-elevated px-3 py-2.5 text-sm text-fg shadow-[var(--shadow-border)] outline-none placeholder:text-subtle focus-visible:ring-2 focus-visible:ring-accent/70", className),
		...props
	});
}
function ScenarioPage() {
	const { id } = Route.useParams();
	const scenario = getScenario(id);
	if (!scenario) throw notFound();
	const idx = scenarios.findIndex((s) => s.id === id);
	const prev = idx > 0 ? scenarios[idx - 1] : void 0;
	const next = idx < scenarios.length - 1 ? scenarios[idx + 1] : void 0;
	const done = useProgress((s) => s.scenariosDone.includes(id));
	const markScenario = useProgress((s) => s.markScenario);
	const opened = useProgress((s) => s.revealed[id]) ?? [];
	const allRevealed = scenario.questions.every((q) => opened.includes(q.id));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto max-w-2xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/scenarios",
				className: "inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-3.5" }), "All scenarios"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: scenario.industry }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						tone: "accent",
						children: scenario.pillar
					}),
					done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						tone: "success",
						children: "Done"
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 text-3xl text-fg md:text-4xl",
				children: scenario.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm text-subtle",
				children: [
					scenario.questions.length,
					" questions · about ",
					scenario.minutes,
					" minutes"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl text-fg",
					children: "What happened"
				}), scenario.setup.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-[15px] leading-relaxed text-muted",
					children: p
				}, p))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-10 space-y-8",
				children: scenario.questions.map((q, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuestionBlock, {
					scenarioId: id,
					index: i + 1,
					question: q
				}) }, q.id))
			}),
			allRevealed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "mt-10 rounded-lg bg-paper px-4 py-4 text-ink",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-wider text-ink-muted",
					children: "Takeaway"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1.5 text-sm leading-relaxed",
					children: scenario.takeaway
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-10 text-sm text-subtle",
				children: "Open every model answer to unlock the takeaway."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 flex flex-wrap items-center gap-3",
				children: done ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "inline-flex items-center gap-2 text-sm text-success",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }), "Marked complete"]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					onClick: () => markScenario(id),
					disabled: !allRevealed,
					children: "Mark as understood"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "mt-10 flex items-center justify-between gap-4 border-t border-border pt-6",
				children: [prev ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/scenarios/$id",
					params: { id: prev.id },
					className: "min-w-0 text-sm text-muted hover:text-fg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs uppercase tracking-wider text-subtle",
						children: "Previous"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-0.5 block truncate",
						children: prev.title
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), next ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/scenarios/$id",
					params: { id: next.id },
					className: "min-w-0 text-right text-sm text-muted hover:text-fg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs uppercase tracking-wider text-subtle",
						children: "Next"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-0.5 block truncate",
						children: next.title
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})]
			})
		]
	});
}
function QuestionBlock({ scenarioId, index, question }) {
	const [hintOpen, setHintOpen] = (0, import_react.useState)(false);
	const note = useProgress((s) => s.notes[scenarioId]?.[question.id] ?? "");
	const setNote = useProgress((s) => s.setNote);
	const isRevealed = useProgress((s) => Boolean(s.revealed[scenarioId]?.includes(question.id)));
	const reveal = useProgress((s) => s.reveal);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-surface p-5 shadow-[var(--shadow-border)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs font-medium uppercase tracking-wider text-subtle",
				children: ["Question ", index]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-1.5 text-lg text-fg",
				children: question.prompt
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setHintOpen((v) => !v),
				className: "mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm text-accent",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "size-3.5" }),
					hintOpen ? "Hide hint" : "Need a hint?",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `size-3.5 transition-transform duration-150 ${hintOpen ? "rotate-180" : ""}` })
				]
			}),
			hintOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: question.hint
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-2 block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-medium uppercase tracking-wider text-subtle",
					children: "Your take (optional)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					className: "mt-2",
					value: note,
					onChange: (e) => setNote(scenarioId, question.id, e.target.value),
					placeholder: "Write a few sentences, then compare with the model answer."
				})]
			}),
			isRevealed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 space-y-3 rounded-md bg-elevated p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-wider text-accent",
					children: "Short answer"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1.5 text-sm leading-relaxed text-fg",
					children: question.shortAnswer
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-wider text-subtle",
					children: "Why this is right"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1.5 text-sm leading-relaxed text-muted",
					children: question.why
				})] })]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				variant: "secondary",
				className: "mt-4",
				onClick: () => reveal(scenarioId, question.id),
				children: "Show model answer"
			})
		]
	});
}
//#endregion
export { ScenarioPage as component };
