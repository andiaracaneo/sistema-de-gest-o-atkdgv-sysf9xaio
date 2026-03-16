import { d as require_jsx_runtime, t as Button } from "./button-aGNdR3KN.js";
import "./react-dom-CJryXle7.js";
import { t as TheoryExamInline } from "./TheoryExamInline-B4K7P5_x.js";
import { t as FileText } from "./file-text-8Oc2w0gB.js";
import { n as Lock } from "./textarea-C3u3IaRP.js";
import "./es2015-BrJABBFb.js";
import "./dist-CWG4qvS1.js";
import { F as Navigate, L as useNavigate, M as useAppStore, R as useParams, o as Card, s as CardContent } from "./index-CYyKR_J5.js";
import "./dialog-MxVNdKo2.js";
import { t as ExamMirrorDialog } from "./ExamMirrorDialog-DgwcR2Iz.js";
import "./progress-BisGyxUb.js";
//#region src/pages/exams/ExameTeorico.tsx
var import_jsx_runtime = require_jsx_runtime();
function ExameTeorico() {
	const { id } = useParams();
	const navigate = useNavigate();
	const { exams, user } = useAppStore();
	if (!user) return null;
	const exam = exams.find((e) => e.id === id);
	if (!exam) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, {
		"data-uid": "src/pages/exams/ExameTeorico.tsx:17:21",
		"data-prohibitions": "[editContent]",
		to: "/exames",
		replace: true
	});
	if (user.role === "student" && exam.studentId !== user.id) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, {
		"data-uid": "src/pages/exams/ExameTeorico.tsx:19:12",
		"data-prohibitions": "[editContent]",
		to: "/exames",
		replace: true
	});
	if ([
		"theory_done",
		"evaluated",
		"approved",
		"rejected"
	].includes(exam.status)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-uid": "src/pages/exams/ExameTeorico.tsx:26:7",
		"data-prohibitions": "[editContent]",
		className: "max-w-3xl mx-auto py-10 px-4 space-y-6 animate-in fade-in slide-in-from-bottom-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			"data-uid": "src/pages/exams/ExameTeorico.tsx:27:9",
			"data-prohibitions": "[editContent]",
			className: "border-indigo-200 shadow-sm text-center pt-8 overflow-hidden relative",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/pages/exams/ExameTeorico.tsx:28:11",
				"data-prohibitions": "[editContent]",
				className: "absolute top-0 left-0 w-full h-2 bg-indigo-500"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				"data-uid": "src/pages/exams/ExameTeorico.tsx:29:11",
				"data-prohibitions": "[editContent]",
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-uid": "src/pages/exams/ExameTeorico.tsx:30:13",
						"data-prohibitions": "[]",
						className: "bg-indigo-50 p-6 rounded-full inline-block mx-auto mb-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
							"data-uid": "src/pages/exams/ExameTeorico.tsx:31:15",
							"data-prohibitions": "[editContent]",
							className: "w-12 h-12 text-indigo-400"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/pages/exams/ExameTeorico.tsx:33:13",
						"data-prohibitions": "[]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							"data-uid": "src/pages/exams/ExameTeorico.tsx:34:15",
							"data-prohibitions": "[]",
							className: "text-2xl font-bold text-slate-800 mb-2",
							children: "Prova Submetida"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-uid": "src/pages/exams/ExameTeorico.tsx:35:15",
							"data-prohibitions": "[]",
							className: "text-slate-600 max-w-md mx-auto",
							children: "Este exame teórico já foi concluído e gerou uma nota final. Por regras de integridade de dados (Immutability), a prova encontra-se bloqueada (Somente Leitura)."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/pages/exams/ExameTeorico.tsx:42:13",
						"data-prohibitions": "[editContent]",
						className: "flex items-center justify-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"data-uid": "src/pages/exams/ExameTeorico.tsx:43:15",
							"data-prohibitions": "[]",
							className: "font-semibold text-slate-700",
							children: "Sua Nota:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							"data-uid": "src/pages/exams/ExameTeorico.tsx:44:15",
							"data-prohibitions": "[editContent]",
							className: "text-2xl font-black text-indigo-600",
							children: [exam.theoreticalScore, "%"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/pages/exams/ExameTeorico.tsx:47:13",
						"data-prohibitions": "[]",
						className: "flex justify-center gap-4 pt-4 border-t border-slate-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							"data-uid": "src/pages/exams/ExameTeorico.tsx:48:15",
							"data-prohibitions": "[]",
							variant: "outline",
							onClick: () => navigate("/exames"),
							className: "w-40",
							children: "Voltar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExamMirrorDialog, {
							"data-uid": "src/pages/exams/ExameTeorico.tsx:51:15",
							"data-prohibitions": "[]",
							exam,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								"data-uid": "src/pages/exams/ExameTeorico.tsx:52:17",
								"data-prohibitions": "[]",
								className: "w-48 bg-indigo-600 hover:bg-indigo-700",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
									"data-uid": "src/pages/exams/ExameTeorico.tsx:53:19",
									"data-prohibitions": "[editContent]",
									className: "w-4 h-4 mr-2"
								}), "Ver Espelho da Prova"]
							})
						})]
					})
				]
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-uid": "src/pages/exams/ExameTeorico.tsx:65:5",
		"data-prohibitions": "[]",
		className: "max-w-3xl mx-auto py-10 px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TheoryExamInline, {
			"data-uid": "src/pages/exams/ExameTeorico.tsx:66:7",
			"data-prohibitions": "[editContent]",
			examId: id,
			onComplete: () => navigate("/exames")
		})
	});
}
//#endregion
export { ExameTeorico as default };

//# sourceMappingURL=ExameTeorico-kCHFyjEZ.js.map