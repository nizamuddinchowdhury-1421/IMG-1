import { b as require_jsx_runtime, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as Check, p as Clock } from "../_libs/lucide-react.mjs";
import { i as cn } from "./router-BIPANTIv.mjs";
import { n as useProgress, t as Badge } from "./progress-BImrVPlp.mjs";
import { n as scenarios } from "./scenarios-B4B8OVYr.mjs";
import { t as useHydrated } from "./use-hydrated-BRQLb_xd.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scenarios.index-WbBXouB8.js
var import_jsx_runtime = require_jsx_runtime();
function ScenariosIndex() {
	const hydrated = useHydrated();
	const done = useProgress((s) => s.scenariosDone);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-medium uppercase tracking-wider text-subtle",
			children: "Scenarios"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 text-3xl text-fg md:text-4xl",
			children: "Workplace stories, with answers"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 max-w-xl text-muted",
			children: "Read a short case. Write your take if you want. Then open the model answer — a short line first, then why it is right."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mt-8 grid gap-3",
			children: scenarios.map((s, i) => {
				const complete = hydrated && done.includes(s.id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/scenarios/$id",
					params: { id: s.id },
					className: "flex gap-4 rounded-xl bg-surface p-4 shadow-[var(--shadow-border)] transition-[box-shadow] duration-150 hover:shadow-[var(--shadow-border-hover)] sm:p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-md font-display text-sm", complete ? "bg-success/15 text-success" : "bg-elevated text-muted"),
						children: complete ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }) : String(i + 1).padStart(2, "0")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-lg text-fg",
									children: s.title
								}), complete ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									tone: "success",
									children: "Done"
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-2 flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: s.industry }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									tone: "accent",
									children: s.pillar
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-2 block text-sm text-muted",
								children: [s.questions.length, " questions · model answers included"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-2 inline-flex items-center gap-1 text-xs text-subtle",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3.5" }),
									s.minutes,
									" min"
								]
							})
						]
					})]
				}) }, s.id);
			})
		})
	] });
}
//#endregion
export { ScenariosIndex as component };
