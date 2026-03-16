import { c as useComposedRefs, l as require_jsx_runtime, n as cn, p as __toESM, t as Button, u as require_react } from "./button-CtkNwNeZ.js";
import { t as createLucideIcon } from "./createLucideIcon-CgkHMTCU.js";
import { t as Textarea } from "./textarea-DtgrMlpi.js";
import { a as useControllableState, c as composeEventHandlers, s as createContextScope, t as Primitive } from "./dist-Br0rtElE.js";
import { t as Presence } from "./dist-B0K36G7l.js";
import { n as Label, r as useSize, t as usePrevious } from "./dist-DZv4aKvl.js";
import { t as useDirection } from "./dist-COEMvfnV.js";
import { n as Root, r as createRovingFocusGroupScope, t as Item } from "./dist-CntaJs40.js";
import { M as useAppStore, a as Checkbox } from "./index-ngk8hiu5.js";
import { n as amarelaQuestions } from "./ExamMirrorDialog-Ba5JldZD.js";
import { t as Progress } from "./progress-CSsOb8ys.js";
var Circle = createLucideIcon("circle", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]);
//#endregion
//#region ../../cache/modules/sistema-de-gestao-atkdgv-9986a/node_modules/.pnpm/@radix-ui+react-radio-group@1.3.8_@types+react-dom@19.2.3_@types+react@19.2.14__@types+_cc2a70da647cefa06e7f90fd9b481f08/node_modules/@radix-ui/react-radio-group/dist/index.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var RADIO_NAME = "Radio";
var [createRadioContext, createRadioScope] = createContextScope(RADIO_NAME);
var [RadioProvider, useRadioContext] = createRadioContext(RADIO_NAME);
var Radio = import_react.forwardRef((props, forwardedRef) => {
	const { __scopeRadio, name, checked = false, required, disabled, value = "on", onCheck, form, ...radioProps } = props;
	const [button, setButton] = import_react.useState(null);
	const composedRefs = useComposedRefs(forwardedRef, (node) => setButton(node));
	const hasConsumerStoppedPropagationRef = import_react.useRef(false);
	const isFormControl = button ? form || !!button.closest("form") : true;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadioProvider, {
		scope: __scopeRadio,
		checked,
		disabled,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.button, {
			type: "button",
			role: "radio",
			"aria-checked": checked,
			"data-state": getState(checked),
			"data-disabled": disabled ? "" : void 0,
			disabled,
			value,
			...radioProps,
			ref: composedRefs,
			onClick: composeEventHandlers(props.onClick, (event) => {
				if (!checked) onCheck?.();
				if (isFormControl) {
					hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
					if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
				}
			})
		}), isFormControl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioBubbleInput, {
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
Radio.displayName = RADIO_NAME;
var INDICATOR_NAME = "RadioIndicator";
var RadioIndicator = import_react.forwardRef((props, forwardedRef) => {
	const { __scopeRadio, forceMount, ...indicatorProps } = props;
	const context = useRadioContext(INDICATOR_NAME, __scopeRadio);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, {
		present: forceMount || context.checked,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.span, {
			"data-state": getState(context.checked),
			"data-disabled": context.disabled ? "" : void 0,
			...indicatorProps,
			ref: forwardedRef
		})
	});
});
RadioIndicator.displayName = INDICATOR_NAME;
var BUBBLE_INPUT_NAME = "RadioBubbleInput";
var RadioBubbleInput = import_react.forwardRef(({ __scopeRadio, control, checked, bubbles = true, ...props }, forwardedRef) => {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.input, {
		type: "radio",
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
RadioBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getState(checked) {
	return checked ? "checked" : "unchecked";
}
var ARROW_KEYS = [
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight"
];
var RADIO_GROUP_NAME = "RadioGroup";
var [createRadioGroupContext, createRadioGroupScope] = createContextScope(RADIO_GROUP_NAME, [createRovingFocusGroupScope, createRadioScope]);
var useRovingFocusGroupScope = createRovingFocusGroupScope();
var useRadioScope = createRadioScope();
var [RadioGroupProvider, useRadioGroupContext] = createRadioGroupContext(RADIO_GROUP_NAME);
var RadioGroup$1 = import_react.forwardRef((props, forwardedRef) => {
	const { __scopeRadioGroup, name, defaultValue, value: valueProp, required = false, disabled = false, orientation, dir, loop = true, onValueChange, ...groupProps } = props;
	const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeRadioGroup);
	const direction = useDirection(dir);
	const [value, setValue] = useControllableState({
		prop: valueProp,
		defaultProp: defaultValue ?? null,
		onChange: onValueChange,
		caller: RADIO_GROUP_NAME
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupProvider, {
		scope: __scopeRadioGroup,
		name,
		required,
		disabled,
		value,
		onValueChange: setValue,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
			asChild: true,
			...rovingFocusGroupScope,
			orientation,
			dir: direction,
			loop,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
				role: "radiogroup",
				"aria-required": required,
				"aria-orientation": orientation,
				"data-disabled": disabled ? "" : void 0,
				dir: direction,
				...groupProps,
				ref: forwardedRef
			})
		})
	});
});
RadioGroup$1.displayName = RADIO_GROUP_NAME;
var ITEM_NAME = "RadioGroupItem";
var RadioGroupItem$1 = import_react.forwardRef((props, forwardedRef) => {
	const { __scopeRadioGroup, disabled, ...itemProps } = props;
	const context = useRadioGroupContext(ITEM_NAME, __scopeRadioGroup);
	const isDisabled = context.disabled || disabled;
	const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeRadioGroup);
	const radioScope = useRadioScope(__scopeRadioGroup);
	const ref = import_react.useRef(null);
	const composedRefs = useComposedRefs(forwardedRef, ref);
	const checked = context.value === itemProps.value;
	const isArrowKeyPressedRef = import_react.useRef(false);
	import_react.useEffect(() => {
		const handleKeyDown = (event) => {
			if (ARROW_KEYS.includes(event.key)) isArrowKeyPressedRef.current = true;
		};
		const handleKeyUp = () => isArrowKeyPressedRef.current = false;
		document.addEventListener("keydown", handleKeyDown);
		document.addEventListener("keyup", handleKeyUp);
		return () => {
			document.removeEventListener("keydown", handleKeyDown);
			document.removeEventListener("keyup", handleKeyUp);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
		asChild: true,
		...rovingFocusGroupScope,
		focusable: !isDisabled,
		active: checked,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, {
			disabled: isDisabled,
			required: context.required,
			checked,
			...radioScope,
			...itemProps,
			name: context.name,
			ref: composedRefs,
			onCheck: () => context.onValueChange(itemProps.value),
			onKeyDown: composeEventHandlers((event) => {
				if (event.key === "Enter") event.preventDefault();
			}),
			onFocus: composeEventHandlers(itemProps.onFocus, () => {
				if (isArrowKeyPressedRef.current) ref.current?.click();
			})
		})
	});
});
RadioGroupItem$1.displayName = ITEM_NAME;
var INDICATOR_NAME2 = "RadioGroupIndicator";
var RadioGroupIndicator = import_react.forwardRef((props, forwardedRef) => {
	const { __scopeRadioGroup, ...indicatorProps } = props;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioIndicator, {
		...useRadioScope(__scopeRadioGroup),
		...indicatorProps,
		ref: forwardedRef
	});
});
RadioGroupIndicator.displayName = INDICATOR_NAME2;
var Root2 = RadioGroup$1;
var Item2 = RadioGroupItem$1;
var Indicator = RadioGroupIndicator;
//#endregion
//#region src/components/ui/radio-group.tsx
var RadioGroup = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root2, {
		"data-uid": "src/components/ui/radio-group.tsx:12:10",
		"data-prohibitions": "[editContent]",
		className: cn("grid gap-2", className),
		...props,
		ref
	});
});
RadioGroup.displayName = Root2.displayName;
var RadioGroupItem = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item2, {
		"data-uid": "src/components/ui/radio-group.tsx:21:5",
		"data-prohibitions": "[editContent]",
		ref,
		className: cn("aspect-square h-4 w-4 rounded-full border border-primary text-primary ring-offset-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", className),
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Indicator, {
			"data-uid": "src/components/ui/radio-group.tsx:29:7",
			"data-prohibitions": "[]",
			className: "flex items-center justify-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, {
				"data-uid": "src/components/ui/radio-group.tsx:30:9",
				"data-prohibitions": "[editContent]",
				className: "h-2.5 w-2.5 fill-current text-current"
			})
		})
	});
});
RadioGroupItem.displayName = Item2.displayName;
//#endregion
//#region src/components/dashboard/TheoryExamInline.tsx
function TheoryExamInline({ examId, onComplete }) {
	const { submitTheory } = useAppStore();
	const [currentQ, setCurrentQ] = (0, import_react.useState)(0);
	const [answers, setAnswers] = (0, import_react.useState)({});
	const handleNext = () => {
		if (currentQ < amarelaQuestions.length - 1) setCurrentQ((prev) => prev + 1);
		else {
			let correctCount = 0;
			amarelaQuestions.forEach((q) => {
				const ans = answers[q.id];
				if (q.type === "radio" && ans === q.answer) correctCount++;
				else if (q.type === "checkbox" && Array.isArray(ans) && Array.isArray(q.answer)) {
					if (ans.length === q.answer.length && ans.every((a) => q.answer.includes(a))) correctCount++;
				} else if (q.type === "text" && ans?.trim()) correctCount++;
			});
			submitTheory(examId, Math.round(correctCount / amarelaQuestions.length * 100), answers);
			onComplete();
		}
	};
	const q = amarelaQuestions[currentQ];
	const progress = currentQ / amarelaQuestions.length * 100;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/components/dashboard/TheoryExamInline.tsx:49:5",
		"data-prohibitions": "[editContent]",
		className: "bg-white rounded-xl border border-slate-200 shadow-sm p-6 animate-in fade-in slide-in-from-bottom-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/components/dashboard/TheoryExamInline.tsx:50:7",
				"data-prohibitions": "[editContent]",
				className: "mb-6 space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/components/dashboard/TheoryExamInline.tsx:51:9",
					"data-prohibitions": "[editContent]",
					className: "flex justify-between text-xs font-bold text-slate-500 uppercase tracking-wider",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"data-uid": "src/components/dashboard/TheoryExamInline.tsx:52:11",
						"data-prohibitions": "[]",
						children: "Missão Final (Teórica)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						"data-uid": "src/components/dashboard/TheoryExamInline.tsx:53:11",
						"data-prohibitions": "[editContent]",
						children: [
							"Questão ",
							currentQ + 1,
							" de ",
							amarelaQuestions.length
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
					"data-uid": "src/components/dashboard/TheoryExamInline.tsx:57:9",
					"data-prohibitions": "[editContent]",
					value: progress,
					className: "h-2 bg-slate-100 [&>div]:bg-indigo-600"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/components/dashboard/TheoryExamInline.tsx:60:7",
				"data-prohibitions": "[editContent]",
				className: "min-h-[220px]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						"data-uid": "src/components/dashboard/TheoryExamInline.tsx:61:9",
						"data-prohibitions": "[editContent]",
						className: "text-lg font-bold text-slate-800 leading-relaxed mb-4",
						children: q.text
					}),
					q.type === "radio" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup, {
						"data-uid": "src/components/dashboard/TheoryExamInline.tsx:64:11",
						"data-prohibitions": "[editContent]",
						value: answers[q.id]?.toString(),
						onValueChange: (val) => setAnswers((prev) => ({
							...prev,
							[q.id]: parseInt(val)
						})),
						className: "space-y-3",
						children: q.options?.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/components/dashboard/TheoryExamInline.tsx:70:15",
							"data-prohibitions": "[editContent]",
							className: "flex items-center space-x-3 border p-3 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
								"data-uid": "src/components/dashboard/TheoryExamInline.tsx:74:17",
								"data-prohibitions": "[editContent]",
								value: idx.toString(),
								id: `r-${idx}`,
								className: "text-indigo-600 border-indigo-300"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								"data-uid": "src/components/dashboard/TheoryExamInline.tsx:79:17",
								"data-prohibitions": "[editContent]",
								htmlFor: `r-${idx}`,
								className: "text-sm font-medium flex-1 cursor-pointer",
								children: opt
							})]
						}, idx))
					}),
					q.type === "checkbox" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-uid": "src/components/dashboard/TheoryExamInline.tsx:88:11",
						"data-prohibitions": "[editContent]",
						className: "space-y-3",
						children: q.options?.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/components/dashboard/TheoryExamInline.tsx:90:15",
							"data-prohibitions": "[editContent]",
							className: "flex items-center space-x-3 border p-3 rounded-lg hover:bg-slate-50 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								"data-uid": "src/components/dashboard/TheoryExamInline.tsx:94:17",
								"data-prohibitions": "[editContent]",
								id: `c-${idx}`,
								checked: (answers[q.id] || []).includes(idx),
								className: "data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600 border-indigo-300",
								onCheckedChange: (c) => {
									const curr = answers[q.id] || [];
									if (c) setAnswers((prev) => ({
										...prev,
										[q.id]: [...curr, idx]
									}));
									else setAnswers((prev) => ({
										...prev,
										[q.id]: curr.filter((v) => v !== idx)
									}));
								}
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								"data-uid": "src/components/dashboard/TheoryExamInline.tsx:108:17",
								"data-prohibitions": "[editContent]",
								htmlFor: `c-${idx}`,
								className: "text-sm font-medium flex-1 cursor-pointer",
								children: opt
							})]
						}, idx))
					}),
					q.type === "text" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						"data-uid": "src/components/dashboard/TheoryExamInline.tsx:117:11",
						"data-prohibitions": "[editContent]",
						className: "min-h-[120px] text-sm resize-none focus-visible:ring-indigo-500",
						placeholder: "Digite sua resposta descritiva aqui...",
						value: answers[q.id] || "",
						onChange: (e) => setAnswers((prev) => ({
							...prev,
							[q.id]: e.target.value
						}))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/components/dashboard/TheoryExamInline.tsx:126:7",
				"data-prohibitions": "[editContent]",
				className: "mt-8 flex justify-between pt-4 border-t border-slate-100",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					"data-uid": "src/components/dashboard/TheoryExamInline.tsx:127:9",
					"data-prohibitions": "[]",
					variant: "outline",
					disabled: currentQ === 0,
					onClick: () => setCurrentQ((prev) => prev - 1),
					children: "Anterior"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					"data-uid": "src/components/dashboard/TheoryExamInline.tsx:134:9",
					"data-prohibitions": "[editContent]",
					className: "bg-indigo-600 hover:bg-indigo-700",
					onClick: handleNext,
					children: currentQ === amarelaQuestions.length - 1 ? "Enviar Prova" : "Próxima"
				})]
			})
		]
	});
}
//#endregion
export { TheoryExamInline as t };

//# sourceMappingURL=TheoryExamInline-DXhH9cYX.js.map