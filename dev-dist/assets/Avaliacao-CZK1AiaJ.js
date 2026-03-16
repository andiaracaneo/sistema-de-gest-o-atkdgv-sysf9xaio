import { d as require_jsx_runtime, f as require_react, h as __toESM, n as cn, t as Button, u as useComposedRefs } from "./button-aGNdR3KN.js";
import "./react-dom-CJryXle7.js";
import { n as Lock, t as Textarea } from "./textarea-C3u3IaRP.js";
import { a as useControllableState, c as composeEventHandlers, s as createContextScope, t as Primitive } from "./dist-DE1ndObw.js";
import { n as Label, r as useSize, t as usePrevious } from "./dist-CWG4qvS1.js";
import { n as createCollection, t as useDirection } from "./dist-BiVeSLzz.js";
import { t as clamp } from "./dist-BWTpvBMJ.js";
import { F as Navigate, L as useNavigate, M as useAppStore, N as toast, R as useParams, d as CardTitle, l as CardFooter, o as Card, s as CardContent, u as CardHeader } from "./index-lP1MrApA.js";
//#region ../../cache/modules/sistema-de-gestao-atkdgv-9986a/node_modules/.pnpm/@radix-ui+react-slider@1.3.6_@types+react-dom@19.2.3_@types+react@19.2.14__@types+react_c6a3fae91eb6750caf661d179680cb4a/node_modules/@radix-ui/react-slider/dist/index.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PAGE_KEYS = ["PageUp", "PageDown"];
var ARROW_KEYS = [
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight"
];
var BACK_KEYS = {
	"from-left": [
		"Home",
		"PageDown",
		"ArrowDown",
		"ArrowLeft"
	],
	"from-right": [
		"Home",
		"PageDown",
		"ArrowDown",
		"ArrowRight"
	],
	"from-bottom": [
		"Home",
		"PageDown",
		"ArrowDown",
		"ArrowLeft"
	],
	"from-top": [
		"Home",
		"PageDown",
		"ArrowUp",
		"ArrowLeft"
	]
};
var SLIDER_NAME = "Slider";
var [Collection, useCollection, createCollectionScope] = createCollection(SLIDER_NAME);
var [createSliderContext, createSliderScope] = createContextScope(SLIDER_NAME, [createCollectionScope]);
var [SliderProvider, useSliderContext] = createSliderContext(SLIDER_NAME);
var Slider$1 = import_react.forwardRef((props, forwardedRef) => {
	const { name, min = 0, max = 100, step = 1, orientation = "horizontal", disabled = false, minStepsBetweenThumbs = 0, defaultValue = [min], value, onValueChange = () => {}, onValueCommit = () => {}, inverted = false, form, ...sliderProps } = props;
	const thumbRefs = import_react.useRef(/* @__PURE__ */ new Set());
	const valueIndexToChangeRef = import_react.useRef(0);
	const SliderOrientation = orientation === "horizontal" ? SliderHorizontal : SliderVertical;
	const [values = [], setValues] = useControllableState({
		prop: value,
		defaultProp: defaultValue,
		onChange: (value2) => {
			[...thumbRefs.current][valueIndexToChangeRef.current]?.focus();
			onValueChange(value2);
		}
	});
	const valuesBeforeSlideStartRef = import_react.useRef(values);
	function handleSlideStart(value2) {
		updateValues(value2, getClosestValueIndex(values, value2));
	}
	function handleSlideMove(value2) {
		updateValues(value2, valueIndexToChangeRef.current);
	}
	function handleSlideEnd() {
		const prevValue = valuesBeforeSlideStartRef.current[valueIndexToChangeRef.current];
		if (values[valueIndexToChangeRef.current] !== prevValue) onValueCommit(values);
	}
	function updateValues(value2, atIndex, { commit } = { commit: false }) {
		const decimalCount = getDecimalCount(step);
		const nextValue = clamp(roundValue(Math.round((value2 - min) / step) * step + min, decimalCount), [min, max]);
		setValues((prevValues = []) => {
			const nextValues = getNextSortedValues(prevValues, nextValue, atIndex);
			if (hasMinStepsBetweenValues(nextValues, minStepsBetweenThumbs * step)) {
				valueIndexToChangeRef.current = nextValues.indexOf(nextValue);
				const hasChanged = String(nextValues) !== String(prevValues);
				if (hasChanged && commit) onValueCommit(nextValues);
				return hasChanged ? nextValues : prevValues;
			} else return prevValues;
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderProvider, {
		scope: props.__scopeSlider,
		name,
		disabled,
		min,
		max,
		valueIndexToChangeRef,
		thumbs: thumbRefs.current,
		values,
		orientation,
		form,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collection.Provider, {
			scope: props.__scopeSlider,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collection.Slot, {
				scope: props.__scopeSlider,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderOrientation, {
					"aria-disabled": disabled,
					"data-disabled": disabled ? "" : void 0,
					...sliderProps,
					ref: forwardedRef,
					onPointerDown: composeEventHandlers(sliderProps.onPointerDown, () => {
						if (!disabled) valuesBeforeSlideStartRef.current = values;
					}),
					min,
					max,
					inverted,
					onSlideStart: disabled ? void 0 : handleSlideStart,
					onSlideMove: disabled ? void 0 : handleSlideMove,
					onSlideEnd: disabled ? void 0 : handleSlideEnd,
					onHomeKeyDown: () => !disabled && updateValues(min, 0, { commit: true }),
					onEndKeyDown: () => !disabled && updateValues(max, values.length - 1, { commit: true }),
					onStepKeyDown: ({ event, direction: stepDirection }) => {
						if (!disabled) {
							const multiplier = PAGE_KEYS.includes(event.key) || event.shiftKey && ARROW_KEYS.includes(event.key) ? 10 : 1;
							const atIndex = valueIndexToChangeRef.current;
							const value2 = values[atIndex];
							updateValues(value2 + step * multiplier * stepDirection, atIndex, { commit: true });
						}
					}
				})
			})
		})
	});
});
Slider$1.displayName = SLIDER_NAME;
var [SliderOrientationProvider, useSliderOrientationContext] = createSliderContext(SLIDER_NAME, {
	startEdge: "left",
	endEdge: "right",
	size: "width",
	direction: 1
});
var SliderHorizontal = import_react.forwardRef((props, forwardedRef) => {
	const { min, max, dir, inverted, onSlideStart, onSlideMove, onSlideEnd, onStepKeyDown, ...sliderProps } = props;
	const [slider, setSlider] = import_react.useState(null);
	const composedRefs = useComposedRefs(forwardedRef, (node) => setSlider(node));
	const rectRef = import_react.useRef(void 0);
	const direction = useDirection(dir);
	const isDirectionLTR = direction === "ltr";
	const isSlidingFromLeft = isDirectionLTR && !inverted || !isDirectionLTR && inverted;
	function getValueFromPointer(pointerPosition) {
		const rect = rectRef.current || slider.getBoundingClientRect();
		const value = linearScale([0, rect.width], isSlidingFromLeft ? [min, max] : [max, min]);
		rectRef.current = rect;
		return value(pointerPosition - rect.left);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderOrientationProvider, {
		scope: props.__scopeSlider,
		startEdge: isSlidingFromLeft ? "left" : "right",
		endEdge: isSlidingFromLeft ? "right" : "left",
		direction: isSlidingFromLeft ? 1 : -1,
		size: "width",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderImpl, {
			dir: direction,
			"data-orientation": "horizontal",
			...sliderProps,
			ref: composedRefs,
			style: {
				...sliderProps.style,
				["--radix-slider-thumb-transform"]: "translateX(-50%)"
			},
			onSlideStart: (event) => {
				const value = getValueFromPointer(event.clientX);
				onSlideStart?.(value);
			},
			onSlideMove: (event) => {
				const value = getValueFromPointer(event.clientX);
				onSlideMove?.(value);
			},
			onSlideEnd: () => {
				rectRef.current = void 0;
				onSlideEnd?.();
			},
			onStepKeyDown: (event) => {
				const isBackKey = BACK_KEYS[isSlidingFromLeft ? "from-left" : "from-right"].includes(event.key);
				onStepKeyDown?.({
					event,
					direction: isBackKey ? -1 : 1
				});
			}
		})
	});
});
var SliderVertical = import_react.forwardRef((props, forwardedRef) => {
	const { min, max, inverted, onSlideStart, onSlideMove, onSlideEnd, onStepKeyDown, ...sliderProps } = props;
	const sliderRef = import_react.useRef(null);
	const ref = useComposedRefs(forwardedRef, sliderRef);
	const rectRef = import_react.useRef(void 0);
	const isSlidingFromBottom = !inverted;
	function getValueFromPointer(pointerPosition) {
		const rect = rectRef.current || sliderRef.current.getBoundingClientRect();
		const value = linearScale([0, rect.height], isSlidingFromBottom ? [max, min] : [min, max]);
		rectRef.current = rect;
		return value(pointerPosition - rect.top);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderOrientationProvider, {
		scope: props.__scopeSlider,
		startEdge: isSlidingFromBottom ? "bottom" : "top",
		endEdge: isSlidingFromBottom ? "top" : "bottom",
		size: "height",
		direction: isSlidingFromBottom ? 1 : -1,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderImpl, {
			"data-orientation": "vertical",
			...sliderProps,
			ref,
			style: {
				...sliderProps.style,
				["--radix-slider-thumb-transform"]: "translateY(50%)"
			},
			onSlideStart: (event) => {
				const value = getValueFromPointer(event.clientY);
				onSlideStart?.(value);
			},
			onSlideMove: (event) => {
				const value = getValueFromPointer(event.clientY);
				onSlideMove?.(value);
			},
			onSlideEnd: () => {
				rectRef.current = void 0;
				onSlideEnd?.();
			},
			onStepKeyDown: (event) => {
				const isBackKey = BACK_KEYS[isSlidingFromBottom ? "from-bottom" : "from-top"].includes(event.key);
				onStepKeyDown?.({
					event,
					direction: isBackKey ? -1 : 1
				});
			}
		})
	});
});
var SliderImpl = import_react.forwardRef((props, forwardedRef) => {
	const { __scopeSlider, onSlideStart, onSlideMove, onSlideEnd, onHomeKeyDown, onEndKeyDown, onStepKeyDown, ...sliderProps } = props;
	const context = useSliderContext(SLIDER_NAME, __scopeSlider);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.span, {
		...sliderProps,
		ref: forwardedRef,
		onKeyDown: composeEventHandlers(props.onKeyDown, (event) => {
			if (event.key === "Home") {
				onHomeKeyDown(event);
				event.preventDefault();
			} else if (event.key === "End") {
				onEndKeyDown(event);
				event.preventDefault();
			} else if (PAGE_KEYS.concat(ARROW_KEYS).includes(event.key)) {
				onStepKeyDown(event);
				event.preventDefault();
			}
		}),
		onPointerDown: composeEventHandlers(props.onPointerDown, (event) => {
			const target = event.target;
			target.setPointerCapture(event.pointerId);
			event.preventDefault();
			if (context.thumbs.has(target)) target.focus();
			else onSlideStart(event);
		}),
		onPointerMove: composeEventHandlers(props.onPointerMove, (event) => {
			if (event.target.hasPointerCapture(event.pointerId)) onSlideMove(event);
		}),
		onPointerUp: composeEventHandlers(props.onPointerUp, (event) => {
			const target = event.target;
			if (target.hasPointerCapture(event.pointerId)) {
				target.releasePointerCapture(event.pointerId);
				onSlideEnd(event);
			}
		})
	});
});
var TRACK_NAME = "SliderTrack";
var SliderTrack = import_react.forwardRef((props, forwardedRef) => {
	const { __scopeSlider, ...trackProps } = props;
	const context = useSliderContext(TRACK_NAME, __scopeSlider);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.span, {
		"data-disabled": context.disabled ? "" : void 0,
		"data-orientation": context.orientation,
		...trackProps,
		ref: forwardedRef
	});
});
SliderTrack.displayName = TRACK_NAME;
var RANGE_NAME = "SliderRange";
var SliderRange = import_react.forwardRef((props, forwardedRef) => {
	const { __scopeSlider, ...rangeProps } = props;
	const context = useSliderContext(RANGE_NAME, __scopeSlider);
	const orientation = useSliderOrientationContext(RANGE_NAME, __scopeSlider);
	const composedRefs = useComposedRefs(forwardedRef, import_react.useRef(null));
	const valuesCount = context.values.length;
	const percentages = context.values.map((value) => convertValueToPercentage(value, context.min, context.max));
	const offsetStart = valuesCount > 1 ? Math.min(...percentages) : 0;
	const offsetEnd = 100 - Math.max(...percentages);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.span, {
		"data-orientation": context.orientation,
		"data-disabled": context.disabled ? "" : void 0,
		...rangeProps,
		ref: composedRefs,
		style: {
			...props.style,
			[orientation.startEdge]: offsetStart + "%",
			[orientation.endEdge]: offsetEnd + "%"
		}
	});
});
SliderRange.displayName = RANGE_NAME;
var THUMB_NAME = "SliderThumb";
var SliderThumb = import_react.forwardRef((props, forwardedRef) => {
	const getItems = useCollection(props.__scopeSlider);
	const [thumb, setThumb] = import_react.useState(null);
	const composedRefs = useComposedRefs(forwardedRef, (node) => setThumb(node));
	const index = import_react.useMemo(() => thumb ? getItems().findIndex((item) => item.ref.current === thumb) : -1, [getItems, thumb]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderThumbImpl, {
		...props,
		ref: composedRefs,
		index
	});
});
var SliderThumbImpl = import_react.forwardRef((props, forwardedRef) => {
	const { __scopeSlider, index, name, ...thumbProps } = props;
	const context = useSliderContext(THUMB_NAME, __scopeSlider);
	const orientation = useSliderOrientationContext(THUMB_NAME, __scopeSlider);
	const [thumb, setThumb] = import_react.useState(null);
	const composedRefs = useComposedRefs(forwardedRef, (node) => setThumb(node));
	const isFormControl = thumb ? context.form || !!thumb.closest("form") : true;
	const size = useSize(thumb);
	const value = context.values[index];
	const percent = value === void 0 ? 0 : convertValueToPercentage(value, context.min, context.max);
	const label = getLabel(index, context.values.length);
	const orientationSize = size?.[orientation.size];
	const thumbInBoundsOffset = orientationSize ? getThumbInBoundsOffset(orientationSize, percent, orientation.direction) : 0;
	import_react.useEffect(() => {
		if (thumb) {
			context.thumbs.add(thumb);
			return () => {
				context.thumbs.delete(thumb);
			};
		}
	}, [thumb, context.thumbs]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		style: {
			transform: "var(--radix-slider-thumb-transform)",
			position: "absolute",
			[orientation.startEdge]: `calc(${percent}% + ${thumbInBoundsOffset}px)`
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collection.ItemSlot, {
			scope: props.__scopeSlider,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.span, {
				role: "slider",
				"aria-label": props["aria-label"] || label,
				"aria-valuemin": context.min,
				"aria-valuenow": value,
				"aria-valuemax": context.max,
				"aria-orientation": context.orientation,
				"data-orientation": context.orientation,
				"data-disabled": context.disabled ? "" : void 0,
				tabIndex: context.disabled ? void 0 : 0,
				...thumbProps,
				ref: composedRefs,
				style: value === void 0 ? { display: "none" } : props.style,
				onFocus: composeEventHandlers(props.onFocus, () => {
					context.valueIndexToChangeRef.current = index;
				})
			})
		}), isFormControl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderBubbleInput, {
			name: name ?? (context.name ? context.name + (context.values.length > 1 ? "[]" : "") : void 0),
			form: context.form,
			value
		}, index)]
	});
});
SliderThumb.displayName = THUMB_NAME;
var BUBBLE_INPUT_NAME = "RadioBubbleInput";
var SliderBubbleInput = import_react.forwardRef(({ __scopeSlider, value, ...props }, forwardedRef) => {
	const ref = import_react.useRef(null);
	const composedRefs = useComposedRefs(ref, forwardedRef);
	const prevValue = usePrevious(value);
	import_react.useEffect(() => {
		const input = ref.current;
		if (!input) return;
		const inputProto = window.HTMLInputElement.prototype;
		const setValue = Object.getOwnPropertyDescriptor(inputProto, "value").set;
		if (prevValue !== value && setValue) {
			const event = new Event("input", { bubbles: true });
			setValue.call(input, value);
			input.dispatchEvent(event);
		}
	}, [prevValue, value]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.input, {
		style: { display: "none" },
		...props,
		ref: composedRefs,
		defaultValue: value
	});
});
SliderBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getNextSortedValues(prevValues = [], nextValue, atIndex) {
	const nextValues = [...prevValues];
	nextValues[atIndex] = nextValue;
	return nextValues.sort((a, b) => a - b);
}
function convertValueToPercentage(value, min, max) {
	return clamp(100 / (max - min) * (value - min), [0, 100]);
}
function getLabel(index, totalValues) {
	if (totalValues > 2) return `Value ${index + 1} of ${totalValues}`;
	else if (totalValues === 2) return ["Minimum", "Maximum"][index];
	else return;
}
function getClosestValueIndex(values, nextValue) {
	if (values.length === 1) return 0;
	const distances = values.map((value) => Math.abs(value - nextValue));
	const closestDistance = Math.min(...distances);
	return distances.indexOf(closestDistance);
}
function getThumbInBoundsOffset(width, left, direction) {
	const halfWidth = width / 2;
	return (halfWidth - linearScale([0, 50], [0, halfWidth])(left) * direction) * direction;
}
function getStepsBetweenValues(values) {
	return values.slice(0, -1).map((value, index) => values[index + 1] - value);
}
function hasMinStepsBetweenValues(values, minStepsBetweenValues) {
	if (minStepsBetweenValues > 0) {
		const stepsBetweenValues = getStepsBetweenValues(values);
		return Math.min(...stepsBetweenValues) >= minStepsBetweenValues;
	}
	return true;
}
function linearScale(input, output) {
	return (value) => {
		if (input[0] === input[1] || output[0] === output[1]) return output[0];
		const ratio = (output[1] - output[0]) / (input[1] - input[0]);
		return output[0] + ratio * (value - input[0]);
	};
}
function getDecimalCount(value) {
	return (String(value).split(".")[1] || "").length;
}
function roundValue(value, decimalCount) {
	const rounder = Math.pow(10, decimalCount);
	return Math.round(value * rounder) / rounder;
}
var Root = Slider$1;
var Track = SliderTrack;
var Range = SliderRange;
var Thumb = SliderThumb;
//#endregion
//#region src/components/ui/slider.tsx
var Slider = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Root, {
	"data-uid": "src/components/ui/slider.tsx:11:3",
	"data-prohibitions": "[editContent]",
	ref,
	className: cn("relative flex w-full touch-none select-none items-center", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Track, {
		"data-uid": "src/components/ui/slider.tsx:16:5",
		"data-prohibitions": "[]",
		className: "relative h-2 w-full grow overflow-hidden rounded-full bg-secondary",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Range, {
			"data-uid": "src/components/ui/slider.tsx:17:7",
			"data-prohibitions": "[editContent]",
			className: "absolute h-full bg-primary"
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thumb, {
		"data-uid": "src/components/ui/slider.tsx:19:5",
		"data-prohibitions": "[editContent]",
		className: "block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
	})]
}));
Slider.displayName = Root.displayName;
//#endregion
//#region src/pages/exams/Avaliacao.tsx
function Avaliacao() {
	const { id } = useParams();
	const navigate = useNavigate();
	const { exams, user, evaluateExam } = useAppStore();
	const exam = exams.find((e) => e.id === id);
	const [scores, setScores] = (0, import_react.useState)({
		Poomsae: 8,
		Chute: 8,
		Defesa: 8,
		Sambô: 8,
		Geral: 8
	});
	const [obs, setObs] = (0, import_react.useState)("");
	if (!exam || !user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-uid": "src/pages/exams/Avaliacao.tsx:27:30",
		"data-prohibitions": "[]",
		children: "Exame não encontrado"
	});
	if (user.role === "student") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, {
		"data-uid": "src/pages/exams/Avaliacao.tsx:30:12",
		"data-prohibitions": "[editContent]",
		to: "/exames",
		replace: true
	});
	if (exam.status === "approved" || exam.status === "rejected") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/exams/Avaliacao.tsx:35:7",
		"data-prohibitions": "[]",
		className: "max-w-3xl mx-auto space-y-6 pt-10 text-center animate-in fade-in",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/pages/exams/Avaliacao.tsx:36:9",
				"data-prohibitions": "[]",
				className: "bg-slate-100 p-6 rounded-full inline-block mb-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
					"data-uid": "src/pages/exams/Avaliacao.tsx:37:11",
					"data-prohibitions": "[editContent]",
					className: "w-12 h-12 text-slate-500"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				"data-uid": "src/pages/exams/Avaliacao.tsx:39:9",
				"data-prohibitions": "[]",
				className: "text-2xl font-bold text-slate-800",
				children: "Avaliação Bloqueada"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				"data-uid": "src/pages/exams/Avaliacao.tsx:40:9",
				"data-prohibitions": "[]",
				className: "text-muted-foreground max-w-md mx-auto",
				children: "Esta avaliação já foi concluída e a nota gerada é imutável (Somente Leitura) por questões de integridade do sistema."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/pages/exams/Avaliacao.tsx:44:9",
				"data-prohibitions": "[]",
				className: "pt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					"data-uid": "src/pages/exams/Avaliacao.tsx:45:11",
					"data-prohibitions": "[]",
					onClick: () => navigate("/exames"),
					size: "lg",
					children: "Voltar aos Exames"
				})
			})
		]
	});
	const handleScoreChange = (key, val) => {
		setScores((prev) => ({
			...prev,
			[key]: val
		}));
	};
	const handleSave = (approved) => {
		const vals = Object.values(scores);
		const avg = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
		const criteriaDetails = {
			Poomsae: {
				score: scores.Poomsae,
				comment: ""
			},
			Chute: {
				score: scores.Chute,
				comment: ""
			},
			Defesa: {
				score: scores.Defesa,
				comment: ""
			},
			Sambô: {
				score: scores.Sambô,
				comment: ""
			},
			Geral: {
				score: scores.Geral,
				comment: ""
			}
		};
		evaluateExam(exam.id, avg, obs, approved, criteriaDetails);
		toast({
			title: approved ? "Avaliação Concluída" : "Aluno Reprovado",
			description: approved ? "O aluno foi avaliado com sucesso." : "Resultado salvo com sucesso no sistema."
		});
		if (approved) setTimeout(() => {
			toast({
				title: "Notificação Enviada (WhatsApp)",
				description: `Mensagem enviada para ${exam.studentName} informando aprovação técnica.`,
				className: "bg-green-50 border-green-200 text-green-800"
			});
		}, 500);
		if (obs.trim().length > 0) setTimeout(() => {
			toast({
				title: "Notificação Enviada (WhatsApp)",
				description: `Aviso de feedback técnico enviado para ${exam.studentName}.`,
				className: "bg-blue-50 border-blue-200 text-blue-800"
			});
		}, 1e3);
		navigate("/exames");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/exams/Avaliacao.tsx:101:5",
		"data-prohibitions": "[editContent]",
		className: "max-w-3xl mx-auto space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/pages/exams/Avaliacao.tsx:102:7",
			"data-prohibitions": "[]",
			className: "flex items-center gap-4 mb-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				"data-uid": "src/pages/exams/Avaliacao.tsx:103:9",
				"data-prohibitions": "[]",
				variant: "ghost",
				onClick: () => navigate("/exames"),
				children: "Voltar"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				"data-uid": "src/pages/exams/Avaliacao.tsx:106:9",
				"data-prohibitions": "[]",
				className: "text-2xl font-bold",
				children: "Avaliação Prática - Mestra"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			"data-uid": "src/pages/exams/Avaliacao.tsx:109:7",
			"data-prohibitions": "[editContent]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					"data-uid": "src/pages/exams/Avaliacao.tsx:110:9",
					"data-prohibitions": "[editContent]",
					className: "border-b bg-slate-50 pb-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/pages/exams/Avaliacao.tsx:111:11",
						"data-prohibitions": "[editContent]",
						className: "flex justify-between items-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/pages/exams/Avaliacao.tsx:112:13",
							"data-prohibitions": "[editContent]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								"data-uid": "src/pages/exams/Avaliacao.tsx:113:15",
								"data-prohibitions": "[editContent]",
								className: "text-2xl",
								children: exam.studentName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								"data-uid": "src/pages/exams/Avaliacao.tsx:114:15",
								"data-prohibitions": "[editContent]",
								className: "text-muted-foreground mt-1",
								children: ["Exame para faixa ", exam.targetBelt]
							})]
						}), exam.status === "pending_technical_approval" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/pages/exams/Avaliacao.tsx:117:15",
							"data-prohibitions": "[]",
							className: "text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-uid": "src/pages/exams/Avaliacao.tsx:118:17",
								"data-prohibitions": "[]",
								className: "text-sm text-slate-500 block",
								children: "Fase de Avaliação"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-uid": "src/pages/exams/Avaliacao.tsx:119:17",
								"data-prohibitions": "[]",
								className: "text-xl font-bold text-primary",
								children: "Técnica Inicial"
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/pages/exams/Avaliacao.tsx:122:15",
							"data-prohibitions": "[editContent]",
							className: "text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-uid": "src/pages/exams/Avaliacao.tsx:123:17",
								"data-prohibitions": "[]",
								className: "text-sm text-slate-500 block",
								children: "Nota Teórica"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								"data-uid": "src/pages/exams/Avaliacao.tsx:124:17",
								"data-prohibitions": "[editContent]",
								className: "text-2xl font-bold text-primary",
								children: [exam.theoreticalScore || 0, " / 100"]
							})]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					"data-uid": "src/pages/exams/Avaliacao.tsx:131:9",
					"data-prohibitions": "[editContent]",
					className: "space-y-8 pt-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"data-uid": "src/pages/exams/Avaliacao.tsx:132:11",
							"data-prohibitions": "[editContent]",
							className: "grid gap-6 sm:grid-cols-2",
							children: Object.keys(scores).map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/exams/Avaliacao.tsx:134:15",
								"data-prohibitions": "[editContent]",
								className: "space-y-4 bg-slate-50 p-4 rounded-lg border border-slate-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/exams/Avaliacao.tsx:138:17",
									"data-prohibitions": "[editContent]",
									className: "flex justify-between items-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										"data-uid": "src/pages/exams/Avaliacao.tsx:139:19",
										"data-prohibitions": "[editContent]",
										className: "text-base font-semibold",
										children: key
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"data-uid": "src/pages/exams/Avaliacao.tsx:140:19",
										"data-prohibitions": "[editContent]",
										className: "text-lg font-bold w-12 text-center bg-white border border-slate-200 p-1 rounded text-primary",
										children: scores[key]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
									"data-uid": "src/pages/exams/Avaliacao.tsx:144:17",
									"data-prohibitions": "[editContent]",
									value: [scores[key]],
									onValueChange: (v) => handleScoreChange(key, v[0]),
									max: 10,
									min: 0,
									step: 1,
									className: "py-2"
								})]
							}, key))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/pages/exams/Avaliacao.tsx:156:11",
							"data-prohibitions": "[]",
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								"data-uid": "src/pages/exams/Avaliacao.tsx:157:13",
								"data-prohibitions": "[]",
								className: "text-base font-semibold",
								children: "Observações Gerais"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								"data-uid": "src/pages/exams/Avaliacao.tsx:158:13",
								"data-prohibitions": "[editContent]",
								placeholder: "Descreva pontos de melhoria, postura, deficiências técnicas...",
								className: "min-h-[120px] resize-none",
								value: obs,
								onChange: (e) => setObs(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/pages/exams/Avaliacao.tsx:166:11",
							"data-prohibitions": "[editContent]",
							className: "bg-slate-50 p-5 rounded-lg border border-slate-200 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								"data-uid": "src/pages/exams/Avaliacao.tsx:167:13",
								"data-prohibitions": "[]",
								className: "text-sm text-slate-600 font-semibold block",
								children: "Média Calculada (Automática):"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-uid": "src/pages/exams/Avaliacao.tsx:170:13",
								"data-prohibitions": "[editContent]",
								className: "text-2xl font-black text-indigo-700",
								children: Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / 5)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/pages/exams/Avaliacao.tsx:175:11",
							"data-prohibitions": "[editContent]",
							className: "bg-slate-50 p-5 rounded-lg border border-slate-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								"data-uid": "src/pages/exams/Avaliacao.tsx:176:13",
								"data-prohibitions": "[]",
								className: "text-sm text-slate-600 font-semibold block mb-3",
								children: "Assinatura Digital - Avaliadora"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"data-uid": "src/pages/exams/Avaliacao.tsx:179:13",
								"data-prohibitions": "[editContent]",
								className: "h-24 bg-white border-2 rounded-md border-dashed border-slate-300 flex items-center justify-center text-slate-400",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									"data-uid": "src/pages/exams/Avaliacao.tsx:180:15",
									"data-prohibitions": "[editContent]",
									className: "italic",
									children: [
										"Assinatura validada por login (",
										user.name,
										")"
									]
								})
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardFooter, {
					"data-uid": "src/pages/exams/Avaliacao.tsx:184:9",
					"data-prohibitions": "[editContent]",
					className: "flex justify-between border-t pt-6 bg-slate-50 gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						"data-uid": "src/pages/exams/Avaliacao.tsx:185:11",
						"data-prohibitions": "[]",
						variant: "outline",
						className: "border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 w-full",
						onClick: () => handleSave(false),
						children: "Reprovar Aluno"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						"data-uid": "src/pages/exams/Avaliacao.tsx:192:11",
						"data-prohibitions": "[editContent]",
						className: "bg-green-600 hover:bg-green-700 text-white w-full shadow-sm",
						onClick: () => handleSave(true),
						children: exam.status === "pending_technical_approval" ? "Aprovar para Pagamento" : "Aprovar Aluno"
					})]
				})
			]
		})]
	});
}
//#endregion
export { Avaliacao as default };

//# sourceMappingURL=Avaliacao-CZK1AiaJ.js.map