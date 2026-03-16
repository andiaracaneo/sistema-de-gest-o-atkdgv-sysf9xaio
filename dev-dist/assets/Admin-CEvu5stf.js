import { d as require_jsx_runtime, f as require_react, h as __toESM, n as cn, t as Button } from "./button-aGNdR3KN.js";
import "./react-dom-CJryXle7.js";
import { t as createLucideIcon } from "./createLucideIcon-DMnYI1W8.js";
import { t as Award } from "./award-Co8ykp_N.js";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DZfD9PMh.js";
import { t as CirclePlay } from "./circle-play-CTefCa-6.js";
import { c as CloudUpload, i as getCertificateStatus, o as Swords, s as MessageSquare, t as ChatDialog } from "./ChatDialog-DGqKEHIP.js";
import { n as Pie, r as FileDown, t as PieChart } from "./PieChart-CRlYkEZf.js";
import { t as FileText } from "./file-text-8Oc2w0gB.js";
import { n as Lock, t as Textarea } from "./textarea-C3u3IaRP.js";
import { t as UserPlus } from "./user-plus-2JAQmbvb.js";
import "./es2015-BrJABBFb.js";
import { n as Label } from "./dist-CWG4qvS1.js";
import { F as Navigate, L as useNavigate, M as useAppStore, N as toast, T as X, c as CardDescription, d as CardTitle, h as TooltipTrigger, i as TabsTrigger, k as DollarSign, l as CardFooter, m as TooltipContent, n as TabsContent, o as Card, p as Tooltip, r as TabsList, s as CardContent, t as Tabs, u as CardHeader, w as Input } from "./index-BHQ09vOE.js";
import { O as Cell, a as ChartTooltipContent, c as YAxis, d as Bar, i as ChartTooltip, l as XAxis, n as ChartLegend, o as BarChart, r as ChartLegendContent, t as ChartContainer, u as CartesianGrid } from "./chart-Bb5dxXEv.js";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-CAtWgI_5.js";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, o as DialogTrigger, r as DialogDescription, t as Dialog } from "./dialog-B_dYVesG.js";
import { t as Badge } from "./badge-CyVnZgF9.js";
import { t as ExamMirrorDialog } from "./ExamMirrorDialog-CSE9plPO.js";
var HeartPulse = createLucideIcon("heart-pulse", [["path", {
	d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
	key: "mvr1a0"
}], ["path", {
	d: "M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27",
	key: "auskq0"
}]]);
var KeyRound = createLucideIcon("key-round", [["path", {
	d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
	key: "1s6t7t"
}], ["circle", {
	cx: "16.5",
	cy: "7.5",
	r: ".5",
	fill: "currentColor",
	key: "w0ekpg"
}]]);
var ShieldAlert = createLucideIcon("shield-alert", [
	["path", {
		d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
		key: "oel41y"
	}],
	["path", {
		d: "M12 8v4",
		key: "1got3b"
	}],
	["path", {
		d: "M12 16h.01",
		key: "1drbdi"
	}]
]);
var SquareCheckBig = createLucideIcon("square-check-big", [["path", {
	d: "M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344",
	key: "2acyp4"
}], ["path", {
	d: "m9 11 3 3L22 4",
	key: "1pflzl"
}]]);
//#endregion
//#region src/components/StudentEvaluationDialog.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function StudentEvaluationDialog({ user, onClose }) {
	const navigate = useNavigate();
	const { startArenaEvaluation, user: currentUser } = useAppStore();
	if (!user || !currentUser) return null;
	const handleStartArena = () => {
		const examId = startArenaEvaluation(user.id, user.belt || "Branca", "Amarela", currentUser.name);
		onClose();
		navigate(`/exames/arena/${examId}`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		"data-uid": "src/components/StudentEvaluationDialog.tsx:33:5",
		"data-prohibitions": "[editContent]",
		open: !!user,
		onOpenChange: (open) => !open && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			"data-uid": "src/components/StudentEvaluationDialog.tsx:34:7",
			"data-prohibitions": "[editContent]",
			className: "sm:max-w-md",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
				"data-uid": "src/components/StudentEvaluationDialog.tsx:35:9",
				"data-prohibitions": "[editContent]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					"data-uid": "src/components/StudentEvaluationDialog.tsx:36:11",
					"data-prohibitions": "[editContent]",
					className: "text-xl",
					children: ["Avaliar ", user.name]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					"data-uid": "src/components/StudentEvaluationDialog.tsx:37:11",
					"data-prohibitions": "[]",
					children: "Inicie um novo ciclo de avaliação prática na Arena para este aluno."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/components/StudentEvaluationDialog.tsx:41:9",
				"data-prohibitions": "[]",
				className: "py-6 flex flex-col items-center justify-center text-center space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-uid": "src/components/StudentEvaluationDialog.tsx:42:11",
						"data-prohibitions": "[]",
						className: "bg-amber-100 p-4 rounded-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, {
							"data-uid": "src/components/StudentEvaluationDialog.tsx:43:13",
							"data-prohibitions": "[editContent]",
							className: "w-8 h-8 text-amber-600"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-uid": "src/components/StudentEvaluationDialog.tsx:45:11",
						"data-prohibitions": "[]",
						className: "text-slate-600 text-sm max-w-xs",
						children: "Ao iniciar a avaliação, o aluno será inserido na fila da Arena Técnica e aguardará sua nota nos 5 critérios fundamentais."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/components/StudentEvaluationDialog.tsx:49:11",
						"data-prohibitions": "[]",
						className: "flex gap-3 mt-4 w-full justify-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							"data-uid": "src/components/StudentEvaluationDialog.tsx:50:13",
							"data-prohibitions": "[]",
							onClick: onClose,
							variant: "outline",
							className: "w-32",
							children: "Cancelar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							"data-uid": "src/components/StudentEvaluationDialog.tsx:53:13",
							"data-prohibitions": "[]",
							onClick: handleStartArena,
							className: "w-48 bg-indigo-600 hover:bg-indigo-700",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, {
								"data-uid": "src/components/StudentEvaluationDialog.tsx:54:15",
								"data-prohibitions": "[editContent]",
								className: "w-4 h-4 mr-2"
							}), " Iniciar Arena"]
						})]
					})
				]
			})]
		})
	});
}
//#endregion
//#region src/components/StudentList.tsx
function StudentList({ students, title = "Lista de Alunos" }) {
	const { messages, user: currentUser } = useAppStore();
	const [chatUser, setChatUser] = (0, import_react.useState)(null);
	const [evalUser, setEvalUser] = (0, import_react.useState)(null);
	const exportCSV = () => {
		toast({ title: "Download Iniciado" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		"data-uid": "src/components/StudentList.tsx:44:5",
		"data-prohibitions": "[editContent]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
			"data-uid": "src/components/StudentList.tsx:45:7",
			"data-prohibitions": "[editContent]",
			className: "flex flex-row items-center justify-between pb-2 flex-wrap gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/components/StudentList.tsx:46:9",
				"data-prohibitions": "[editContent]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					"data-uid": "src/components/StudentList.tsx:47:11",
					"data-prohibitions": "[editContent]",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
					"data-uid": "src/components/StudentList.tsx:48:11",
					"data-prohibitions": "[]",
					children: "Visualize o histórico, atestados e comunique-se com os alunos."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/components/StudentList.tsx:52:9",
				"data-prohibitions": "[]",
				className: "flex gap-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					"data-uid": "src/components/StudentList.tsx:53:11",
					"data-prohibitions": "[]",
					variant: "outline",
					size: "sm",
					onClick: exportCSV,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, {
						"data-uid": "src/components/StudentList.tsx:54:13",
						"data-prohibitions": "[editContent]",
						className: "w-4 h-4 mr-2"
					}), " Excel"]
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			"data-uid": "src/components/StudentList.tsx:58:7",
			"data-prohibitions": "[editContent]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-uid": "src/components/StudentList.tsx:59:9",
					"data-prohibitions": "[editContent]",
					className: "rounded-md border bg-white overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
						"data-uid": "src/components/StudentList.tsx:60:11",
						"data-prohibitions": "[editContent]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, {
							"data-uid": "src/components/StudentList.tsx:61:13",
							"data-prohibitions": "[]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
								"data-uid": "src/components/StudentList.tsx:62:15",
								"data-prohibitions": "[]",
								className: "bg-slate-50",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
										"data-uid": "src/components/StudentList.tsx:63:17",
										"data-prohibitions": "[]",
										children: "Nome e Filiado"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
										"data-uid": "src/components/StudentList.tsx:64:17",
										"data-prohibitions": "[]",
										children: "Faixa"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
										"data-uid": "src/components/StudentList.tsx:65:17",
										"data-prohibitions": "[]",
										className: "text-center",
										children: "Atestado"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
										"data-uid": "src/components/StudentList.tsx:66:17",
										"data-prohibitions": "[]",
										className: "text-right",
										children: "Ações"
									})
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, {
							"data-uid": "src/components/StudentList.tsx:69:13",
							"data-prohibitions": "[editContent]",
							children: students.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, {
								"data-uid": "src/components/StudentList.tsx:71:17",
								"data-prohibitions": "[]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									"data-uid": "src/components/StudentList.tsx:72:19",
									"data-prohibitions": "[]",
									colSpan: 4,
									className: "text-center py-6 text-muted-foreground",
									children: "Nenhum aluno encontrado."
								})
							}) : students.map((student) => {
								const certStatus = getCertificateStatus(student.medicalCertificateExpirationDate);
								const unreadCount = currentUser ? messages.filter((m) => m.senderId === student.id && m.receiverId === currentUser.id && !m.read).length : 0;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									"data-uid": "src/components/StudentList.tsx:86:21",
									"data-prohibitions": "[editContent]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
											"data-uid": "src/components/StudentList.tsx:87:23",
											"data-prohibitions": "[editContent]",
											className: "font-medium",
											children: [student.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"data-uid": "src/components/StudentList.tsx:89:25",
												"data-prohibitions": "[editContent]",
												className: "text-xs text-muted-foreground mt-0.5",
												children: student.affiliateCode
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											"data-uid": "src/components/StudentList.tsx:93:23",
											"data-prohibitions": "[editContent]",
											children: student.belt
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											"data-uid": "src/components/StudentList.tsx:94:23",
											"data-prohibitions": "[editContent]",
											className: "text-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tooltip, {
												"data-uid": "src/components/StudentList.tsx:95:25",
												"data-prohibitions": "[editContent]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipTrigger, {
													"data-uid": "src/components/StudentList.tsx:96:27",
													"data-prohibitions": "[editContent]",
													asChild: true,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														"data-uid": "src/components/StudentList.tsx:97:29",
														"data-prohibitions": "[editContent]",
														className: cn("text-xs px-2 py-1 rounded cursor-help font-medium inline-block", certStatus.bg, certStatus.color),
														children: certStatus.label
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TooltipContent, {
													"data-uid": "src/components/StudentList.tsx:107:27",
													"data-prohibitions": "[editContent]",
													children: [
														"Expira em:",
														" ",
														student.medicalCertificateExpirationDate ? new Date(student.medicalCertificateExpirationDate).toLocaleDateString() : "N/A"
													]
												})]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											"data-uid": "src/components/StudentList.tsx:117:23",
											"data-prohibitions": "[editContent]",
											className: "text-right",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												"data-uid": "src/components/StudentList.tsx:118:25",
												"data-prohibitions": "[editContent]",
												className: "flex justify-end gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
														"data-uid": "src/components/StudentList.tsx:119:27",
														"data-prohibitions": "[]",
														variant: "ghost",
														size: "sm",
														className: "h-8 text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50",
														onClick: () => setEvalUser(student),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, {
															"data-uid": "src/components/StudentList.tsx:125:29",
															"data-prohibitions": "[editContent]",
															className: "w-4 h-4 mr-1"
														}), " Avaliar"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
														"data-uid": "src/components/StudentList.tsx:127:27",
														"data-prohibitions": "[editContent]",
														variant: "ghost",
														size: "sm",
														onClick: () => setChatUser(student),
														className: "relative h-8",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
																"data-uid": "src/components/StudentList.tsx:133:29",
																"data-prohibitions": "[editContent]",
																className: "w-4 h-4 mr-1"
															}),
															" Chat",
															unreadCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																"data-uid": "src/components/StudentList.tsx:135:31",
																"data-prohibitions": "[editContent]",
																className: "absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full",
																children: unreadCount
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
														"data-uid": "src/components/StudentList.tsx:140:27",
														"data-prohibitions": "[editContent]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
															"data-uid": "src/components/StudentList.tsx:141:29",
															"data-prohibitions": "[]",
															asChild: true,
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
																"data-uid": "src/components/StudentList.tsx:142:31",
																"data-prohibitions": "[]",
																variant: "ghost",
																size: "sm",
																className: "h-8",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, {
																	"data-uid": "src/components/StudentList.tsx:143:33",
																	"data-prohibitions": "[editContent]",
																	className: "w-4 h-4 mr-1"
																}), " Docs"]
															})
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
															"data-uid": "src/components/StudentList.tsx:146:29",
															"data-prohibitions": "[editContent]",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, {
																"data-uid": "src/components/StudentList.tsx:147:31",
																"data-prohibitions": "[]",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
																	"data-uid": "src/components/StudentList.tsx:148:33",
																	"data-prohibitions": "[]",
																	children: "Documentos e Saúde"
																})
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																"data-uid": "src/components/StudentList.tsx:150:31",
																"data-prohibitions": "[editContent]",
																className: "space-y-4 pt-4",
																children: [student.healthInfo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	"data-uid": "src/components/StudentList.tsx:152:35",
																	"data-prohibitions": "[editContent]",
																	className: "p-3 border rounded-md bg-red-50 text-red-700 text-sm flex gap-2 items-start",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartPulse, {
																			"data-uid": "src/components/StudentList.tsx:153:37",
																			"data-prohibitions": "[editContent]",
																			className: "w-4 h-4 mt-0.5"
																		}),
																		" ",
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																			"data-uid": "src/components/StudentList.tsx:154:37",
																			"data-prohibitions": "[editContent]",
																			children: student.healthInfo
																		})
																	]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	"data-uid": "src/components/StudentList.tsx:157:33",
																	"data-prohibitions": "[editContent]",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		"data-uid": "src/components/StudentList.tsx:158:35",
																		"data-prohibitions": "[]",
																		className: "font-semibold text-sm mb-2 text-slate-700",
																		children: "Atestado Médico"
																	}), student.medicalCertificateUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		"data-uid": "src/components/StudentList.tsx:162:37",
																		"data-prohibitions": "[editContent]",
																		className: "p-3 border rounded-md bg-green-50 text-green-700 text-sm flex items-center gap-2",
																		children: [
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
																				"data-uid": "src/components/StudentList.tsx:163:39",
																				"data-prohibitions": "[editContent]",
																				className: "w-4 h-4"
																			}),
																			" ",
																			student.medicalCertificateUrl
																		]
																	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		"data-uid": "src/components/StudentList.tsx:167:37",
																		"data-prohibitions": "[]",
																		className: "text-sm text-muted-foreground italic",
																		children: "Nenhum atestado enviado"
																	})]
																})]
															})]
														})]
													})
												]
											})
										})
									]
								}, student.id);
							})
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatDialog, {
					"data-uid": "src/components/StudentList.tsx:184:9",
					"data-prohibitions": "[editContent]",
					open: !!chatUser,
					onOpenChange: (o) => !o && setChatUser(null),
					otherUser: chatUser
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudentEvaluationDialog, {
					"data-uid": "src/components/StudentList.tsx:189:9",
					"data-prohibitions": "[editContent]",
					user: evalUser,
					onClose: () => setEvalUser(null)
				})
			]
		})]
	});
}
//#endregion
//#region src/components/admin/ValidacoesPendentesWidget.tsx
function ValidacoesPendentesWidget() {
	const { payments, exams, verifyPayment, rejectPayment } = useAppStore();
	const pendingPayments = payments.filter((p) => p.status === "pending");
	const pendingExams = exams.filter((e) => e.status === "theory_done");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:23:5",
		"data-prohibitions": "[editContent]",
		className: "border-indigo-200 shadow-sm animate-fade-in-down mb-6 bg-white",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
			"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:24:7",
			"data-prohibitions": "[]",
			className: "bg-indigo-50/50 pb-4 border-b border-indigo-100",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
				"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:25:9",
				"data-prohibitions": "[]",
				className: "text-indigo-800 flex items-center gap-2 text-lg",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, {
					"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:26:11",
					"data-prohibitions": "[editContent]",
					className: "w-5 h-5"
				}), " Validações Pendentes"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
				"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:28:9",
				"data-prohibitions": "[]",
				className: "text-indigo-700/80",
				children: "Gerencie pagamentos e submissões aguardando ação administrativa ou da Mestra."
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:32:7",
			"data-prohibitions": "[editContent]",
			className: "pt-6 space-y-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:33:9",
				"data-prohibitions": "[editContent]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
					"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:34:11",
					"data-prohibitions": "[]",
					className: "font-semibold text-slate-800 mb-3 flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, {
						"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:35:13",
						"data-prohibitions": "[editContent]",
						className: "w-4 h-4 text-emerald-600"
					}), "Comprovantes de Pagamento"]
				}), pendingPayments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:39:13",
					"data-prohibitions": "[]",
					className: "text-sm text-slate-500 bg-slate-50 p-4 rounded-md border border-dashed",
					children: "Nenhum pagamento pendente de validação."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:43:13",
					"data-prohibitions": "[editContent]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, {
						"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:44:15",
						"data-prohibitions": "[]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:45:17",
							"data-prohibitions": "[]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:46:19",
									"data-prohibitions": "[]",
									children: "Aluno"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:47:19",
									"data-prohibitions": "[]",
									children: "Valor"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:48:19",
									"data-prohibitions": "[]",
									children: "Data"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:49:19",
									"data-prohibitions": "[]",
									className: "text-right",
									children: "Ação"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, {
						"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:52:15",
						"data-prohibitions": "[editContent]",
						children: pendingPayments.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:54:19",
							"data-prohibitions": "[editContent]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:55:21",
									"data-prohibitions": "[editContent]",
									className: "font-bold text-slate-800",
									children: p.studentName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
									"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:56:21",
									"data-prohibitions": "[editContent]",
									children: ["R$ ", p.amount.toFixed(2)]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:57:21",
									"data-prohibitions": "[editContent]",
									children: new Date(p.date).toLocaleDateString("pt-BR")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
									"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:58:21",
									"data-prohibitions": "[]",
									className: "text-right space-x-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:59:23",
										"data-prohibitions": "[]",
										size: "sm",
										variant: "outline",
										className: "text-red-600 hover:bg-red-50 border-red-200",
										onClick: () => rejectPayment(p.id),
										children: "Recusar"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:67:23",
										"data-prohibitions": "[]",
										size: "sm",
										className: "bg-emerald-600 hover:bg-emerald-700",
										onClick: () => verifyPayment(p.id),
										children: "Aprovar"
									})]
								})
							]
						}, p.id))
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:82:9",
				"data-prohibitions": "[editContent]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
					"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:83:11",
					"data-prohibitions": "[]",
					className: "font-semibold text-slate-800 mb-3 flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
						"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:84:13",
						"data-prohibitions": "[editContent]",
						className: "w-4 h-4 text-indigo-600"
					}), "Exames Teóricos (Aguardando Mestra)"]
				}), pendingExams.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:88:13",
					"data-prohibitions": "[]",
					className: "text-sm text-slate-500 bg-slate-50 p-4 rounded-md border border-dashed",
					children: "Nenhum exame pendente de correção."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:92:13",
					"data-prohibitions": "[editContent]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, {
						"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:93:15",
						"data-prohibitions": "[]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:94:17",
							"data-prohibitions": "[]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:95:19",
									"data-prohibitions": "[]",
									children: "Aluno"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:96:19",
									"data-prohibitions": "[]",
									children: "Faixa"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:97:19",
									"data-prohibitions": "[]",
									children: "Nota"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:98:19",
									"data-prohibitions": "[]",
									className: "text-right",
									children: "Espelho"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, {
						"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:101:15",
						"data-prohibitions": "[editContent]",
						children: pendingExams.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:103:19",
							"data-prohibitions": "[editContent]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:104:21",
									"data-prohibitions": "[editContent]",
									className: "font-bold text-slate-800",
									children: e.studentName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:105:21",
									"data-prohibitions": "[editContent]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
										"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:106:23",
										"data-prohibitions": "[editContent]",
										variant: "outline",
										children: [
											e.currentBelt,
											" ➔ ",
											e.targetBelt
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:110:21",
									"data-prohibitions": "[editContent]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:111:23",
										"data-prohibitions": "[editContent]",
										className: "font-bold text-indigo-600",
										children: [e.theoreticalScore, "%"]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:113:21",
									"data-prohibitions": "[]",
									className: "text-right",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExamMirrorDialog, {
										"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:114:23",
										"data-prohibitions": "[]",
										exam: e,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:115:25",
											"data-prohibitions": "[]",
											size: "sm",
											variant: "outline",
											className: "border-indigo-200 text-indigo-700 hover:bg-indigo-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
												"data-uid": "src/components/admin/ValidacoesPendentesWidget.tsx:120:27",
												"data-prohibitions": "[editContent]",
												className: "w-4 h-4 mr-1.5"
											}), " Ver Prova"]
										})
									})
								})
							]
						}, e.id))
					})]
				})]
			})]
		})]
	});
}
//#endregion
//#region src/pages/Admin.tsx
var chartData = [
	{
		faixa: "Branca",
		alunos: 40
	},
	{
		faixa: "Amarela",
		alunos: 30
	},
	{
		faixa: "Verde",
		alunos: 25
	},
	{
		faixa: "Azul",
		alunos: 15
	},
	{
		faixa: "Vermelha",
		alunos: 10
	},
	{
		faixa: "Preta",
		alunos: 8
	}
];
var pieData = [{
	name: "Estudantes Rede Pública",
	value: 65,
	color: "hsl(var(--primary))"
}, {
	name: "Estudantes Rede Privada",
	value: 35,
	color: "hsl(var(--chart-4))"
}];
function Admin() {
	const { user, users, instructors, addInstructor, removeInstructor, technicalGuides, addTechnicalGuide, approveAdmin, rejectAdmin, updateSystemPassword } = useAppStore();
	const [newInstructorName, setNewInstructorName] = (0, import_react.useState)("");
	const [guideTitle, setGuideTitle] = (0, import_react.useState)("");
	const [guideDesc, setGuideDesc] = (0, import_react.useState)("");
	const [guideCategory, setGuideCategory] = (0, import_react.useState)("Poomsae");
	const [guideType, setGuideType] = (0, import_react.useState)("video");
	const [guideUrl, setGuideUrl] = (0, import_react.useState)("");
	const [masterPassword, setMasterPassword] = (0, import_react.useState)("");
	if (user?.role !== "admin") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, {
		"data-uid": "src/pages/Admin.tsx:84:12",
		"data-prohibitions": "[editContent]",
		to: "/dashboard",
		replace: true
	});
	const pendingAdmins = users.filter((u) => u.role === "admin" && u.status === "pending");
	const students = users.filter((u) => u.role === "student");
	const handleAddInstructor = () => {
		if (!newInstructorName.trim()) return;
		addInstructor(newInstructorName.trim());
		setNewInstructorName("");
		toast({
			title: "Professor Adicionado",
			description: "O nome já está disponível na lista de seleção."
		});
	};
	const handleRemoveInstructor = (name) => {
		removeInstructor(name);
		toast({
			title: "Professor Removido",
			description: "O professor não aparecerá mais na lista de opções."
		});
	};
	const handleAddGuide = () => {
		if (!guideTitle || !guideDesc || !guideUrl) return;
		addTechnicalGuide({
			title: guideTitle,
			description: guideDesc,
			category: guideCategory,
			type: guideType,
			url: guideUrl,
			thumb: guideType === "video" ? "https://img.usecurling.com/p/600/400?q=martial%20arts&color=blue" : void 0
		});
		setGuideTitle("");
		setGuideDesc("");
		setGuideUrl("");
		toast({
			title: "Conteúdo Adicionado",
			description: "O material já está disponível no Guia Técnico."
		});
	};
	const handleUpdateMasterPassword = () => {
		if (!masterPassword || masterPassword.length < 6) {
			toast({
				title: "Senha Inválida",
				description: "A nova senha deve ter no mínimo 6 caracteres.",
				variant: "destructive"
			});
			return;
		}
		updateSystemPassword(masterPassword);
		setMasterPassword("");
		toast({
			title: "Senha Atualizada",
			description: "A senha institucional dos painéis (Admin/Mestra) foi alterada com sucesso.",
			className: "bg-green-50 text-green-800 border-green-200"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/Admin.tsx:150:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-6 pb-12 max-w-7xl mx-auto",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/pages/Admin.tsx:151:7",
			"data-prohibitions": "[]",
			className: "flex items-center gap-3 mb-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
				"data-uid": "src/pages/Admin.tsx:152:9",
				"data-prohibitions": "[editContent]",
				className: "w-8 h-8 text-primary"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				"data-uid": "src/pages/Admin.tsx:153:9",
				"data-prohibitions": "[]",
				className: "text-3xl font-black tracking-tight text-slate-800",
				children: "Painel Administrativo"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			"data-uid": "src/pages/Admin.tsx:156:7",
			"data-prohibitions": "[editContent]",
			defaultValue: "geral",
			className: "w-full",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
					"data-uid": "src/pages/Admin.tsx:157:9",
					"data-prohibitions": "[]",
					className: "mb-6 flex flex-wrap w-full md:w-auto h-auto bg-slate-200/50 p-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							"data-uid": "src/pages/Admin.tsx:158:11",
							"data-prohibitions": "[]",
							value: "geral",
							className: "py-2.5 flex-1 md:flex-none px-6",
							children: "Visão Geral"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							"data-uid": "src/pages/Admin.tsx:161:11",
							"data-prohibitions": "[]",
							value: "guias",
							className: "py-2.5 flex-1 md:flex-none px-6",
							children: "Guia Técnico"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							"data-uid": "src/pages/Admin.tsx:164:11",
							"data-prohibitions": "[]",
							value: "professores",
							className: "py-2.5 flex-1 md:flex-none px-6",
							children: "Professores"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							"data-uid": "src/pages/Admin.tsx:167:11",
							"data-prohibitions": "[]",
							value: "acesso",
							className: "py-2.5 flex-1 md:flex-none px-6",
							children: "Config. de Acesso"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					"data-uid": "src/pages/Admin.tsx:172:9",
					"data-prohibitions": "[editContent]",
					value: "geral",
					className: "space-y-6 mt-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValidacoesPendentesWidget, {
							"data-uid": "src/pages/Admin.tsx:173:11",
							"data-prohibitions": "[editContent]"
						}),
						pendingAdmins.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							"data-uid": "src/pages/Admin.tsx:176:13",
							"data-prohibitions": "[editContent]",
							className: "border-amber-200 shadow-sm animate-fade-in-down bg-amber-50/30",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
								"data-uid": "src/pages/Admin.tsx:177:15",
								"data-prohibitions": "[]",
								className: "pb-4 border-b border-amber-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
									"data-uid": "src/pages/Admin.tsx:178:17",
									"data-prohibitions": "[]",
									className: "text-amber-800 flex items-center gap-2 text-lg",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
										"data-uid": "src/pages/Admin.tsx:179:19",
										"data-prohibitions": "[editContent]",
										className: "w-5 h-5"
									}), " Aprovações de Administradores Pendentes"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
									"data-uid": "src/pages/Admin.tsx:181:17",
									"data-prohibitions": "[]",
									className: "text-amber-700/80",
									children: "Usuários aguardando liberação para acessar os recursos da plataforma."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
								"data-uid": "src/pages/Admin.tsx:185:15",
								"data-prohibitions": "[editContent]",
								className: "pt-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
									"data-uid": "src/pages/Admin.tsx:186:17",
									"data-prohibitions": "[editContent]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, {
										"data-uid": "src/pages/Admin.tsx:187:19",
										"data-prohibitions": "[]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
											"data-uid": "src/pages/Admin.tsx:188:21",
											"data-prohibitions": "[]",
											className: "hover:bg-transparent border-amber-100",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
													"data-uid": "src/pages/Admin.tsx:189:23",
													"data-prohibitions": "[]",
													children: "Nome"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
													"data-uid": "src/pages/Admin.tsx:190:23",
													"data-prohibitions": "[]",
													children: "Email"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
													"data-uid": "src/pages/Admin.tsx:191:23",
													"data-prohibitions": "[]",
													children: "Status"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
													"data-uid": "src/pages/Admin.tsx:192:23",
													"data-prohibitions": "[]",
													className: "text-right",
													children: "Ação"
												})
											]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, {
										"data-uid": "src/pages/Admin.tsx:195:19",
										"data-prohibitions": "[editContent]",
										children: pendingAdmins.map((admin) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
											"data-uid": "src/pages/Admin.tsx:197:23",
											"data-prohibitions": "[editContent]",
											className: "border-amber-100",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													"data-uid": "src/pages/Admin.tsx:198:25",
													"data-prohibitions": "[editContent]",
													className: "font-medium text-slate-800",
													children: admin.name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													"data-uid": "src/pages/Admin.tsx:199:25",
													"data-prohibitions": "[editContent]",
													className: "text-slate-600",
													children: admin.email
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
													"data-uid": "src/pages/Admin.tsx:200:25",
													"data-prohibitions": "[]",
													className: "text-amber-600 font-medium",
													children: "Pendente"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
													"data-uid": "src/pages/Admin.tsx:201:25",
													"data-prohibitions": "[]",
													className: "text-right space-x-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														"data-uid": "src/pages/Admin.tsx:202:27",
														"data-prohibitions": "[]",
														size: "sm",
														variant: "outline",
														className: "text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200 bg-white",
														onClick: () => rejectAdmin(admin.id),
														children: "Recusar"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														"data-uid": "src/pages/Admin.tsx:210:27",
														"data-prohibitions": "[]",
														size: "sm",
														className: "bg-green-600 hover:bg-green-700 text-white shadow-sm",
														onClick: () => approveAdmin(admin.id),
														children: "Aprovar Acesso"
													})]
												})
											]
										}, admin.id))
									})]
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/pages/Admin.tsx:226:11",
							"data-prohibitions": "[editContent]",
							className: "grid gap-6 md:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								"data-uid": "src/pages/Admin.tsx:227:13",
								"data-prohibitions": "[]",
								className: "shadow-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
									"data-uid": "src/pages/Admin.tsx:228:15",
									"data-prohibitions": "[]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
										"data-uid": "src/pages/Admin.tsx:229:17",
										"data-prohibitions": "[]",
										children: "Distribuição por Faixa"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
									"data-uid": "src/pages/Admin.tsx:231:15",
									"data-prohibitions": "[]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartContainer, {
										"data-uid": "src/pages/Admin.tsx:232:17",
										"data-prohibitions": "[]",
										config: { alunos: {
											label: "Alunos",
											color: "hsl(var(--primary))"
										} },
										className: "min-h-[250px] w-full",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
											"data-uid": "src/pages/Admin.tsx:236:19",
											"data-prohibitions": "[]",
											accessibilityLayer: true,
											data: chartData,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
													"data-uid": "src/pages/Admin.tsx:237:21",
													"data-prohibitions": "[editContent]",
													vertical: false,
													strokeDasharray: "3 3"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
													"data-uid": "src/pages/Admin.tsx:238:21",
													"data-prohibitions": "[editContent]",
													dataKey: "faixa",
													tickLine: false,
													tickMargin: 10,
													axisLine: false
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
													"data-uid": "src/pages/Admin.tsx:239:21",
													"data-prohibitions": "[editContent]",
													axisLine: false,
													tickLine: false
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, {
													"data-uid": "src/pages/Admin.tsx:240:21",
													"data-prohibitions": "[editContent]",
													cursor: false,
													content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltipContent, {
														"data-uid": "src/pages/Admin.tsx:240:59",
														"data-prohibitions": "[editContent]",
														hideLabel: true
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
													"data-uid": "src/pages/Admin.tsx:241:21",
													"data-prohibitions": "[editContent]",
													dataKey: "alunos",
													fill: "var(--color-alunos)",
													radius: [
														4,
														4,
														0,
														0
													]
												})
											]
										})
									})
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								"data-uid": "src/pages/Admin.tsx:247:13",
								"data-prohibitions": "[editContent]",
								className: "shadow-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
									"data-uid": "src/pages/Admin.tsx:248:15",
									"data-prohibitions": "[]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
										"data-uid": "src/pages/Admin.tsx:249:17",
										"data-prohibitions": "[]",
										children: "Impacto Social (Escolaridade)"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
									"data-uid": "src/pages/Admin.tsx:251:15",
									"data-prohibitions": "[editContent]",
									className: "flex justify-center items-center h-[250px]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartContainer, {
										"data-uid": "src/pages/Admin.tsx:252:17",
										"data-prohibitions": "[editContent]",
										config: {},
										className: "h-full w-full",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, {
											"data-uid": "src/pages/Admin.tsx:253:19",
											"data-prohibitions": "[editContent]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
													"data-uid": "src/pages/Admin.tsx:254:21",
													"data-prohibitions": "[editContent]",
													data: pieData,
													dataKey: "value",
													nameKey: "name",
													cx: "50%",
													cy: "50%",
													outerRadius: 80,
													label: true,
													children: pieData.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, {
														"data-uid": "src/pages/Admin.tsx:264:25",
														"data-prohibitions": "[editContent]",
														fill: entry.color
													}, `cell-${index}`))
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, {
													"data-uid": "src/pages/Admin.tsx:267:21",
													"data-prohibitions": "[editContent]",
													content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltipContent, {
														"data-uid": "src/pages/Admin.tsx:267:44",
														"data-prohibitions": "[editContent]"
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartLegend, {
													"data-uid": "src/pages/Admin.tsx:268:21",
													"data-prohibitions": "[editContent]",
													content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartLegendContent, {
														"data-uid": "src/pages/Admin.tsx:268:43",
														"data-prohibitions": "[editContent]"
													})
												})
											]
										})
									})
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudentList, {
							"data-uid": "src/pages/Admin.tsx:275:11",
							"data-prohibitions": "[editContent]",
							students,
							title: "Gestão Geral de Alunos e Saúde"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					"data-uid": "src/pages/Admin.tsx:278:9",
					"data-prohibitions": "[editContent]",
					value: "guias",
					className: "space-y-6 mt-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						"data-uid": "src/pages/Admin.tsx:279:11",
						"data-prohibitions": "[editContent]",
						className: "shadow-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
								"data-uid": "src/pages/Admin.tsx:280:13",
								"data-prohibitions": "[]",
								className: "border-b bg-slate-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
									"data-uid": "src/pages/Admin.tsx:281:15",
									"data-prohibitions": "[]",
									className: "flex items-center gap-2 text-indigo-900",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, {
										"data-uid": "src/pages/Admin.tsx:282:17",
										"data-prohibitions": "[editContent]",
										className: "w-5 h-5 text-indigo-600"
									}), " Adicionar Material Técnico"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
									"data-uid": "src/pages/Admin.tsx:284:15",
									"data-prohibitions": "[]",
									children: "Faça o upload de apostilas em PDF ou links de vídeos instrutivos."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
								"data-uid": "src/pages/Admin.tsx:288:13",
								"data-prohibitions": "[editContent]",
								className: "pt-6 space-y-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Admin.tsx:289:15",
									"data-prohibitions": "[editContent]",
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Admin.tsx:290:17",
											"data-prohibitions": "[]",
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/pages/Admin.tsx:291:19",
												"data-prohibitions": "[]",
												children: "Título do Material"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												"data-uid": "src/pages/Admin.tsx:292:19",
												"data-prohibitions": "[editContent]",
												value: guideTitle,
												onChange: (e) => setGuideTitle(e.target.value),
												placeholder: "Ex: Chute Ap Chagi Passo a Passo"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Admin.tsx:298:17",
											"data-prohibitions": "[]",
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/pages/Admin.tsx:299:19",
												"data-prohibitions": "[]",
												children: "Categoria"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												"data-uid": "src/pages/Admin.tsx:300:19",
												"data-prohibitions": "[]",
												value: guideCategory,
												onValueChange: (v) => setGuideCategory(v),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
													"data-uid": "src/pages/Admin.tsx:304:21",
													"data-prohibitions": "[]",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
														"data-uid": "src/pages/Admin.tsx:305:23",
														"data-prohibitions": "[editContent]"
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
													"data-uid": "src/pages/Admin.tsx:307:21",
													"data-prohibitions": "[]",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															"data-uid": "src/pages/Admin.tsx:308:23",
															"data-prohibitions": "[]",
															value: "Poomsae",
															children: "Poomsae"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															"data-uid": "src/pages/Admin.tsx:309:23",
															"data-prohibitions": "[]",
															value: "Luta",
															children: "Luta"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															"data-uid": "src/pages/Admin.tsx:310:23",
															"data-prohibitions": "[]",
															value: "Defesa Pessoal",
															children: "Defesa Pessoal"
														})
													]
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Admin.tsx:314:17",
											"data-prohibitions": "[]",
											className: "space-y-2 md:col-span-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/pages/Admin.tsx:315:19",
												"data-prohibitions": "[]",
												children: "Descrição"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
												"data-uid": "src/pages/Admin.tsx:316:19",
												"data-prohibitions": "[editContent]",
												value: guideDesc,
												onChange: (e) => setGuideDesc(e.target.value),
												placeholder: "Breve descrição sobre o conteúdo..."
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Admin.tsx:322:17",
											"data-prohibitions": "[]",
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/pages/Admin.tsx:323:19",
												"data-prohibitions": "[]",
												children: "Tipo de Arquivo"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												"data-uid": "src/pages/Admin.tsx:324:19",
												"data-prohibitions": "[]",
												value: guideType,
												onValueChange: (v) => setGuideType(v),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
													"data-uid": "src/pages/Admin.tsx:328:21",
													"data-prohibitions": "[]",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
														"data-uid": "src/pages/Admin.tsx:329:23",
														"data-prohibitions": "[editContent]"
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
													"data-uid": "src/pages/Admin.tsx:331:21",
													"data-prohibitions": "[]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														"data-uid": "src/pages/Admin.tsx:332:23",
														"data-prohibitions": "[]",
														value: "video",
														children: "Vídeo (Link do YouTube/Vimeo)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														"data-uid": "src/pages/Admin.tsx:333:23",
														"data-prohibitions": "[]",
														value: "pdf",
														children: "Documento (PDF)"
													})]
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Admin.tsx:337:17",
											"data-prohibitions": "[editContent]",
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/pages/Admin.tsx:338:19",
												"data-prohibitions": "[editContent]",
												children: guideType === "video" ? "Link do Vídeo" : "URL do PDF"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												"data-uid": "src/pages/Admin.tsx:339:19",
												"data-prohibitions": "[editContent]",
												value: guideUrl,
												onChange: (e) => setGuideUrl(e.target.value),
												placeholder: guideType === "video" ? "https://..." : "Link para o PDF"
											})]
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardFooter, {
								"data-uid": "src/pages/Admin.tsx:347:13",
								"data-prohibitions": "[]",
								className: "bg-slate-50 border-t pt-6 flex justify-end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									"data-uid": "src/pages/Admin.tsx:348:15",
									"data-prohibitions": "[]",
									onClick: handleAddGuide,
									disabled: !guideTitle || !guideDesc || !guideUrl,
									className: "bg-indigo-600 hover:bg-indigo-700",
									children: "Publicar no Guia Técnico"
								})
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						"data-uid": "src/pages/Admin.tsx:358:11",
						"data-prohibitions": "[editContent]",
						className: "shadow-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
							"data-uid": "src/pages/Admin.tsx:359:13",
							"data-prohibitions": "[editContent]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
								"data-uid": "src/pages/Admin.tsx:360:15",
								"data-prohibitions": "[editContent]",
								className: "text-lg",
								children: [
									"Materiais Publicados (",
									technicalGuides.length,
									")"
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							"data-uid": "src/pages/Admin.tsx:364:13",
							"data-prohibitions": "[editContent]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
								"data-uid": "src/pages/Admin.tsx:365:15",
								"data-prohibitions": "[editContent]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, {
									"data-uid": "src/pages/Admin.tsx:366:17",
									"data-prohibitions": "[]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										"data-uid": "src/pages/Admin.tsx:367:19",
										"data-prohibitions": "[]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
												"data-uid": "src/pages/Admin.tsx:368:21",
												"data-prohibitions": "[]",
												children: "Título"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
												"data-uid": "src/pages/Admin.tsx:369:21",
												"data-prohibitions": "[]",
												children: "Categoria"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
												"data-uid": "src/pages/Admin.tsx:370:21",
												"data-prohibitions": "[]",
												children: "Tipo"
											})
										]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, {
									"data-uid": "src/pages/Admin.tsx:373:17",
									"data-prohibitions": "[editContent]",
									children: technicalGuides.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										"data-uid": "src/pages/Admin.tsx:375:21",
										"data-prohibitions": "[editContent]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												"data-uid": "src/pages/Admin.tsx:376:23",
												"data-prohibitions": "[editContent]",
												className: "font-medium",
												children: g.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												"data-uid": "src/pages/Admin.tsx:377:23",
												"data-prohibitions": "[editContent]",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
													"data-uid": "src/pages/Admin.tsx:378:25",
													"data-prohibitions": "[editContent]",
													variant: "outline",
													children: g.category
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												"data-uid": "src/pages/Admin.tsx:380:23",
												"data-prohibitions": "[editContent]",
												children: g.type === "video" ? "Vídeo" : "PDF"
											})
										]
									}, g.id))
								})]
							})
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					"data-uid": "src/pages/Admin.tsx:389:9",
					"data-prohibitions": "[editContent]",
					value: "professores",
					className: "space-y-6 mt-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						"data-uid": "src/pages/Admin.tsx:390:11",
						"data-prohibitions": "[editContent]",
						className: "shadow-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
							"data-uid": "src/pages/Admin.tsx:391:13",
							"data-prohibitions": "[]",
							className: "border-b bg-slate-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
								"data-uid": "src/pages/Admin.tsx:392:15",
								"data-prohibitions": "[]",
								className: "flex items-center gap-2 text-indigo-900",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
									"data-uid": "src/pages/Admin.tsx:393:17",
									"data-prohibitions": "[editContent]",
									className: "w-5 h-5 text-indigo-600"
								}), " Gerenciar Professores"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
								"data-uid": "src/pages/Admin.tsx:395:15",
								"data-prohibitions": "[]",
								children: "Adicione novos professores à lista oficial para que possam ser escolhidos como mentores pelos alunos."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							"data-uid": "src/pages/Admin.tsx:400:13",
							"data-prohibitions": "[editContent]",
							className: "pt-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Admin.tsx:401:15",
								"data-prohibitions": "[]",
								className: "flex flex-col sm:flex-row gap-4 items-end max-w-lg",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Admin.tsx:402:17",
									"data-prohibitions": "[]",
									className: "space-y-2 flex-1 w-full",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										"data-uid": "src/pages/Admin.tsx:403:19",
										"data-prohibitions": "[]",
										children: "Nome Completo do Professor"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										"data-uid": "src/pages/Admin.tsx:404:19",
										"data-prohibitions": "[editContent]",
										value: newInstructorName,
										onChange: (e) => setNewInstructorName(e.target.value),
										placeholder: "Ex: Prof. Silva"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									"data-uid": "src/pages/Admin.tsx:410:17",
									"data-prohibitions": "[]",
									onClick: handleAddInstructor,
									disabled: !newInstructorName.trim(),
									className: "w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700",
									children: "Adicionar à Lista"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Admin.tsx:419:15",
								"data-prohibitions": "[editContent]",
								className: "mt-8 pt-6 border-t border-slate-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									"data-uid": "src/pages/Admin.tsx:420:17",
									"data-prohibitions": "[]",
									className: "font-semibold text-slate-800 mb-4 text-sm",
									children: "Lista Atual de Professores Autorizados"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									"data-uid": "src/pages/Admin.tsx:423:17",
									"data-prohibitions": "[editContent]",
									className: "flex flex-wrap gap-2.5",
									children: instructors.map((inst, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
										"data-uid": "src/pages/Admin.tsx:425:21",
										"data-prohibitions": "[editContent]",
										variant: "secondary",
										className: "bg-slate-100 text-slate-800 hover:bg-slate-200 pl-3 pr-1.5 py-1.5 font-medium border border-slate-200 flex items-center gap-2 transition-colors text-sm",
										children: [inst, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											"data-uid": "src/pages/Admin.tsx:431:23",
											"data-prohibitions": "[]",
											onClick: () => handleRemoveInstructor(inst),
											className: "text-slate-400 hover:text-red-600 hover:bg-red-100 rounded-full p-1 transition-colors",
											title: "Remover Professor",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
												"data-uid": "src/pages/Admin.tsx:436:25",
												"data-prohibitions": "[editContent]",
												className: "w-3.5 h-3.5"
											})
										})]
									}, i))
								})]
							})]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					"data-uid": "src/pages/Admin.tsx:446:9",
					"data-prohibitions": "[]",
					value: "acesso",
					className: "space-y-6 mt-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						"data-uid": "src/pages/Admin.tsx:447:11",
						"data-prohibitions": "[]",
						className: "border-indigo-200 shadow-sm overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
							"data-uid": "src/pages/Admin.tsx:448:13",
							"data-prohibitions": "[]",
							className: "bg-indigo-50/50 border-b border-indigo-100 pb-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
								"data-uid": "src/pages/Admin.tsx:449:15",
								"data-prohibitions": "[]",
								className: "flex items-center gap-2 text-indigo-900",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
									"data-uid": "src/pages/Admin.tsx:450:17",
									"data-prohibitions": "[editContent]",
									className: "w-5 h-5 text-indigo-600"
								}), " Senha Mestre Institucional"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
								"data-uid": "src/pages/Admin.tsx:452:15",
								"data-prohibitions": "[]",
								className: "text-indigo-700/80",
								children: "Atualize a senha de acesso unificada para os perfis de Administrativo e da Mestra (Manoela Feliz). Esta senha será usada na aba \"Gestão Interna\" do Login."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							"data-uid": "src/pages/Admin.tsx:457:13",
							"data-prohibitions": "[]",
							className: "pt-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Admin.tsx:458:15",
								"data-prohibitions": "[]",
								className: "max-w-md space-y-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Admin.tsx:459:17",
									"data-prohibitions": "[]",
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											"data-uid": "src/pages/Admin.tsx:460:19",
											"data-prohibitions": "[]",
											className: "text-slate-700 font-bold",
											children: "Nova Senha Mestre"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											"data-uid": "src/pages/Admin.tsx:461:19",
											"data-prohibitions": "[editContent]",
											type: "password",
											value: masterPassword,
											onChange: (e) => setMasterPassword(e.target.value),
											placeholder: "Digite a nova senha...",
											className: "font-mono text-lg tracking-widest h-12"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											"data-uid": "src/pages/Admin.tsx:468:19",
											"data-prohibitions": "[]",
											className: "text-xs text-muted-foreground pt-1",
											children: "A senha antiga será invalidada imediatamente após a alteração. Guarde-a em um local seguro."
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									"data-uid": "src/pages/Admin.tsx:473:17",
									"data-prohibitions": "[]",
									onClick: handleUpdateMasterPassword,
									className: "w-full sm:w-auto h-11 bg-indigo-600 hover:bg-indigo-700 shadow-sm",
									disabled: masterPassword.length < 6,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
										"data-uid": "src/pages/Admin.tsx:478:19",
										"data-prohibitions": "[editContent]",
										className: "w-4 h-4 mr-2"
									}), " Salvar Nova Senha"]
								})]
							})
						})]
					})
				})
			]
		})]
	});
}
//#endregion
export { Admin as default };

//# sourceMappingURL=Admin-CEvu5stf.js.map