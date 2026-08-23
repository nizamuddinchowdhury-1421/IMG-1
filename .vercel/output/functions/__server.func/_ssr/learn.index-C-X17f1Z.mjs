import { b as require_jsx_runtime, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as Check, p as Clock } from "../_libs/lucide-react.mjs";
import { i as cn } from "./router-BIPANTIv.mjs";
import { n as useProgress, t as Badge } from "./progress-BImrVPlp.mjs";
import { r as lessons } from "./lessons-D738Fiza.mjs";
import { t as useHydrated } from "./use-hydrated-BRQLb_xd.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/learn.index-C-X17f1Z.js
var import_jsx_runtime = require_jsx_runtime();
function LearnIndex() {
	const hydrated = useHydrated();
	const done = useProgress((s) => s.lessonsDone);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-medium uppercase tracking-wider text-subtle",
			children: "Lessons"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 text-3xl text-fg md:text-4xl",
			children: "Learn the basics"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 max-w-xl text-muted",
			children: "Ten short reads. Simple language, an everyday picture, then a few things to remember. Mark a lesson complete when it makes sense — then try the matching scenario."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mt-8 grid gap-3",
			children: lessons.map((lesson) => {
				const complete = hydrated && done.includes(lesson.slug);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/learn/$slug",
					params: { slug: lesson.slug },
					className: cn("flex gap-4 rounded-xl bg-surface p-4 shadow-[var(--shadow-border)] transition-[box-shadow] duration-150 hover:shadow-[var(--shadow-border-hover)] sm:p-5"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-md font-display text-sm", complete ? "bg-success/15 text-success" : "bg-elevated text-muted"),
						children: complete ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }) : lesson.number
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-lg text-fg",
									children: lesson.title
								}), complete ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									tone: "success",
									children: "Done"
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-sm text-muted",
								children: lesson.oneSentence
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-2 inline-flex items-center gap-1 text-xs text-subtle",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3.5" }),
									lesson.minutes,
									" min"
								]
							})
						]
					})]
				}) }, lesson.slug);
			})
		})
	] });
}
//#endregion
export { LearnIndex as component };
