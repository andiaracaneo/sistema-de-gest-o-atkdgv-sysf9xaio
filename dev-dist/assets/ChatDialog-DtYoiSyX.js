import { d as require_jsx_runtime, f as require_react, h as __toESM, n as cn, t as Button } from "./button-aGNdR3KN.js";
import { t as createLucideIcon } from "./createLucideIcon-DMnYI1W8.js";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DZfD9PMh.js";
import { M as useAppStore, w as Input } from "./index-lP1MrApA.js";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, t as Dialog } from "./dialog-ukjff5qg.js";
var CloudUpload = createLucideIcon("cloud-upload", [
	["path", {
		d: "M12 13v8",
		key: "1l5pq0"
	}],
	["path", {
		d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",
		key: "1pljnt"
	}],
	["path", {
		d: "m8 17 4-4 4 4",
		key: "1quai1"
	}]
]);
var MessageSquare = createLucideIcon("message-square", [["path", {
	d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
	key: "18887p"
}]]);
var Send = createLucideIcon("send", [["path", {
	d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
	key: "1ffxy3"
}], ["path", {
	d: "m21.854 2.147-10.94 10.939",
	key: "12cjpa"
}]]);
var Swords = createLucideIcon("swords", [
	["polyline", {
		points: "14.5 17.5 3 6 3 3 6 3 17.5 14.5",
		key: "1hfsw2"
	}],
	["line", {
		x1: "13",
		x2: "19",
		y1: "19",
		y2: "13",
		key: "1vrmhu"
	}],
	["line", {
		x1: "16",
		x2: "20",
		y1: "16",
		y2: "20",
		key: "1bron3"
	}],
	["line", {
		x1: "19",
		x2: "21",
		y1: "21",
		y2: "19",
		key: "13pww6"
	}],
	["polyline", {
		points: "14.5 6.5 18 3 21 3 21 6 17.5 9.5",
		key: "hbey2j"
	}],
	["line", {
		x1: "5",
		x2: "9",
		y1: "14",
		y2: "18",
		key: "1hf58s"
	}],
	["line", {
		x1: "7",
		x2: "4",
		y1: "17",
		y2: "20",
		key: "pidxm4"
	}],
	["line", {
		x1: "3",
		x2: "5",
		y1: "19",
		y2: "21",
		key: "1pehsh"
	}]
]);
//#endregion
//#region src/components/dashboard/DashboardUtils.tsx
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
var getBeltClass = (belt) => {
	if (!belt) return "bg-white border-2 border-slate-200 text-slate-800";
	const b = belt.toLowerCase();
	if (b.includes("preta")) return "bg-slate-900 text-white";
	if (b.includes("vermelha")) return "bg-red-600 text-white";
	if (b.includes("azul")) return "bg-blue-600 text-white";
	if (b.includes("verde")) return "bg-green-600 text-white";
	if (b.includes("amarela")) return "bg-yellow-400 text-yellow-900";
	return "bg-white border-2 border-slate-200 text-slate-800";
};
var getCertificateStatus = (date) => {
	if (!date) return {
		status: "missing",
		label: "Sem Atestado",
		color: "text-slate-500",
		bg: "bg-slate-100"
	};
	const exp = new Date(date);
	const now = /* @__PURE__ */ new Date();
	const diffTime = exp.getTime() - now.getTime();
	const diffDays = Math.ceil(diffTime / (1e3 * 60 * 60 * 24));
	if (diffDays < 0) return {
		status: "expired",
		label: "Vencido",
		color: "text-red-700",
		bg: "bg-red-50"
	};
	if (diffDays <= 30) return {
		status: "expiring",
		label: "Vence em breve",
		color: "text-amber-700",
		bg: "bg-amber-50"
	};
	return {
		status: "valid",
		label: "Válido",
		color: "text-green-700",
		bg: "bg-green-50"
	};
};
var AffiliateBadge = ({ code }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	"data-uid": "src/components/dashboard/DashboardUtils.tsx:52:3",
	"data-prohibitions": "[editContent]",
	className: "inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-md font-mono text-sm border border-primary/20 mt-2 mb-6",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"data-uid": "src/components/dashboard/DashboardUtils.tsx:53:5",
		"data-prohibitions": "[]",
		className: "font-semibold uppercase text-xs tracking-wider",
		children: "Cód. Filiado:"
	}), code]
});
//#endregion
//#region src/components/ChatDialog.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function ChatDialog({ open, onOpenChange, otherUser }) {
	const { user, messages, sendMessage, markMessagesAsRead } = useAppStore();
	const [content, setContent] = (0, import_react.useState)("");
	const [context, setContext] = (0, import_react.useState)("Geral");
	const scrollRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (open && user && otherUser) markMessagesAsRead(otherUser.id, user.id);
	}, [
		open,
		user,
		otherUser,
		messages,
		markMessagesAsRead
	]);
	(0, import_react.useEffect)(() => {
		if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
	}, [messages, open]);
	if (!user || !otherUser) return null;
	const chatMsgs = messages.filter((m) => m.senderId === user.id && m.receiverId === otherUser.id || m.senderId === otherUser.id && m.receiverId === user.id).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
	const handleSend = (e) => {
		e.preventDefault();
		if (!content.trim()) return;
		sendMessage(user.id, otherUser.id, content, context);
		setContent("");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		"data-uid": "src/components/ChatDialog.tsx:61:5",
		"data-prohibitions": "[editContent]",
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			"data-uid": "src/components/ChatDialog.tsx:62:7",
			"data-prohibitions": "[editContent]",
			className: "sm:max-w-[425px] h-[550px] flex flex-col p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, {
					"data-uid": "src/components/ChatDialog.tsx:63:9",
					"data-prohibitions": "[editContent]",
					className: "pb-2 border-b",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						"data-uid": "src/components/ChatDialog.tsx:64:11",
						"data-prohibitions": "[editContent]",
						className: "text-base",
						children: ["Chat: ", otherUser.name]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-uid": "src/components/ChatDialog.tsx:66:9",
					"data-prohibitions": "[editContent]",
					className: "flex-1 overflow-y-auto pr-2 space-y-4 py-4",
					ref: scrollRef,
					children: chatMsgs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-uid": "src/components/ChatDialog.tsx:68:13",
						"data-prohibitions": "[]",
						className: "text-center text-sm text-muted-foreground mt-10",
						children: "Nenhuma mensagem. Inicie a conversa!"
					}) : chatMsgs.map((m) => {
						const isMe = m.senderId === user.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/components/ChatDialog.tsx:75:17",
							"data-prohibitions": "[editContent]",
							className: cn("flex flex-col max-w-[85%]", isMe ? "ml-auto items-end" : "mr-auto items-start"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"data-uid": "src/components/ChatDialog.tsx:82:19",
								"data-prohibitions": "[editContent]",
								className: "text-[10px] text-muted-foreground mb-1",
								children: m.context
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"data-uid": "src/components/ChatDialog.tsx:83:19",
								"data-prohibitions": "[editContent]",
								className: cn("rounded-lg px-3 py-2 text-sm", isMe ? "bg-primary text-primary-foreground" : "bg-muted"),
								children: m.content
							})]
						}, m.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					"data-uid": "src/components/ChatDialog.tsx:96:9",
					"data-prohibitions": "[]",
					onSubmit: handleSend,
					className: "flex flex-col gap-2 pt-3 border-t mt-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						"data-uid": "src/components/ChatDialog.tsx:97:11",
						"data-prohibitions": "[]",
						value: context,
						onValueChange: (v) => setContext(v),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							"data-uid": "src/components/ChatDialog.tsx:98:13",
							"data-prohibitions": "[]",
							className: "h-8 text-xs",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
								"data-uid": "src/components/ChatDialog.tsx:99:15",
								"data-prohibitions": "[editContent]",
								placeholder: "Contexto"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
							"data-uid": "src/components/ChatDialog.tsx:101:13",
							"data-prohibitions": "[]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									"data-uid": "src/components/ChatDialog.tsx:102:15",
									"data-prohibitions": "[]",
									value: "Geral",
									children: "Geral"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									"data-uid": "src/components/ChatDialog.tsx:103:15",
									"data-prohibitions": "[]",
									value: "Dúvidas sobre Treinos",
									children: "Dúvidas sobre Treinos"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									"data-uid": "src/components/ChatDialog.tsx:104:15",
									"data-prohibitions": "[]",
									value: "Exames de Faixa",
									children: "Exames de Faixa"
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/components/ChatDialog.tsx:107:11",
						"data-prohibitions": "[]",
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							"data-uid": "src/components/ChatDialog.tsx:108:13",
							"data-prohibitions": "[editContent]",
							value: content,
							onChange: (e) => setContent(e.target.value),
							placeholder: "Mensagem...",
							className: "flex-1 h-9"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							"data-uid": "src/components/ChatDialog.tsx:114:13",
							"data-prohibitions": "[]",
							type: "submit",
							size: "icon",
							className: "h-9 w-9",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
								"data-uid": "src/components/ChatDialog.tsx:115:15",
								"data-prohibitions": "[editContent]",
								className: "h-4 w-4"
							})
						})]
					})]
				})
			]
		})
	});
}
//#endregion
export { orderedBelts as a, CloudUpload as c, getCertificateStatus as i, AffiliateBadge as n, Swords as o, getBeltClass as r, MessageSquare as s, ChatDialog as t };

//# sourceMappingURL=ChatDialog-DtYoiSyX.js.map