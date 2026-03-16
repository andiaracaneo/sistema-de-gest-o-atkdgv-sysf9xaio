import { d as require_jsx_runtime, f as require_react, h as __toESM, t as Button } from "./button-aGNdR3KN.js";
import "./react-dom-CJryXle7.js";
import { t as createLucideIcon } from "./createLucideIcon-DMnYI1W8.js";
import { t as Award } from "./award-Co8ykp_N.js";
import { t as CircleCheck } from "./circle-check-C4aYbUhq.js";
import { n as Clock, t as TriangleAlert } from "./triangle-alert-D1dsoDcB.js";
import { n as Pie, r as FileDown, t as PieChart } from "./PieChart-CRlYkEZf.js";
import { t as ShieldCheck } from "./shield-check-CAdGh_ow.js";
import { t as TrendingUp } from "./trending-up-D-io_GEH.js";
import { F as Navigate, L as useNavigate, M as useAppStore, c as CardDescription, d as CardTitle, i as TabsTrigger, n as TabsContent, o as Card, r as TabsList, s as CardContent, t as Tabs, u as CardHeader } from "./index-B7LwTWVe.js";
import { O as Cell, a as ChartTooltipContent, c as YAxis, d as Bar, i as ChartTooltip, l as XAxis, n as ChartLegend, o as BarChart, r as ChartLegendContent, t as ChartContainer, u as CartesianGrid } from "./chart-Bb5dxXEv.js";
import { t as Badge } from "./badge-CyVnZgF9.js";
var TrendingDown = createLucideIcon("trending-down", [["path", {
	d: "M16 17h6v-6",
	key: "t6n2it"
}], ["path", {
	d: "m22 17-8.5-8.5-5 5L2 7",
	key: "x473p"
}]]);
//#endregion
//#region src/pages/exams/MasterEvaluationList.tsx
var import_jsx_runtime = require_jsx_runtime();
function MasterEvaluationList({ exams }) {
	const navigate = useNavigate();
	const pending = exams.filter((e) => e.status === "theory_done" || e.status === "evaluated");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		"data-uid": "src/pages/exams/MasterEvaluationList.tsx:13:5",
		"data-prohibitions": "[editContent]",
		className: "shadow-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
			"data-uid": "src/pages/exams/MasterEvaluationList.tsx:14:7",
			"data-prohibitions": "[editContent]",
			className: "bg-slate-50 border-b pb-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
				"data-uid": "src/pages/exams/MasterEvaluationList.tsx:15:9",
				"data-prohibitions": "[editContent]",
				className: "text-lg flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
						"data-uid": "src/pages/exams/MasterEvaluationList.tsx:16:11",
						"data-prohibitions": "[editContent]",
						className: "w-5 h-5 text-primary"
					}),
					"Avaliações Pendentes da Mestra (",
					pending.length,
					")"
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			"data-uid": "src/pages/exams/MasterEvaluationList.tsx:20:7",
			"data-prohibitions": "[editContent]",
			className: "pt-6 space-y-4",
			children: pending.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/pages/exams/MasterEvaluationList.tsx:22:11",
				"data-prohibitions": "[]",
				className: "text-slate-500 text-center py-10 bg-slate-50 rounded-lg border border-dashed",
				children: "Nenhum exame pendente de avaliação final."
			}) : pending.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/pages/exams/MasterEvaluationList.tsx:27:13",
				"data-prohibitions": "[editContent]",
				className: "flex flex-col sm:flex-row justify-between sm:items-center p-4 border rounded-lg gap-4 bg-white shadow-sm hover:border-indigo-300 transition-colors",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/pages/exams/MasterEvaluationList.tsx:31:15",
					"data-prohibitions": "[editContent]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-uid": "src/pages/exams/MasterEvaluationList.tsx:32:17",
						"data-prohibitions": "[editContent]",
						className: "font-bold text-lg text-slate-800",
						children: e.studentName
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						"data-uid": "src/pages/exams/MasterEvaluationList.tsx:33:17",
						"data-prohibitions": "[editContent]",
						className: "text-sm font-medium text-slate-500 mt-0.5",
						children: [
							e.currentBelt,
							" ➔ ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-uid": "src/pages/exams/MasterEvaluationList.tsx:34:37",
								"data-prohibitions": "[editContent]",
								className: "text-indigo-600",
								children: e.targetBelt
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/pages/exams/MasterEvaluationList.tsx:37:15",
					"data-prohibitions": "[]",
					className: "flex gap-3 items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
						"data-uid": "src/pages/exams/MasterEvaluationList.tsx:38:17",
						"data-prohibitions": "[]",
						variant: "secondary",
						className: "gap-1 bg-amber-100 text-amber-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
							"data-uid": "src/pages/exams/MasterEvaluationList.tsx:39:19",
							"data-prohibitions": "[editContent]",
							className: "w-3 h-3"
						}), " Aguardando"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						"data-uid": "src/pages/exams/MasterEvaluationList.tsx:41:17",
						"data-prohibitions": "[]",
						onClick: () => navigate(`/exames/avaliacao/${e.id}`),
						className: "bg-indigo-600 hover:bg-indigo-700 shadow-sm",
						children: "Avaliar Exame"
					})]
				})]
			}, e.id))
		})]
	});
}
//#endregion
//#region src/components/dashboard/SpecialAttentionPanel.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function SpecialAttentionPanel({ scopedExams }) {
	const { users } = useAppStore();
	const alerts = (0, import_react.useMemo)(() => {
		const list = [];
		const examsByStudent = {};
		scopedExams.forEach((e) => {
			if (e.criteriaDetails) {
				if (!examsByStudent[e.studentId]) examsByStudent[e.studentId] = [];
				examsByStudent[e.studentId].push(e);
			}
		});
		Object.entries(examsByStudent).forEach(([studentId, userExams]) => {
			if (userExams.length >= 2) {
				userExams.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
				const last = userExams[userExams.length - 1];
				const prev = userExams[userExams.length - 2];
				const failingItems = [];
				Object.entries(last.criteriaDetails).forEach(([key, currentVal]) => {
					const prevVal = prev.criteriaDetails[key];
					if (prevVal && currentVal.score < 7 && prevVal.score < 7) failingItems.push(key);
				});
				if (failingItems.length > 0) {
					const student = users.find((u) => u.id === studentId);
					if (student) list.push({
						student,
						items: failingItems,
						lastExamDate: last.date
					});
				}
			}
		});
		return list;
	}, [scopedExams, users]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		"data-uid": "src/components/dashboard/SpecialAttentionPanel.tsx:56:5",
		"data-prohibitions": "[editContent]",
		className: "border-red-100 shadow-sm overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
			"data-uid": "src/components/dashboard/SpecialAttentionPanel.tsx:57:7",
			"data-prohibitions": "[]",
			className: "bg-red-50/70 pb-3 border-b border-red-100",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
				"data-uid": "src/components/dashboard/SpecialAttentionPanel.tsx:58:9",
				"data-prohibitions": "[]",
				className: "text-red-800 flex items-center gap-2 text-lg",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					"data-uid": "src/components/dashboard/SpecialAttentionPanel.tsx:59:11",
					"data-prohibitions": "[editContent]",
					className: "w-5 h-5 text-red-600"
				}), " Painel de Atenção Especial"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				"data-uid": "src/components/dashboard/SpecialAttentionPanel.tsx:61:9",
				"data-prohibitions": "[]",
				className: "text-xs text-red-700/80 mt-1",
				children: "Alunos com notas consecutivas abaixo da média (Menor que 7) nos mesmos itens técnicos."
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			"data-uid": "src/components/dashboard/SpecialAttentionPanel.tsx:65:7",
			"data-prohibitions": "[editContent]",
			className: "pt-4 space-y-3",
			children: alerts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/components/dashboard/SpecialAttentionPanel.tsx:67:11",
				"data-prohibitions": "[]",
				className: "text-sm text-slate-500 text-center py-6 bg-slate-50 rounded-lg border border-dashed",
				children: "Nenhum aluno requerendo atenção especial recorrente no momento."
			}) : alerts.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/components/dashboard/SpecialAttentionPanel.tsx:72:13",
				"data-prohibitions": "[editContent]",
				className: "flex flex-col sm:flex-row justify-between sm:items-center p-4 bg-white border border-red-200 rounded-lg gap-3 shadow-sm hover:border-red-300 transition-colors",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/components/dashboard/SpecialAttentionPanel.tsx:76:15",
					"data-prohibitions": "[editContent]",
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-uid": "src/components/dashboard/SpecialAttentionPanel.tsx:77:17",
						"data-prohibitions": "[]",
						className: "bg-red-100 p-2 rounded-full mt-0.5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingDown, {
							"data-uid": "src/components/dashboard/SpecialAttentionPanel.tsx:78:19",
							"data-prohibitions": "[editContent]",
							className: "w-4 h-4 text-red-600"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/components/dashboard/SpecialAttentionPanel.tsx:80:17",
						"data-prohibitions": "[editContent]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								"data-uid": "src/components/dashboard/SpecialAttentionPanel.tsx:81:19",
								"data-prohibitions": "[editContent]",
								className: "font-bold text-slate-800",
								children: a.student.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								"data-uid": "src/components/dashboard/SpecialAttentionPanel.tsx:82:19",
								"data-prohibitions": "[]",
								className: "text-xs font-medium text-red-600 mt-1 uppercase tracking-wider",
								children: "Dificuldade Crônica em:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"data-uid": "src/components/dashboard/SpecialAttentionPanel.tsx:85:19",
								"data-prohibitions": "[editContent]",
								className: "flex flex-wrap gap-1 mt-1.5",
								children: a.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									"data-uid": "src/components/dashboard/SpecialAttentionPanel.tsx:87:23",
									"data-prohibitions": "[editContent]",
									variant: "outline",
									className: "border-red-200 text-red-800 bg-red-50 text-[10px]",
									children: item
								}, item))
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					"data-uid": "src/components/dashboard/SpecialAttentionPanel.tsx:98:15",
					"data-prohibitions": "[]",
					className: "w-fit shrink-0 bg-red-600 hover:bg-red-700",
					children: "Foco em Treino"
				})]
			}, i))
		})]
	});
}
//#endregion
//#region src/pages/exams/MasterDashboard.tsx
function MasterDashboard({ exams }) {
	const evaluated = exams.filter((e) => e.status === "approved" || e.status === "rejected");
	const approved = evaluated.filter((e) => e.status === "approved").length;
	const rejected = evaluated.length - approved;
	const pieData = [{
		name: "Aprovados",
		value: approved,
		fill: "hsl(var(--primary))"
	}, {
		name: "Em Desenvolvimento",
		value: rejected,
		fill: "hsl(var(--destructive))"
	}];
	const pieConfig = {
		Aprovados: {
			label: "Aprovados",
			color: "hsl(var(--primary))"
		},
		"Em Desenvolvimento": {
			label: "Em Desenvolvimento",
			color: "hsl(var(--destructive))"
		}
	};
	const itemStats = (0, import_react.useMemo)(() => {
		const stats = {};
		evaluated.forEach((exam) => {
			if (exam.criteriaDetails) Object.entries(exam.criteriaDetails).forEach(([key, val]) => {
				if (!stats[key]) stats[key] = {
					total: 0,
					count: 0
				};
				stats[key].total += val.score;
				stats[key].count += 1;
			});
		});
		return Object.entries(stats).map(([name, data]) => ({
			name,
			media: Number((data.total / data.count).toFixed(1))
		})).sort((a, b) => a.media - b.media);
	}, [evaluated]);
	const barConfig = { media: {
		label: "Nota Média",
		color: "hsl(var(--primary))"
	} };
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/exams/MasterDashboard.tsx:55:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/pages/exams/MasterDashboard.tsx:56:7",
			"data-prohibitions": "[editContent]",
			className: "grid gap-6 md:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				"data-uid": "src/pages/exams/MasterDashboard.tsx:57:9",
				"data-prohibitions": "[editContent]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					"data-uid": "src/pages/exams/MasterDashboard.tsx:58:11",
					"data-prohibitions": "[]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
						"data-uid": "src/pages/exams/MasterDashboard.tsx:59:13",
						"data-prohibitions": "[]",
						className: "text-lg flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {
							"data-uid": "src/pages/exams/MasterDashboard.tsx:60:15",
							"data-prohibitions": "[editContent]",
							className: "w-5 h-5 text-primary"
						}), " Taxa de Aprovação"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
						"data-uid": "src/pages/exams/MasterDashboard.tsx:62:13",
						"data-prohibitions": "[]",
						children: "Visão geral de alunos aprovados vs em desenvolvimento."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					"data-uid": "src/pages/exams/MasterDashboard.tsx:66:11",
					"data-prohibitions": "[editContent]",
					children: evaluated.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-uid": "src/pages/exams/MasterDashboard.tsx:68:15",
						"data-prohibitions": "[]",
						className: "text-center py-10 text-muted-foreground bg-slate-50 rounded-lg border border-dashed",
						children: "Nenhuma avaliação concluída ainda."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-uid": "src/pages/exams/MasterDashboard.tsx:72:15",
						"data-prohibitions": "[editContent]",
						className: "h-[280px] w-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartContainer, {
							"data-uid": "src/pages/exams/MasterDashboard.tsx:73:17",
							"data-prohibitions": "[editContent]",
							config: pieConfig,
							className: "h-full w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, {
								"data-uid": "src/pages/exams/MasterDashboard.tsx:74:19",
								"data-prohibitions": "[editContent]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
										"data-uid": "src/pages/exams/MasterDashboard.tsx:75:21",
										"data-prohibitions": "[editContent]",
										data: pieData,
										dataKey: "value",
										nameKey: "name",
										cx: "50%",
										cy: "50%",
										innerRadius: 65,
										outerRadius: 90,
										paddingAngle: 3,
										children: pieData.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, {
											"data-uid": "src/pages/exams/MasterDashboard.tsx:86:25",
											"data-prohibitions": "[editContent]",
											fill: entry.fill
										}, `cell-${index}`))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, {
										"data-uid": "src/pages/exams/MasterDashboard.tsx:89:21",
										"data-prohibitions": "[editContent]",
										content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltipContent, {
											"data-uid": "src/pages/exams/MasterDashboard.tsx:89:44",
											"data-prohibitions": "[editContent]"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartLegend, {
										"data-uid": "src/pages/exams/MasterDashboard.tsx:90:21",
										"data-prohibitions": "[editContent]",
										content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartLegendContent, {
											"data-uid": "src/pages/exams/MasterDashboard.tsx:90:43",
											"data-prohibitions": "[editContent]"
										})
									})
								]
							})
						})
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				"data-uid": "src/pages/exams/MasterDashboard.tsx:98:9",
				"data-prohibitions": "[editContent]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					"data-uid": "src/pages/exams/MasterDashboard.tsx:99:11",
					"data-prohibitions": "[]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
						"data-uid": "src/pages/exams/MasterDashboard.tsx:100:13",
						"data-prohibitions": "[]",
						className: "text-lg flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
							"data-uid": "src/pages/exams/MasterDashboard.tsx:101:15",
							"data-prohibitions": "[editContent]",
							className: "w-5 h-5 text-primary"
						}), " Análise de Dificuldade"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
						"data-uid": "src/pages/exams/MasterDashboard.tsx:103:13",
						"data-prohibitions": "[]",
						children: "Média de notas por item técnico (do menor para o maior)."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					"data-uid": "src/pages/exams/MasterDashboard.tsx:107:11",
					"data-prohibitions": "[editContent]",
					children: itemStats.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-uid": "src/pages/exams/MasterDashboard.tsx:109:15",
						"data-prohibitions": "[]",
						className: "text-center py-10 text-muted-foreground bg-slate-50 rounded-lg border border-dashed",
						children: "Sem dados suficientes para análise."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-uid": "src/pages/exams/MasterDashboard.tsx:113:15",
						"data-prohibitions": "[editContent]",
						className: "h-[280px] w-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartContainer, {
							"data-uid": "src/pages/exams/MasterDashboard.tsx:114:17",
							"data-prohibitions": "[editContent]",
							config: barConfig,
							className: "h-full w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
								"data-uid": "src/pages/exams/MasterDashboard.tsx:115:19",
								"data-prohibitions": "[editContent]",
								data: itemStats,
								layout: "vertical",
								margin: {
									left: 0,
									right: 20,
									top: 0,
									bottom: 0
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										"data-uid": "src/pages/exams/MasterDashboard.tsx:120:21",
										"data-prohibitions": "[editContent]",
										strokeDasharray: "3 3",
										horizontal: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										"data-uid": "src/pages/exams/MasterDashboard.tsx:121:21",
										"data-prohibitions": "[editContent]",
										type: "number",
										domain: [0, 10],
										hide: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										"data-uid": "src/pages/exams/MasterDashboard.tsx:122:21",
										"data-prohibitions": "[editContent]",
										dataKey: "name",
										type: "category",
										width: 110,
										tick: { fontSize: 11 }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, {
										"data-uid": "src/pages/exams/MasterDashboard.tsx:123:21",
										"data-prohibitions": "[editContent]",
										content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltipContent, {
											"data-uid": "src/pages/exams/MasterDashboard.tsx:123:44",
											"data-prohibitions": "[editContent]"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
										"data-uid": "src/pages/exams/MasterDashboard.tsx:124:21",
										"data-prohibitions": "[editContent]",
										dataKey: "media",
										fill: "var(--color-media)",
										radius: [
											0,
											4,
											4,
											0
										],
										barSize: 20,
										children: itemStats.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, {
											"data-uid": "src/pages/exams/MasterDashboard.tsx:131:25",
											"data-prohibitions": "[editContent]",
											fill: entry.media < 7 ? "hsl(var(--destructive))" : "hsl(var(--primary))"
										}, `cell-${index}`))
									})
								]
							})
						})
					})
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpecialAttentionPanel, {
			"data-uid": "src/pages/exams/MasterDashboard.tsx:145:7",
			"data-prohibitions": "[editContent]",
			scopedExams: exams
		})]
	});
}
//#endregion
//#region src/pages/exams/MasterEvaluation.tsx
function MasterEvaluation() {
	const { user, exams } = useAppStore();
	if (user?.role !== "master") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, {
		"data-uid": "src/pages/exams/MasterEvaluation.tsx:13:12",
		"data-prohibitions": "[editContent]",
		to: "/dashboard",
		replace: true
	});
	const pendingExamsCount = exams.filter((e) => e.status === "theory_done").length;
	const exportAta = () => {
		const html = `
      <html>
        <head>
          <title>Ata de Exame</title>
          <style>
            body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 40px; color: #1e293b; background: #fff; }
            .header { text-align: center; margin-bottom: 40px; }
            h1 { color: #0f172a; margin-bottom: 8px; font-size: 24px; }
            h2 { color: #64748b; font-weight: normal; font-size: 18px; margin-top: 0; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 13px; }
            th, td { border: 1px solid #cbd5e1; padding: 12px; text-align: left; vertical-align: top; }
            th { background-color: #f1f5f9; color: #334155; font-weight: 600; text-transform: uppercase; font-size: 12px; }
            .approved { color: #15803d; font-weight: bold; }
            .rejected { color: #b91c1c; font-weight: bold; }
            .signature { margin-top: 100px; text-align: center; }
            .signature-line { width: 250px; border-bottom: 1px solid #0f172a; margin: 0 auto 10px; }
            .signature p { margin: 4px 0; color: #475569; font-size: 14px; }
            .item-row { margin-bottom: 6px; padding-bottom: 6px; border-bottom: 1px dashed #e2e8f0; }
            .item-row:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Associação de Taekwondo da Grande Vitória</h1>
            <h2>Ata Oficial de Exame - 1º Exame de 2026</h2>
          </div>
          <table>
            <thead>
              <tr>
                <th>Aluno</th>
                <th>Faixa Atual</th>
                <th>Nova Faixa</th>
                <th>Avaliação dos Itens Técnicos</th>
                <th style="text-align:center">Média</th>
                <th>Resultado Final</th>
              </tr>
            </thead>
            <tbody>
              ${exams.filter((e) => e.status === "approved" || e.status === "rejected").map((e) => {
			const details = e.criteriaDetails ? Object.entries(e.criteriaDetails).map(([k, v]) => `
                        <div class="item-row">
                          <strong>${k}:</strong> ${v.score} 
                          <span style="color:#64748b; font-size:11px;">— ${v.comment || "S/ Obs."}</span>
                        </div>
                      `).join("") : "Sem registros específicos";
			const statusClass = e.status === "approved" ? "approved" : "rejected";
			const statusText = e.status === "approved" ? "APROVADO" : "REPROVADO";
			return `
                  <tr>
                    <td><strong>${e.studentName}</strong></td>
                    <td>${e.currentBelt}</td>
                    <td>${e.targetBelt}</td>
                    <td>${details}</td>
                    <td style="text-align: center; font-weight: bold;">${e.practicalScore || 0}</td>
                    <td class="${statusClass}">${statusText}</td>
                  </tr>
                `;
		}).join("")}
            </tbody>
          </table>
          <div class="signature">
            <div class="signature-line"></div>
            <p><strong>Mestra Manuela Feliz</strong></p>
            <p>Avaliadora Oficial - Faixa Preta</p>
          </div>
        </body>
      </html>
    `;
		const printWin = window.open("", "_blank");
		if (printWin) {
			printWin.document.write(html);
			printWin.document.close();
			printWin.focus();
			setTimeout(() => {
				printWin.print();
			}, 250);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/exams/MasterEvaluation.tsx:108:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-6 max-w-6xl mx-auto pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/pages/exams/MasterEvaluation.tsx:109:7",
			"data-prohibitions": "[]",
			className: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/pages/exams/MasterEvaluation.tsx:110:9",
				"data-prohibitions": "[]",
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, {
					"data-uid": "src/pages/exams/MasterEvaluation.tsx:111:11",
					"data-prohibitions": "[editContent]",
					className: "w-8 h-8 text-primary"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/pages/exams/MasterEvaluation.tsx:112:11",
					"data-prohibitions": "[]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						"data-uid": "src/pages/exams/MasterEvaluation.tsx:113:13",
						"data-prohibitions": "[]",
						className: "text-2xl font-bold tracking-tight",
						children: "Painel da Mestra"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-uid": "src/pages/exams/MasterEvaluation.tsx:114:13",
						"data-prohibitions": "[]",
						className: "text-muted-foreground",
						children: "Área exclusiva de avaliação e análise de exames"
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				"data-uid": "src/pages/exams/MasterEvaluation.tsx:117:9",
				"data-prohibitions": "[]",
				onClick: exportAta,
				className: "bg-primary hover:bg-primary/90 shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, {
					"data-uid": "src/pages/exams/MasterEvaluation.tsx:118:11",
					"data-prohibitions": "[editContent]",
					className: "w-4 h-4 mr-2"
				}), "Exportar Ata (PDF)"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			"data-uid": "src/pages/exams/MasterEvaluation.tsx:123:7",
			"data-prohibitions": "[editContent]",
			defaultValue: "avaliacoes",
			className: "w-full",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
					"data-uid": "src/pages/exams/MasterEvaluation.tsx:124:9",
					"data-prohibitions": "[editContent]",
					className: "mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						"data-uid": "src/pages/exams/MasterEvaluation.tsx:125:11",
						"data-prohibitions": "[editContent]",
						value: "avaliacoes",
						className: "relative pr-6",
						children: ["Avaliações Pendentes", pendingExamsCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							"data-uid": "src/pages/exams/MasterEvaluation.tsx:128:15",
							"data-prohibitions": "[]",
							className: "absolute top-2 right-2 flex h-2.5 w-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-uid": "src/pages/exams/MasterEvaluation.tsx:129:17",
								"data-prohibitions": "[]",
								className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-uid": "src/pages/exams/MasterEvaluation.tsx:130:17",
								"data-prohibitions": "[]",
								className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						"data-uid": "src/pages/exams/MasterEvaluation.tsx:134:11",
						"data-prohibitions": "[]",
						value: "dashboard",
						children: "Dashboard de Desempenho"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					"data-uid": "src/pages/exams/MasterEvaluation.tsx:136:9",
					"data-prohibitions": "[]",
					value: "avaliacoes",
					className: "mt-0 outline-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MasterEvaluationList, {
						"data-uid": "src/pages/exams/MasterEvaluation.tsx:137:11",
						"data-prohibitions": "[editContent]",
						exams
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					"data-uid": "src/pages/exams/MasterEvaluation.tsx:139:9",
					"data-prohibitions": "[]",
					value: "dashboard",
					className: "mt-0 outline-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MasterDashboard, {
						"data-uid": "src/pages/exams/MasterEvaluation.tsx:140:11",
						"data-prohibitions": "[editContent]",
						exams
					})
				})
			]
		})]
	});
}
//#endregion
export { MasterEvaluation as default };

//# sourceMappingURL=MasterEvaluation-CVxNs7md.js.map