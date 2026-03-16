import { d as require_jsx_runtime, f as require_react, h as __toESM, n as cn, t as Button, u as useComposedRefs } from "./button-aGNdR3KN.js";
import "./react-dom-CJryXle7.js";
import { t as createLucideIcon } from "./createLucideIcon-DMnYI1W8.js";
import { t as Camera } from "./camera-68Br65O2.js";
import { a as useControllableState, c as composeEventHandlers, s as createContextScope, t as Primitive } from "./dist-DE1ndObw.js";
import { n as Label, r as useSize, t as usePrevious } from "./dist-CWG4qvS1.js";
import { A as CircleUser, M as useAppStore, N as toast, c as CardDescription, d as CardTitle, i as TabsTrigger, l as CardFooter, n as TabsContent, o as Card, r as TabsList, s as CardContent, t as Tabs, u as CardHeader, w as Input } from "./index-DW0H7j3_.js";
import { n as AvatarFallback, r as AvatarImage, t as Avatar } from "./avatar-DFowf2Iu.js";
var Bell = createLucideIcon("bell", [["path", {
	d: "M10.268 21a2 2 0 0 0 3.464 0",
	key: "vwvbt9"
}], ["path", {
	d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
	key: "11g9vi"
}]]);
//#endregion
//#region ../../cache/modules/sistema-de-gestao-atkdgv-9986a/node_modules/.pnpm/@radix-ui+react-switch@1.2.6_@types+react-dom@19.2.3_@types+react@19.2.14__@types+react_e3738c514c10df2ef7e24af5ee461853/node_modules/@radix-ui/react-switch/dist/index.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var SWITCH_NAME = "Switch";
var [createSwitchContext, createSwitchScope] = createContextScope(SWITCH_NAME);
var [SwitchProvider, useSwitchContext] = createSwitchContext(SWITCH_NAME);
var Switch$1 = import_react.forwardRef((props, forwardedRef) => {
	const { __scopeSwitch, name, checked: checkedProp, defaultChecked, required, disabled, value = "on", onCheckedChange, form, ...switchProps } = props;
	const [button, setButton] = import_react.useState(null);
	const composedRefs = useComposedRefs(forwardedRef, (node) => setButton(node));
	const hasConsumerStoppedPropagationRef = import_react.useRef(false);
	const isFormControl = button ? form || !!button.closest("form") : true;
	const [checked, setChecked] = useControllableState({
		prop: checkedProp,
		defaultProp: defaultChecked ?? false,
		onChange: onCheckedChange,
		caller: SWITCH_NAME
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SwitchProvider, {
		scope: __scopeSwitch,
		checked,
		disabled,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.button, {
			type: "button",
			role: "switch",
			"aria-checked": checked,
			"aria-required": required,
			"data-state": getState(checked),
			"data-disabled": disabled ? "" : void 0,
			disabled,
			value,
			...switchProps,
			ref: composedRefs,
			onClick: composeEventHandlers(props.onClick, (event) => {
				setChecked((prevChecked) => !prevChecked);
				if (isFormControl) {
					hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
					if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
				}
			})
		}), isFormControl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchBubbleInput, {
			control: button,
			bubbles: !hasConsumerStoppedPropagationRef.current,
			name,
			value,
			checked,
			required,
			disabled,
			form,
			style: { transform: "translateX(-100%)" }
		})]
	});
});
Switch$1.displayName = SWITCH_NAME;
var THUMB_NAME = "SwitchThumb";
var SwitchThumb = import_react.forwardRef((props, forwardedRef) => {
	const { __scopeSwitch, ...thumbProps } = props;
	const context = useSwitchContext(THUMB_NAME, __scopeSwitch);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.span, {
		"data-state": getState(context.checked),
		"data-disabled": context.disabled ? "" : void 0,
		...thumbProps,
		ref: forwardedRef
	});
});
SwitchThumb.displayName = THUMB_NAME;
var BUBBLE_INPUT_NAME = "SwitchBubbleInput";
var SwitchBubbleInput = import_react.forwardRef(({ __scopeSwitch, control, checked, bubbles = true, ...props }, forwardedRef) => {
	const ref = import_react.useRef(null);
	const composedRefs = useComposedRefs(ref, forwardedRef);
	const prevChecked = usePrevious(checked);
	const controlSize = useSize(control);
	import_react.useEffect(() => {
		const input = ref.current;
		if (!input) return;
		const inputProto = window.HTMLInputElement.prototype;
		const setChecked = Object.getOwnPropertyDescriptor(inputProto, "checked").set;
		if (prevChecked !== checked && setChecked) {
			const event = new Event("click", { bubbles });
			setChecked.call(input, checked);
			input.dispatchEvent(event);
		}
	}, [
		prevChecked,
		checked,
		bubbles
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type: "checkbox",
		"aria-hidden": true,
		defaultChecked: checked,
		...props,
		tabIndex: -1,
		ref: composedRefs,
		style: {
			...props.style,
			...controlSize,
			position: "absolute",
			pointerEvents: "none",
			opacity: 0,
			margin: 0
		}
	});
});
SwitchBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getState(checked) {
	return checked ? "checked" : "unchecked";
}
var Root = Switch$1;
var Thumb = SwitchThumb;
//#endregion
//#region src/components/ui/switch.tsx
var Switch = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
	"data-uid": "src/components/ui/switch.tsx:11:3",
	"data-prohibitions": "[editContent]",
	className: cn("peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input", className),
	...props,
	ref,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thumb, {
		"data-uid": "src/components/ui/switch.tsx:19:5",
		"data-prohibitions": "[editContent]",
		className: cn("pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0")
	})
}));
Switch.displayName = Root.displayName;
//#endregion
//#region src/pages/Settings.tsx
function Settings() {
	const { user, updateUser } = useAppStore();
	const [avatar, setAvatar] = (0, import_react.useState)(user?.avatar || "");
	const [progressUpdates, setProgressUpdates] = (0, import_react.useState)(user?.notificationPreferences?.progressUpdates ?? true);
	const [evaluationStatus, setEvaluationStatus] = (0, import_react.useState)(user?.notificationPreferences?.evaluationStatus ?? true);
	const [formData, setFormData] = (0, import_react.useState)(user || {});
	if (!user) return null;
	const handleSaveProfile = () => {
		updateUser(user.id, {
			avatar,
			notificationPreferences: {
				progressUpdates,
				evaluationStatus
			}
		});
		toast({
			title: "Sucesso",
			description: "Configurações de perfil salvas com sucesso."
		});
	};
	const handleSaveData = () => {
		updateUser(user.id, formData);
		toast({
			title: "Dados Atualizados",
			description: "Suas informações pessoais foram atualizadas."
		});
	};
	const handleFileChange = (e) => {
		const file = e.target.files?.[0];
		if (file) setAvatar(URL.createObjectURL(file));
	};
	const updateForm = (field, value) => {
		setFormData((prev) => ({
			...prev,
			[field]: value
		}));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/Settings.tsx:68:5",
		"data-prohibitions": "[editContent]",
		className: "max-w-4xl mx-auto space-y-6 pb-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			"data-uid": "src/pages/Settings.tsx:69:7",
			"data-prohibitions": "[]",
			className: "text-2xl font-bold tracking-tight",
			children: "Configurações e Perfil"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			"data-uid": "src/pages/Settings.tsx:71:7",
			"data-prohibitions": "[editContent]",
			defaultValue: "perfil",
			className: "w-full",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
					"data-uid": "src/pages/Settings.tsx:72:9",
					"data-prohibitions": "[editContent]",
					className: "mb-6 grid w-full sm:w-auto sm:inline-grid grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						"data-uid": "src/pages/Settings.tsx:73:11",
						"data-prohibitions": "[]",
						value: "perfil",
						children: "Perfil e Notificações"
					}), user.role === "student" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						"data-uid": "src/pages/Settings.tsx:74:39",
						"data-prohibitions": "[]",
						value: "dados",
						children: "Meus Dados"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					"data-uid": "src/pages/Settings.tsx:77:9",
					"data-prohibitions": "[editContent]",
					value: "perfil",
					className: "space-y-6 mt-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						"data-uid": "src/pages/Settings.tsx:78:11",
						"data-prohibitions": "[editContent]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
							"data-uid": "src/pages/Settings.tsx:79:13",
							"data-prohibitions": "[]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								"data-uid": "src/pages/Settings.tsx:80:15",
								"data-prohibitions": "[]",
								children: "Personalização de Avatar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
								"data-uid": "src/pages/Settings.tsx:81:15",
								"data-prohibitions": "[]",
								children: "Escolha uma imagem para identificar seu perfil no painel de contas."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							"data-uid": "src/pages/Settings.tsx:85:13",
							"data-prohibitions": "[editContent]",
							className: "space-y-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Settings.tsx:86:15",
								"data-prohibitions": "[editContent]",
								className: "flex flex-col sm:flex-row items-center gap-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
									"data-uid": "src/pages/Settings.tsx:87:17",
									"data-prohibitions": "[editContent]",
									className: "h-24 w-24 border-2 border-slate-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, {
										"data-uid": "src/pages/Settings.tsx:88:19",
										"data-prohibitions": "[editContent]",
										src: avatar || `https://img.usecurling.com/ppl/thumbnail?seed=${user.id}`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, {
										"data-uid": "src/pages/Settings.tsx:91:19",
										"data-prohibitions": "[editContent]",
										className: "text-2xl",
										children: user.name.substring(0, 2).toUpperCase()
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Settings.tsx:95:17",
									"data-prohibitions": "[]",
									className: "space-y-3 flex-1 w-full",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
											"data-uid": "src/pages/Settings.tsx:96:19",
											"data-prohibitions": "[]",
											htmlFor: "avatar-upload",
											className: "flex items-center gap-2 cursor-pointer w-fit text-primary font-medium border border-primary/20 bg-primary/5 hover:bg-primary/10 px-4 py-2 rounded-md transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, {
												"data-uid": "src/pages/Settings.tsx:100:21",
												"data-prohibitions": "[editContent]",
												className: "w-4 h-4"
											}), " Enviar Nova Foto"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											"data-uid": "src/pages/Settings.tsx:102:19",
											"data-prohibitions": "[editContent]",
											id: "avatar-upload",
											type: "file",
											accept: "image/*",
											className: "hidden",
											onChange: handleFileChange
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											"data-uid": "src/pages/Settings.tsx:109:19",
											"data-prohibitions": "[]",
											className: "text-xs text-muted-foreground",
											children: "O avatar será visível no Painel Familiar e na barra de navegação."
										})
									]
								})]
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						"data-uid": "src/pages/Settings.tsx:117:11",
						"data-prohibitions": "[]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
								"data-uid": "src/pages/Settings.tsx:118:13",
								"data-prohibitions": "[]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
									"data-uid": "src/pages/Settings.tsx:119:15",
									"data-prohibitions": "[]",
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {
										"data-uid": "src/pages/Settings.tsx:120:17",
										"data-prohibitions": "[editContent]",
										className: "w-5 h-5"
									}), " Preferências de Notificações"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
									"data-uid": "src/pages/Settings.tsx:122:15",
									"data-prohibitions": "[]",
									children: "Gerencie quais alertas deseja receber para este perfil específico."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								"data-uid": "src/pages/Settings.tsx:126:13",
								"data-prohibitions": "[]",
								className: "space-y-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Settings.tsx:127:15",
									"data-prohibitions": "[]",
									className: "flex items-center justify-between border-b pb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/pages/Settings.tsx:128:17",
										"data-prohibitions": "[]",
										className: "space-y-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											"data-uid": "src/pages/Settings.tsx:129:19",
											"data-prohibitions": "[]",
											className: "text-base",
											children: "Atualizações de Progresso"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											"data-uid": "src/pages/Settings.tsx:130:19",
											"data-prohibitions": "[]",
											className: "text-sm text-muted-foreground",
											children: "Receba alertas quando áreas de avaliação forem concluídas no portal."
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										"data-uid": "src/pages/Settings.tsx:134:17",
										"data-prohibitions": "[editContent]",
										checked: progressUpdates,
										onCheckedChange: setProgressUpdates
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Settings.tsx:137:15",
									"data-prohibitions": "[]",
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/pages/Settings.tsx:138:17",
										"data-prohibitions": "[]",
										className: "space-y-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											"data-uid": "src/pages/Settings.tsx:139:19",
											"data-prohibitions": "[]",
											className: "text-base",
											children: "Status de Avaliação"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											"data-uid": "src/pages/Settings.tsx:140:19",
											"data-prohibitions": "[]",
											className: "text-sm text-muted-foreground",
											children: "Seja avisado quando o professor aprovar ou solicitar revisão de exames."
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										"data-uid": "src/pages/Settings.tsx:144:17",
										"data-prohibitions": "[editContent]",
										checked: evaluationStatus,
										onCheckedChange: setEvaluationStatus
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardFooter, {
								"data-uid": "src/pages/Settings.tsx:147:13",
								"data-prohibitions": "[]",
								className: "flex justify-end pt-6 border-t bg-slate-50",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									"data-uid": "src/pages/Settings.tsx:148:15",
									"data-prohibitions": "[]",
									onClick: handleSaveProfile,
									size: "lg",
									children: "Salvar Perfil"
								})
							})
						]
					})]
				}),
				user.role === "student" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					"data-uid": "src/pages/Settings.tsx:156:11",
					"data-prohibitions": "[]",
					value: "dados",
					className: "space-y-6 mt-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						"data-uid": "src/pages/Settings.tsx:157:13",
						"data-prohibitions": "[]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
								"data-uid": "src/pages/Settings.tsx:158:15",
								"data-prohibitions": "[]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
									"data-uid": "src/pages/Settings.tsx:159:17",
									"data-prohibitions": "[]",
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleUser, {
										"data-uid": "src/pages/Settings.tsx:160:19",
										"data-prohibitions": "[editContent]",
										className: "w-5 h-5 text-primary"
									}), " Meus Dados Cadastrais"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
									"data-uid": "src/pages/Settings.tsx:162:17",
									"data-prohibitions": "[]",
									children: "Mantenha suas informações pessoais e de endereço atualizadas na associação."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								"data-uid": "src/pages/Settings.tsx:166:15",
								"data-prohibitions": "[]",
								className: "space-y-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Settings.tsx:167:17",
									"data-prohibitions": "[]",
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Settings.tsx:168:19",
											"data-prohibitions": "[]",
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/pages/Settings.tsx:169:21",
												"data-prohibitions": "[]",
												children: "Nome Completo"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												"data-uid": "src/pages/Settings.tsx:170:21",
												"data-prohibitions": "[editContent]",
												value: formData.name || "",
												onChange: (e) => updateForm("name", e.target.value)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Settings.tsx:175:19",
											"data-prohibitions": "[]",
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/pages/Settings.tsx:176:21",
												"data-prohibitions": "[]",
												children: "E-mail"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												"data-uid": "src/pages/Settings.tsx:177:21",
												"data-prohibitions": "[editContent]",
												value: formData.email || "",
												onChange: (e) => updateForm("email", e.target.value)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Settings.tsx:182:19",
											"data-prohibitions": "[]",
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/pages/Settings.tsx:183:21",
												"data-prohibitions": "[]",
												children: "Academia / Unidade"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												"data-uid": "src/pages/Settings.tsx:184:21",
												"data-prohibitions": "[editContent]",
												value: formData.team || "",
												disabled: true,
												className: "bg-muted"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Settings.tsx:186:19",
											"data-prohibitions": "[]",
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/pages/Settings.tsx:187:21",
												"data-prohibitions": "[]",
												children: "Faixa Atual"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												"data-uid": "src/pages/Settings.tsx:188:21",
												"data-prohibitions": "[editContent]",
												value: formData.belt || "",
												disabled: true,
												className: "bg-muted"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Settings.tsx:190:19",
											"data-prohibitions": "[]",
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/pages/Settings.tsx:191:21",
												"data-prohibitions": "[]",
												children: "Data de Nascimento"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												"data-uid": "src/pages/Settings.tsx:192:21",
												"data-prohibitions": "[editContent]",
												type: "date",
												value: formData.birthDate || "",
												onChange: (e) => updateForm("birthDate", e.target.value)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Settings.tsx:198:19",
											"data-prohibitions": "[]",
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/pages/Settings.tsx:199:21",
												"data-prohibitions": "[]",
												children: "CPF"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												"data-uid": "src/pages/Settings.tsx:200:21",
												"data-prohibitions": "[editContent]",
												value: formData.cpf || "",
												onChange: (e) => updateForm("cpf", e.target.value)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Settings.tsx:205:19",
											"data-prohibitions": "[]",
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/pages/Settings.tsx:206:21",
												"data-prohibitions": "[]",
												children: "Telefone / WhatsApp"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												"data-uid": "src/pages/Settings.tsx:207:21",
												"data-prohibitions": "[editContent]",
												value: formData.phone || "",
												onChange: (e) => updateForm("phone", e.target.value)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Settings.tsx:212:19",
											"data-prohibitions": "[]",
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/pages/Settings.tsx:213:21",
												"data-prohibitions": "[]",
												children: "RG"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												"data-uid": "src/pages/Settings.tsx:214:21",
												"data-prohibitions": "[editContent]",
												value: formData.rg || "",
												onChange: (e) => updateForm("rg", e.target.value)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Settings.tsx:219:19",
											"data-prohibitions": "[]",
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/pages/Settings.tsx:220:21",
												"data-prohibitions": "[]",
												children: "Órgão Emissor"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												"data-uid": "src/pages/Settings.tsx:221:21",
												"data-prohibitions": "[editContent]",
												value: formData.issuingBody || "",
												onChange: (e) => updateForm("issuingBody", e.target.value)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Settings.tsx:226:19",
											"data-prohibitions": "[]",
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/pages/Settings.tsx:227:21",
												"data-prohibitions": "[]",
												children: "Nacionalidade"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												"data-uid": "src/pages/Settings.tsx:228:21",
												"data-prohibitions": "[editContent]",
												value: formData.nationality || "",
												onChange: (e) => updateForm("nationality", e.target.value)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Settings.tsx:233:19",
											"data-prohibitions": "[]",
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/pages/Settings.tsx:234:21",
												"data-prohibitions": "[]",
												children: "Naturalidade"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												"data-uid": "src/pages/Settings.tsx:235:21",
												"data-prohibitions": "[editContent]",
												value: formData.placeOfBirth || "",
												onChange: (e) => updateForm("placeOfBirth", e.target.value)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Settings.tsx:240:19",
											"data-prohibitions": "[]",
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/pages/Settings.tsx:241:21",
												"data-prohibitions": "[]",
												children: "Profissão"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												"data-uid": "src/pages/Settings.tsx:242:21",
												"data-prohibitions": "[editContent]",
												value: formData.profession || "",
												onChange: (e) => updateForm("profession", e.target.value)
											})]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Settings.tsx:249:17",
									"data-prohibitions": "[]",
									className: "pt-4 border-t space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										"data-uid": "src/pages/Settings.tsx:250:19",
										"data-prohibitions": "[]",
										className: "font-semibold text-slate-800",
										children: "Endereço"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/pages/Settings.tsx:251:19",
										"data-prohibitions": "[]",
										className: "grid grid-cols-1 md:grid-cols-3 gap-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												"data-uid": "src/pages/Settings.tsx:252:21",
												"data-prohibitions": "[]",
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													"data-uid": "src/pages/Settings.tsx:253:23",
													"data-prohibitions": "[]",
													children: "CEP"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													"data-uid": "src/pages/Settings.tsx:254:23",
													"data-prohibitions": "[editContent]",
													value: formData.zipCode || "",
													onChange: (e) => updateForm("zipCode", e.target.value)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												"data-uid": "src/pages/Settings.tsx:259:21",
												"data-prohibitions": "[]",
												className: "space-y-1 md:col-span-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													"data-uid": "src/pages/Settings.tsx:260:23",
													"data-prohibitions": "[]",
													children: "Rua / Avenida"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													"data-uid": "src/pages/Settings.tsx:261:23",
													"data-prohibitions": "[editContent]",
													value: formData.address || "",
													onChange: (e) => updateForm("address", e.target.value)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												"data-uid": "src/pages/Settings.tsx:266:21",
												"data-prohibitions": "[]",
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													"data-uid": "src/pages/Settings.tsx:267:23",
													"data-prohibitions": "[]",
													children: "Número"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													"data-uid": "src/pages/Settings.tsx:268:23",
													"data-prohibitions": "[editContent]",
													value: formData.addressNumber || "",
													onChange: (e) => updateForm("addressNumber", e.target.value)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												"data-uid": "src/pages/Settings.tsx:273:21",
												"data-prohibitions": "[]",
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													"data-uid": "src/pages/Settings.tsx:274:23",
													"data-prohibitions": "[]",
													children: "Complemento"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													"data-uid": "src/pages/Settings.tsx:275:23",
													"data-prohibitions": "[editContent]",
													value: formData.addressComplement || "",
													onChange: (e) => updateForm("addressComplement", e.target.value)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												"data-uid": "src/pages/Settings.tsx:280:21",
												"data-prohibitions": "[]",
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													"data-uid": "src/pages/Settings.tsx:281:23",
													"data-prohibitions": "[]",
													children: "Bairro"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													"data-uid": "src/pages/Settings.tsx:282:23",
													"data-prohibitions": "[editContent]",
													value: formData.neighborhood || "",
													onChange: (e) => updateForm("neighborhood", e.target.value)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												"data-uid": "src/pages/Settings.tsx:287:21",
												"data-prohibitions": "[]",
												className: "space-y-1 md:col-span-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													"data-uid": "src/pages/Settings.tsx:288:23",
													"data-prohibitions": "[]",
													children: "Cidade"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													"data-uid": "src/pages/Settings.tsx:289:23",
													"data-prohibitions": "[editContent]",
													value: formData.city || "",
													onChange: (e) => updateForm("city", e.target.value)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												"data-uid": "src/pages/Settings.tsx:294:21",
												"data-prohibitions": "[]",
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													"data-uid": "src/pages/Settings.tsx:295:23",
													"data-prohibitions": "[]",
													children: "Estado"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													"data-uid": "src/pages/Settings.tsx:296:23",
													"data-prohibitions": "[editContent]",
													value: formData.state || "",
													onChange: (e) => updateForm("state", e.target.value)
												})]
											})
										]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardFooter, {
								"data-uid": "src/pages/Settings.tsx:304:15",
								"data-prohibitions": "[]",
								className: "flex justify-end pt-6 border-t bg-slate-50",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									"data-uid": "src/pages/Settings.tsx:305:17",
									"data-prohibitions": "[]",
									onClick: handleSaveData,
									size: "lg",
									children: "Salvar Dados"
								})
							})
						]
					})
				})
			]
		})]
	});
}
//#endregion
export { Settings as default };

//# sourceMappingURL=Settings-Cay3o8lX.js.map