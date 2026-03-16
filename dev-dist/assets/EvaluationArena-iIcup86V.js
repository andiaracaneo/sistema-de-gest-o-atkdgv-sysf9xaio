import { d as require_jsx_runtime, t as Button } from "./button-aGNdR3KN.js";
import "./react-dom-CJryXle7.js";
import { t as createLucideIcon } from "./createLucideIcon-DMnYI1W8.js";
import { t as CircleCheck } from "./circle-check-C4aYbUhq.js";
import { t as Star } from "./star-DSfMgQ2U.js";
import { L as useNavigate, M as useAppStore, R as useParams, o as Card, s as CardContent } from "./index-DN05H3Ke.js";
import { t as Progress } from "./progress-BisGyxUb.js";
var User = createLucideIcon("user", [["path", {
	d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
	key: "975kel"
}], ["circle", {
	cx: "12",
	cy: "7",
	r: "4",
	key: "17ys0d"
}]]);
//#endregion
//#region src/pages/exams/EvaluationArena.tsx
var import_jsx_runtime = require_jsx_runtime();
var CATEGORIES = [
	"Poomsae",
	"Chute",
	"Defesa",
	"Sambô",
	"Geral"
];
function EvaluationArena() {
	const { id } = useParams();
	const navigate = useNavigate();
	const { exams, user, evaluateExamArenaItem } = useAppStore();
	const exam = exams.find((e) => e.id === id);
	if (!exam || !user) return null;
	const evaluations = exam.arenaEvaluations || {};
	const completedCount = Object.keys(evaluations).length;
	const progress = completedCount / CATEGORIES.length * 100;
	const isComplete = completedCount === CATEGORIES.length;
	const handleScore = (cat, score) => {
		evaluateExamArenaItem(exam.id, cat, score, "", user.name);
	};
	if (isComplete) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/exams/EvaluationArena.tsx:30:7",
		"data-prohibitions": "[]",
		className: "max-w-4xl mx-auto space-y-6 pb-10 pt-20 text-center animate-fade-in-up",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/pages/exams/EvaluationArena.tsx:31:9",
				"data-prohibitions": "[]",
				className: "bg-green-100 p-6 rounded-full inline-block mb-4 shadow-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
					"data-uid": "src/pages/exams/EvaluationArena.tsx:32:11",
					"data-prohibitions": "[editContent]",
					className: "w-20 h-20 text-green-600"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				"data-uid": "src/pages/exams/EvaluationArena.tsx:34:9",
				"data-prohibitions": "[]",
				className: "text-4xl font-bold text-slate-800 tracking-tight",
				children: "Avaliação Concluída!"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				"data-uid": "src/pages/exams/EvaluationArena.tsx:35:9",
				"data-prohibitions": "[]",
				className: "text-xl text-slate-600 max-w-2xl mx-auto mt-4",
				children: "Todas as 5 áreas técnicas foram validadas com sucesso. O sistema liberou automaticamente a etapa de pagamento para o aluno."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/pages/exams/EvaluationArena.tsx:39:9",
				"data-prohibitions": "[]",
				className: "pt-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					"data-uid": "src/pages/exams/EvaluationArena.tsx:40:11",
					"data-prohibitions": "[]",
					size: "lg",
					className: "px-8 text-lg",
					onClick: () => navigate("/exames"),
					children: "Voltar aos Exames"
				})
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/exams/EvaluationArena.tsx:49:5",
		"data-prohibitions": "[editContent]",
		className: "max-w-4xl mx-auto space-y-6 pb-10 animate-fade-in-up",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/pages/exams/EvaluationArena.tsx:50:7",
			"data-prohibitions": "[editContent]",
			className: "flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-slate-200",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/pages/exams/EvaluationArena.tsx:51:9",
				"data-prohibitions": "[editContent]",
				className: "flex items-center gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-uid": "src/pages/exams/EvaluationArena.tsx:52:11",
					"data-prohibitions": "[]",
					className: "bg-indigo-100 p-3 rounded-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {
						"data-uid": "src/pages/exams/EvaluationArena.tsx:53:13",
						"data-prohibitions": "[editContent]",
						className: "w-6 h-6 text-indigo-700"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/pages/exams/EvaluationArena.tsx:55:11",
					"data-prohibitions": "[editContent]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						"data-uid": "src/pages/exams/EvaluationArena.tsx:56:13",
						"data-prohibitions": "[editContent]",
						className: "text-2xl font-bold text-slate-800",
						children: exam.studentName
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						"data-uid": "src/pages/exams/EvaluationArena.tsx:57:13",
						"data-prohibitions": "[editContent]",
						className: "text-sm text-slate-500 font-medium",
						children: [
							"Faixa Atual: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-uid": "src/pages/exams/EvaluationArena.tsx:58:28",
								"data-prohibitions": "[editContent]",
								className: "font-bold",
								children: exam.currentBelt
							}),
							" ➔ Alvo:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-uid": "src/pages/exams/EvaluationArena.tsx:59:15",
								"data-prohibitions": "[editContent]",
								className: "font-bold text-indigo-700",
								children: exam.targetBelt
							})
						]
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/pages/exams/EvaluationArena.tsx:63:9",
				"data-prohibitions": "[editContent]",
				className: "text-right w-48 hidden sm:block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/pages/exams/EvaluationArena.tsx:64:11",
					"data-prohibitions": "[editContent]",
					className: "flex justify-between text-xs font-bold text-slate-600 mb-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"data-uid": "src/pages/exams/EvaluationArena.tsx:65:13",
						"data-prohibitions": "[]",
						children: "Progresso da Arena"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						"data-uid": "src/pages/exams/EvaluationArena.tsx:66:13",
						"data-prohibitions": "[editContent]",
						children: [
							completedCount,
							" / ",
							CATEGORIES.length
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
					"data-uid": "src/pages/exams/EvaluationArena.tsx:70:11",
					"data-prohibitions": "[editContent]",
					value: progress,
					className: "h-2.5 bg-slate-100 [&>div]:bg-indigo-600"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-uid": "src/pages/exams/EvaluationArena.tsx:74:7",
			"data-prohibitions": "[editContent]",
			className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
			children: CATEGORIES.map((cat) => {
				const currentScore = evaluations[cat]?.score || 0;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					"data-uid": "src/pages/exams/EvaluationArena.tsx:78:13",
					"data-prohibitions": "[editContent]",
					className: `relative overflow-hidden transition-all duration-300 ${currentScore > 0 ? "border-green-300 shadow-md bg-green-50/10" : "border-slate-200 hover:border-indigo-300 hover:shadow-md"}`,
					children: [currentScore > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-uid": "src/pages/exams/EvaluationArena.tsx:83:17",
						"data-prohibitions": "[]",
						className: "absolute top-0 right-0 bg-green-500 text-white p-1 rounded-bl-lg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
							"data-uid": "src/pages/exams/EvaluationArena.tsx:84:19",
							"data-prohibitions": "[editContent]",
							className: "w-4 h-4"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						"data-uid": "src/pages/exams/EvaluationArena.tsx:87:15",
						"data-prohibitions": "[editContent]",
						className: "p-6 flex flex-col items-center text-center space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								"data-uid": "src/pages/exams/EvaluationArena.tsx:88:17",
								"data-prohibitions": "[editContent]",
								className: "text-lg font-bold text-slate-700 tracking-tight",
								children: cat
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"data-uid": "src/pages/exams/EvaluationArena.tsx:89:17",
								"data-prohibitions": "[editContent]",
								className: "flex gap-1.5 justify-center w-full",
								children: [
									1,
									2,
									3,
									4,
									5
								].map((star) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									"data-uid": "src/pages/exams/EvaluationArena.tsx:91:21",
									"data-prohibitions": "[editContent]",
									onClick: () => handleScore(cat, star),
									className: "transition-transform hover:scale-125 focus:outline-none",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
										"data-uid": "src/pages/exams/EvaluationArena.tsx:96:23",
										"data-prohibitions": "[editContent]",
										className: `w-8 h-8 ${star <= currentScore ? "fill-yellow-400 text-yellow-500 drop-shadow-sm" : "fill-slate-100 text-slate-300"}`
									})
								}, star))
							}),
							currentScore > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								"data-uid": "src/pages/exams/EvaluationArena.tsx:103:19",
								"data-prohibitions": "[editContent]",
								className: "text-xs font-bold text-green-700 bg-green-100 px-3 py-1 rounded-md animate-in zoom-in",
								children: [
									"Avaliado: ",
									currentScore,
									" Estrelas"
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-uid": "src/pages/exams/EvaluationArena.tsx:107:19",
								"data-prohibitions": "[]",
								className: "text-xs text-slate-400 font-medium",
								children: "Aguardando Nota"
							})
						]
					})]
				}, cat);
			})
		})]
	});
}
//#endregion
export { EvaluationArena as default };

//# sourceMappingURL=EvaluationArena-iIcup86V.js.map