import { importShared } from './__federation_fn_import-CCHMU_16.js';
import { j as jsxRuntimeExports } from './jsx-runtime-XI9uIe3W.js';

await importShared('react');

const TextArea = ({
  label,
  name,
  value,
  onChange,
  error,
  maxLength,
  placeholder,
  rows = 4,
  required = false,
  ...props
}) => {
  const getCharCount = (text, max) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: {
    fontSize: "12px",
    color: "#999",
    float: "right",
    marginTop: "4px"
  }, children: [
    text.length,
    "/",
    max
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: "32px" }, children: [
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
        "textarea",
        {
          name,
          value,
          onChange,
          maxLength,
          rows,
          style: {
            width: "100%",
            padding: "12px 16px",
            fontSize: "14px",
            border: error ? "2px solid #007bff" : "1px solid #ddd",
            borderRadius: "8px",
            backgroundColor: "white",
            outline: "none",
            resize: "vertical",
            fontFamily: "inherit",
            boxSizing: "border-box"
          },
          placeholder,
          ...props
        }
      ),
      maxLength && getCharCount(value, maxLength)
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: {
      color: "#dc3545",
      fontSize: "12px",
      marginTop: "4px",
      clear: "both"
    }, children: error })
  ] });
};

export { TextArea as default };
