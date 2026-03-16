import { p as __toESM, u as require_react } from "./button-CtkNwNeZ.js";
import { t as useLayoutEffect2 } from "./dist-B2EsvmWJ.js";
//#region ../../cache/modules/sistema-de-gestao-atkdgv-9986a/node_modules/.pnpm/@radix-ui+react-id@1.1.1_@types+react@19.2.14_react@19.2.4/node_modules/@radix-ui/react-id/dist/index.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var useReactId = import_react[" useId ".trim().toString()] || (() => void 0);
var count = 0;
function useId(deterministicId) {
	const [id, setId] = import_react.useState(useReactId());
	useLayoutEffect2(() => {
		if (!deterministicId) setId((reactId) => reactId ?? String(count++));
	}, [deterministicId]);
	return deterministicId || (id ? `radix-${id}` : "");
}
//#endregion
export { useId as t };

//# sourceMappingURL=dist-BulOBK8Q.js.map