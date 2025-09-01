import { importShared } from './__federation_fn_import-CCHMU_16.js';
import { j as jsxRuntimeExports } from './jsx-runtime-XI9uIe3W.js';

await importShared('react');

const Select = ({
  label,
  name,
  value,
  onChange,
  options,
  error,
  required = false,
  ...props
}) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: "24px" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: {
      display: "block",
      fontSize: "14px",
      fontWeight: "500",
      color: "#333",
      marginBottom: "8px"
    }, children: [
      label,
      " ",
      !required && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#999", fontWeight: "400" }, children: "(Optional)" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { position: "relative" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          name,
          value,
          onChange,
          style: {
            width: "100%",
            padding: "12px 40px 12px 16px",
            fontSize: "14px",
            border: error ? "1px solid #dc3545" : "1px solid #ddd",
            borderRadius: "8px",
            backgroundColor: "white",
            outline: "none",
            appearance: "none",
            boxSizing: "border-box",
            color: value ? "#333" : "#999"
          },
          ...props,
          children: options.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: option.value, children: option.label }, option.value))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
        position: "absolute",
        right: "16px",
        top: "50%",
        transform: "translateY(-50%)",
        width: "12px",
        height: "12px",
        backgroundColor: "#ff7979",
        clipPath: "polygon(0 0, 100% 0, 50% 100%)",
        pointerEvents: "none"
      } })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: {
      color: "#dc3545",
      fontSize: "12px",
      marginTop: "4px"
    }, children: error })
  ] });
};

export { Select as default };
