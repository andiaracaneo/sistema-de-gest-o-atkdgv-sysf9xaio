import { d as require_jsx_runtime, t as Button } from "./button-aGNdR3KN.js";
import { t as Check } from "./check-DNe63Jg1.js";
import { n as Clock, t as TriangleAlert } from "./triangle-alert-D1dsoDcB.js";
import { t as ShieldCheck } from "./shield-check-CAdGh_ow.js";
import { F as Navigate, M as useAppStore, N as toast, T as X, c as CardDescription, d as CardTitle, o as Card, s as CardContent, u as CardHeader } from "./index-DW0H7j3_.js";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-CAtWgI_5.js";
import { t as Badge } from "./badge-CyVnZgF9.js";
import { n as AlertDescription, r as AlertTitle, t as Alert } from "./alert-Duc9NIjn.js";
//#region src/pages/Financeiro.tsx
var import_jsx_runtime = require_jsx_runtime();
function Financeiro() {
	const { user, payments, verifyPayment, rejectPayment } = useAppStore();
	if (user?.role !== "admin") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, {
		"data-uid": "src/pages/Financeiro.tsx:22:12",
		"data-prohibitions": "[editContent]",
		to: "/dashboard",
		replace: true
	});
	const pendingPayments = payments.filter((p) => p.status === "pending");
	const handleVerify = (id) => {
		verifyPayment(id);
		toast({
			title: "Pagamento Confirmado",
			description: "A prova teórica foi liberada automaticamente para o aluno.",
			className: "bg-green-50 border-green-200 text-green-800"
		});
	};
	const handleReject = (id) => {
		rejectPayment(id);
		toast({
			title: "Pagamento Recusado",
			description: "O comprovante foi invalidado e o aluno notificado para enviar um novo.",
			variant: "destructive"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/Financeiro.tsx:46:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/pages/Financeiro.tsx:47:7",
				"data-prohibitions": "[]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					"data-uid": "src/pages/Financeiro.tsx:48:9",
					"data-prohibitions": "[]",
					className: "text-2xl font-bold tracking-tight",
					children: "Validação Financeira e Exames"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					"data-uid": "src/pages/Financeiro.tsx:49:9",
					"data-prohibitions": "[]",
					className: "text-muted-foreground",
					children: "Verifique os comprovantes para liberar a fase teórica."
				})]
			}),
			pendingPayments.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Alert, {
				"data-uid": "src/pages/Financeiro.tsx:55:9",
				"data-prohibitions": "[editContent]",
				className: "bg-amber-100 border-amber-300 animate-in fade-in slide-in-from-top-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
						"data-uid": "src/pages/Financeiro.tsx:56:11",
						"data-prohibitions": "[editContent]",
						className: "h-5 w-5 text-amber-600"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertTitle, {
						"data-uid": "src/pages/Financeiro.tsx:57:11",
						"data-prohibitions": "[]",
						className: "text-amber-800 font-bold",
						children: "Aluno pendente de aprovação de pagamento"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDescription, {
						"data-uid": "src/pages/Financeiro.tsx:60:11",
						"data-prohibitions": "[editContent]",
						className: "text-amber-700",
						children: [
							"Você tem ",
							pendingPayments.length,
							" comprovante(s) aguardando validação administrativa para liberar o exame."
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/pages/Financeiro.tsx:67:7",
				"data-prohibitions": "[editContent]",
				className: "grid gap-4 md:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					"data-uid": "src/pages/Financeiro.tsx:68:9",
					"data-prohibitions": "[editContent]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
						"data-uid": "src/pages/Financeiro.tsx:69:11",
						"data-prohibitions": "[]",
						className: "pb-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							"data-uid": "src/pages/Financeiro.tsx:70:13",
							"data-prohibitions": "[]",
							className: "text-sm font-medium",
							children: "Receita de Exames"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
						"data-uid": "src/pages/Financeiro.tsx:72:11",
						"data-prohibitions": "[editContent]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/pages/Financeiro.tsx:73:13",
							"data-prohibitions": "[editContent]",
							className: "text-2xl font-bold text-green-600",
							children: [
								"R$",
								" ",
								payments.filter((p) => p.status === "verified").reduce((a, b) => a + b.amount, 0).toFixed(2)
							]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					"data-uid": "src/pages/Financeiro.tsx:82:9",
					"data-prohibitions": "[editContent]",
					className: "border-amber-200 shadow-sm bg-amber-50/30",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
						"data-uid": "src/pages/Financeiro.tsx:83:11",
						"data-prohibitions": "[]",
						className: "pb-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							"data-uid": "src/pages/Financeiro.tsx:84:13",
							"data-prohibitions": "[]",
							className: "text-sm font-medium text-amber-800",
							children: "Validações Pendentes"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
						"data-uid": "src/pages/Financeiro.tsx:88:11",
						"data-prohibitions": "[editContent]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"data-uid": "src/pages/Financeiro.tsx:89:13",
							"data-prohibitions": "[editContent]",
							className: "text-3xl font-black text-amber-600",
							children: pendingPayments.length
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				"data-uid": "src/pages/Financeiro.tsx:94:7",
				"data-prohibitions": "[editContent]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					"data-uid": "src/pages/Financeiro.tsx:95:9",
					"data-prohibitions": "[]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
						"data-uid": "src/pages/Financeiro.tsx:96:11",
						"data-prohibitions": "[]",
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
							"data-uid": "src/pages/Financeiro.tsx:97:13",
							"data-prohibitions": "[editContent]",
							className: "w-5 h-5 text-primary"
						}), " Análise de Comprovantes"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
						"data-uid": "src/pages/Financeiro.tsx:99:11",
						"data-prohibitions": "[]",
						children: "Ao confirmar o pagamento, o sistema altera o status do exame e desbloqueia o quiz teórico."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					"data-uid": "src/pages/Financeiro.tsx:104:9",
					"data-prohibitions": "[editContent]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
						"data-uid": "src/pages/Financeiro.tsx:105:11",
						"data-prohibitions": "[editContent]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, {
							"data-uid": "src/pages/Financeiro.tsx:106:13",
							"data-prohibitions": "[]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
								"data-uid": "src/pages/Financeiro.tsx:107:15",
								"data-prohibitions": "[]",
								className: "bg-slate-50",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
										"data-uid": "src/pages/Financeiro.tsx:108:17",
										"data-prohibitions": "[]",
										children: "Data de Envio"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
										"data-uid": "src/pages/Financeiro.tsx:109:17",
										"data-prohibitions": "[]",
										children: "Aluno"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
										"data-uid": "src/pages/Financeiro.tsx:110:17",
										"data-prohibitions": "[]",
										children: "Valor"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
										"data-uid": "src/pages/Financeiro.tsx:111:17",
										"data-prohibitions": "[]",
										children: "Status do Comprovante"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
										"data-uid": "src/pages/Financeiro.tsx:112:17",
										"data-prohibitions": "[]",
										className: "text-right",
										children: "Ações de Liberação"
									})
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, {
							"data-uid": "src/pages/Financeiro.tsx:115:13",
							"data-prohibitions": "[editContent]",
							children: [payments.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
								"data-uid": "src/pages/Financeiro.tsx:117:17",
								"data-prohibitions": "[editContent]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										"data-uid": "src/pages/Financeiro.tsx:118:19",
										"data-prohibitions": "[editContent]",
										children: new Date(p.date).toLocaleDateString("pt-BR")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										"data-uid": "src/pages/Financeiro.tsx:119:19",
										"data-prohibitions": "[editContent]",
										className: "font-medium text-slate-800",
										children: p.studentName
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
										"data-uid": "src/pages/Financeiro.tsx:120:19",
										"data-prohibitions": "[editContent]",
										children: ["R$ ", p.amount.toFixed(2)]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										"data-uid": "src/pages/Financeiro.tsx:121:19",
										"data-prohibitions": "[editContent]",
										children: p.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
											"data-uid": "src/pages/Financeiro.tsx:123:23",
											"data-prohibitions": "[]",
											variant: "secondary",
											className: "gap-1 bg-amber-100 text-amber-800 hover:bg-amber-200 border-none",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
												"data-uid": "src/pages/Financeiro.tsx:127:25",
												"data-prohibitions": "[editContent]",
												className: "w-3 h-3"
											}), " Em Análise"]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
											"data-uid": "src/pages/Financeiro.tsx:130:23",
											"data-prohibitions": "[]",
											variant: "outline",
											className: "text-green-700 border-green-300 bg-green-50 gap-1 shadow-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
												"data-uid": "src/pages/Financeiro.tsx:134:25",
												"data-prohibitions": "[editContent]",
												className: "w-3 h-3"
											}), " Liberado"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										"data-uid": "src/pages/Financeiro.tsx:138:19",
										"data-prohibitions": "[editContent]",
										className: "text-right",
										children: p.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Financeiro.tsx:140:23",
											"data-prohibitions": "[]",
											className: "flex justify-end gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												"data-uid": "src/pages/Financeiro.tsx:141:25",
												"data-prohibitions": "[]",
												size: "sm",
												variant: "outline",
												onClick: () => handleReject(p.id),
												className: "border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 px-2",
												title: "Recusar Comprovante",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
													"data-uid": "src/pages/Financeiro.tsx:148:27",
													"data-prohibitions": "[editContent]",
													className: "w-4 h-4"
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												"data-uid": "src/pages/Financeiro.tsx:150:25",
												"data-prohibitions": "[]",
												size: "sm",
												onClick: () => handleVerify(p.id),
												className: "bg-green-600 hover:bg-green-700 px-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
													"data-uid": "src/pages/Financeiro.tsx:155:27",
													"data-prohibitions": "[editContent]",
													className: "w-4 h-4 mr-1.5"
												}), " Confirmar"]
											})]
										})
									})
								]
							}, p.id)), payments.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, {
								"data-uid": "src/pages/Financeiro.tsx:163:17",
								"data-prohibitions": "[]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									"data-uid": "src/pages/Financeiro.tsx:164:19",
									"data-prohibitions": "[]",
									colSpan: 5,
									className: "text-center text-muted-foreground py-10 bg-slate-50/50",
									children: "Nenhum comprovante enviado."
								})
							})]
						})]
					})
				})]
			})
		]
	});
}
//#endregion
export { Financeiro as default };

//# sourceMappingURL=Financeiro-DgM4qfFD.js.map