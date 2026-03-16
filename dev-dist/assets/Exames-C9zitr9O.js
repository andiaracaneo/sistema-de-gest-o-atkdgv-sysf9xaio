import { l as require_jsx_runtime, t as Button } from "./button-CtkNwNeZ.js";
import { t as createLucideIcon } from "./createLucideIcon-CgkHMTCU.js";
import { t as Award } from "./award-QW4zBRwn.js";
import { t as ChevronRight } from "./chevron-right-DowCSqxp.js";
import { t as CircleCheck } from "./circle-check-BHL7_2vX.js";
import { L as useNavigate, M as useAppStore, c as CardDescription, d as CardTitle, o as Card, s as CardContent, u as CardHeader } from "./index-DAB9nMuV.js";
import { t as Badge } from "./badge-C_w-cYjv.js";
import { t as ExamMirrorDialog } from "./ExamMirrorDialog-DctppJPd.js";
var CircleDashed = createLucideIcon("circle-dashed", [
	["path", {
		d: "M10.1 2.182a10 10 0 0 1 3.8 0",
		key: "5ilxe3"
	}],
	["path", {
		d: "M13.9 21.818a10 10 0 0 1-3.8 0",
		key: "11zvb9"
	}],
	["path", {
		d: "M17.609 3.721a10 10 0 0 1 2.69 2.7",
		key: "1iw5b2"
	}],
	["path", {
		d: "M2.182 13.9a10 10 0 0 1 0-3.8",
		key: "c0bmvh"
	}],
	["path", {
		d: "M20.279 17.609a10 10 0 0 1-2.7 2.69",
		key: "1ruxm7"
	}],
	["path", {
		d: "M21.818 10.1a10 10 0 0 1 0 3.8",
		key: "qkgqxc"
	}],
	["path", {
		d: "M3.721 6.391a10 10 0 0 1 2.7-2.69",
		key: "1mcia2"
	}],
	["path", {
		d: "M6.391 20.279a10 10 0 0 1-2.69-2.7",
		key: "1fvljs"
	}]
]);
//#endregion
//#region src/pages/Exames.tsx
var import_jsx_runtime = require_jsx_runtime();
var orderedBelts = [
	"Kids Branca",
	"Kids Amarela",
	"Kids Verde",
	"Kids Azul",
	"Kids Vermelha",
	"Branca",
	"Amarela",
	"Amarela Ponta Verde",
	"Verde",
	"Verde Ponta Azul",
	"Azul",
	"Azul Ponta Vermelha",
	"Vermelha",
	"Vermelha Ponta Preta",
	"Candidato a Faixa Preta",
	"Preta"
];
var getNextBelt = (current) => {
	const idx = orderedBelts.indexOf(current);
	if (idx === -1 || idx === orderedBelts.length - 1) return current;
	return orderedBelts[idx + 1];
};
function Exames() {
	const { user, exams } = useAppStore();
	const navigate = useNavigate();
	if (!user) return null;
	if (user.role === "student") {
		const activeExam = exams.filter((e) => e.studentId === user.id).find((e) => e.status !== "approved" && e.status !== "rejected");
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/pages/Exames.tsx:45:7",
			"data-prohibitions": "[editContent]",
			className: "max-w-4xl mx-auto space-y-6 animate-fade-in-up pb-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				"data-uid": "src/pages/Exames.tsx:46:9",
				"data-prohibitions": "[]",
				className: "text-3xl font-bold tracking-tight text-slate-800",
				children: "Meu Exame de Faixa"
			}), !activeExam ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				"data-uid": "src/pages/Exames.tsx:49:11",
				"data-prohibitions": "[]",
				className: "bg-indigo-50 border-indigo-100 shadow-sm overflow-hidden relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-uid": "src/pages/Exames.tsx:50:13",
					"data-prohibitions": "[]",
					className: "absolute -right-6 -top-6 opacity-10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, {
						"data-uid": "src/pages/Exames.tsx:51:15",
						"data-prohibitions": "[editContent]",
						className: "w-40 h-40"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					"data-uid": "src/pages/Exames.tsx:53:13",
					"data-prohibitions": "[]",
					className: "py-12 text-center space-y-4 relative z-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"data-uid": "src/pages/Exames.tsx:54:15",
							"data-prohibitions": "[]",
							className: "bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-sm mb-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, {
								"data-uid": "src/pages/Exames.tsx:55:17",
								"data-prohibitions": "[editContent]",
								className: "w-8 h-8 text-indigo-600"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							"data-uid": "src/pages/Exames.tsx:57:15",
							"data-prohibitions": "[]",
							className: "text-2xl font-bold text-indigo-900",
							children: "Avaliação Contínua Ativa"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-uid": "src/pages/Exames.tsx:58:15",
							"data-prohibitions": "[]",
							className: "text-indigo-700 max-w-md mx-auto font-medium",
							children: "Você já está inserido na fila de avaliação contínua do seu professor (Arena de Avaliação). Continue treinando firme, as avaliações ocorrem durante as aulas!"
						})
					]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				"data-uid": "src/pages/Exames.tsx:65:11",
				"data-prohibitions": "[editContent]",
				className: "shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					"data-uid": "src/pages/Exames.tsx:66:13",
					"data-prohibitions": "[]",
					className: "border-b bg-slate-50/50 pb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						"data-uid": "src/pages/Exames.tsx:67:15",
						"data-prohibitions": "[]",
						className: "text-xl",
						children: "Status da Graduação Atual"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
						"data-uid": "src/pages/Exames.tsx:68:15",
						"data-prohibitions": "[]",
						children: "Acompanhe o progresso da sua transição de faixa."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					"data-uid": "src/pages/Exames.tsx:70:13",
					"data-prohibitions": "[editContent]",
					className: "space-y-8 pt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/pages/Exames.tsx:71:15",
						"data-prohibitions": "[editContent]",
						className: "flex items-center justify-center gap-4 sm:gap-8 p-6 bg-slate-50 rounded-xl border border-slate-200",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Exames.tsx:72:17",
								"data-prohibitions": "[editContent]",
								className: "text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									"data-uid": "src/pages/Exames.tsx:73:19",
									"data-prohibitions": "[]",
									className: "text-xs sm:text-sm text-slate-500 font-bold uppercase tracking-wider mb-2",
									children: "Faixa Atual"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									"data-uid": "src/pages/Exames.tsx:76:19",
									"data-prohibitions": "[editContent]",
									className: "px-4 py-2 bg-white border-2 border-slate-200 rounded-md font-bold text-slate-800 shadow-sm",
									children: activeExam.currentBelt
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
								"data-uid": "src/pages/Exames.tsx:80:17",
								"data-prohibitions": "[editContent]",
								className: "w-8 h-8 text-slate-300"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Exames.tsx:81:17",
								"data-prohibitions": "[editContent]",
								className: "text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									"data-uid": "src/pages/Exames.tsx:82:19",
									"data-prohibitions": "[]",
									className: "text-xs sm:text-sm text-indigo-500 font-bold uppercase tracking-wider mb-2",
									children: "Próxima Faixa"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									"data-uid": "src/pages/Exames.tsx:85:19",
									"data-prohibitions": "[editContent]",
									className: "px-4 py-2 bg-indigo-50 border-2 border-indigo-200 rounded-md font-bold text-indigo-800 shadow-sm",
									children: activeExam.targetBelt
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/pages/Exames.tsx:91:15",
						"data-prohibitions": "[]",
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							"data-uid": "src/pages/Exames.tsx:92:17",
							"data-prohibitions": "[]",
							className: "font-bold text-slate-800 text-lg",
							children: "Etapas do Exame"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/pages/Exames.tsx:93:17",
							"data-prohibitions": "[]",
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusStep, {
									"data-uid": "src/pages/Exames.tsx:94:19",
									"data-prohibitions": "[editContent]",
									label: "Avaliação Prática (Arena do Mestre)",
									active: activeExam.status === "evaluating",
									done: [
										"authorized_for_payment",
										"payment_under_review",
										"theory_unlocked",
										"theory_done",
										"evaluated",
										"approved"
									].includes(activeExam.status)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusStep, {
									"data-uid": "src/pages/Exames.tsx:106:19",
									"data-prohibitions": "[editContent]",
									label: "Liberação e Pagamento da Taxa",
									active: ["authorized_for_payment", "payment_under_review"].includes(activeExam.status),
									done: [
										"theory_unlocked",
										"theory_done",
										"evaluated",
										"approved"
									].includes(activeExam.status),
									action: activeExam.status === "authorized_for_payment" ? () => navigate("/financeiro") : void 0,
									actionLabel: "Pagar Taxa"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusStep, {
									"data-uid": "src/pages/Exames.tsx:121:19",
									"data-prohibitions": "[editContent]",
									label: "Exame Teórico Online",
									active: activeExam.status === "theory_unlocked",
									done: [
										"theory_done",
										"evaluated",
										"approved"
									].includes(activeExam.status),
									action: activeExam.status === "theory_unlocked" ? () => navigate(`/exames/teorico/${activeExam.id}`) : void 0,
									actionLabel: "Iniciar Prova",
									extra: [
										"theory_done",
										"evaluated",
										"approved"
									].includes(activeExam.status) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/pages/Exames.tsx:133:25",
										"data-prohibitions": "[editContent]",
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											"data-uid": "src/pages/Exames.tsx:134:27",
											"data-prohibitions": "[editContent]",
											className: "text-sm font-bold text-green-800 bg-green-100 px-2.5 py-1 rounded",
											children: [
												"Nota: ",
												activeExam.theoreticalScore,
												"%"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExamMirrorDialog, {
											"data-uid": "src/pages/Exames.tsx:137:27",
											"data-prohibitions": "[]",
											exam: activeExam,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												"data-uid": "src/pages/Exames.tsx:138:29",
												"data-prohibitions": "[]",
												size: "sm",
												variant: "outline",
												className: "border-green-300 text-green-800 hover:bg-green-100 bg-white",
												children: "Ver Espelho da Prova"
											})
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusStep, {
									"data-uid": "src/pages/Exames.tsx:150:19",
									"data-prohibitions": "[editContent]",
									label: "Aprovação Final da Mestra",
									active: activeExam.status === "theory_done" || activeExam.status === "evaluated",
									done: activeExam.status === "approved"
								})
							]
						})]
					})]
				})]
			})]
		});
	}
	const relevantExams = exams.filter((e) => user.role === "admin" || user.role === "master" || user.role === "teacher" && e.status !== "approved" && e.status !== "rejected");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/Exames.tsx:174:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-6 animate-fade-in-up max-w-5xl mx-auto pb-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-uid": "src/pages/Exames.tsx:175:7",
			"data-prohibitions": "[]",
			className: "flex items-center justify-between",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				"data-uid": "src/pages/Exames.tsx:176:9",
				"data-prohibitions": "[]",
				className: "text-3xl font-bold tracking-tight text-slate-800",
				children: "Gestão de Exames"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			"data-uid": "src/pages/Exames.tsx:178:7",
			"data-prohibitions": "[editContent]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
				"data-uid": "src/pages/Exames.tsx:179:9",
				"data-prohibitions": "[]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					"data-uid": "src/pages/Exames.tsx:180:11",
					"data-prohibitions": "[]",
					children: "Exames em Andamento"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				"data-uid": "src/pages/Exames.tsx:182:9",
				"data-prohibitions": "[editContent]",
				children: relevantExams.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-uid": "src/pages/Exames.tsx:184:13",
					"data-prohibitions": "[]",
					className: "text-slate-500 text-center py-10 bg-slate-50 rounded-lg border border-dashed",
					children: "Nenhum exame ativo no momento."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-uid": "src/pages/Exames.tsx:188:13",
					"data-prohibitions": "[editContent]",
					className: "space-y-3",
					children: relevantExams.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/pages/Exames.tsx:190:17",
						"data-prohibitions": "[editContent]",
						className: "flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-slate-200 rounded-lg hover:border-primary/30 transition-colors bg-white shadow-sm gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/pages/Exames.tsx:194:19",
							"data-prohibitions": "[editContent]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								"data-uid": "src/pages/Exames.tsx:195:21",
								"data-prohibitions": "[editContent]",
								className: "font-bold text-slate-800 text-lg",
								children: e.studentName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								"data-uid": "src/pages/Exames.tsx:196:21",
								"data-prohibitions": "[editContent]",
								className: "text-sm text-slate-500 font-medium mt-0.5",
								children: [
									e.currentBelt,
									" ➔ ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"data-uid": "src/pages/Exames.tsx:197:41",
										"data-prohibitions": "[editContent]",
										className: "text-indigo-600",
										children: e.targetBelt
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/pages/Exames.tsx:200:19",
							"data-prohibitions": "[editContent]",
							className: "flex flex-wrap items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									"data-uid": "src/pages/Exames.tsx:201:21",
									"data-prohibitions": "[editContent]",
									variant: "secondary",
									className: "bg-slate-100 text-slate-700",
									children: e.status.replace(/_/g, " ")
								}),
								e.status === "evaluating" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									"data-uid": "src/pages/Exames.tsx:205:23",
									"data-prohibitions": "[]",
									size: "sm",
									onClick: () => navigate(`/exames/arena/${e.id}`),
									className: "bg-amber-500 hover:bg-amber-600 text-white shadow-sm",
									children: "Continuar Arena"
								}),
								e.status === "theory_done" && (user.role === "teacher" || user.role === "master") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									"data-uid": "src/pages/Exames.tsx:215:25",
									"data-prohibitions": "[]",
									size: "sm",
									onClick: () => navigate(`/exames/mestre`),
									className: "bg-indigo-600 hover:bg-indigo-700 shadow-sm",
									children: "Avaliação Final"
								})
							]
						})]
					}, e.id))
				})
			})]
		})]
	});
}
function StatusStep({ label, active, done, action, actionLabel, extra }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/Exames.tsx:250:5",
		"data-prohibitions": "[editContent]",
		className: `flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg border transition-all ${active ? "border-primary bg-primary/5 shadow-sm" : done ? "border-green-200 bg-green-50/50" : "border-slate-100 bg-slate-50 opacity-60"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/pages/Exames.tsx:253:7",
			"data-prohibitions": "[editContent]",
			className: "flex items-center gap-3",
			children: [done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
				"data-uid": "src/pages/Exames.tsx:255:11",
				"data-prohibitions": "[editContent]",
				className: "w-6 h-6 text-green-500 shrink-0"
			}) : active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleDashed, {
				"data-uid": "src/pages/Exames.tsx:257:11",
				"data-prohibitions": "[editContent]",
				className: "w-6 h-6 text-primary animate-spin shrink-0"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/pages/Exames.tsx:259:11",
				"data-prohibitions": "[editContent]",
				className: `w-6 h-6 rounded-full border-2 shrink-0 ${active ? "border-primary" : "border-slate-300"}`
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"data-uid": "src/pages/Exames.tsx:263:9",
				"data-prohibitions": "[editContent]",
				className: `font-semibold text-sm sm:text-base ${active ? "text-primary" : done ? "text-green-800" : "text-slate-500"}`,
				children: label
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/pages/Exames.tsx:269:7",
			"data-prohibitions": "[editContent]",
			className: "flex items-center gap-3 mt-3 sm:mt-0",
			children: [extra, action && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				"data-uid": "src/pages/Exames.tsx:272:11",
				"data-prohibitions": "[editContent]",
				size: "sm",
				onClick: action,
				className: `${active ? "bg-primary shadow-sm" : ""}`,
				children: actionLabel
			})]
		})]
	});
}
//#endregion
export { getNextBelt as n, orderedBelts as r, Exames as t };

//# sourceMappingURL=Exames-C9zitr9O.js.map