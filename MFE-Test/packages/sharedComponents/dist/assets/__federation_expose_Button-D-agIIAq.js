import { importShared } from './__federation_fn_import-CCHMU_16.js';
import { j as jsxRuntimeExports } from './jsx-runtime-XI9uIe3W.js';

await importShared('react');

const Button = ({
  children,
  onClick,
  variant = "primary",
  size = "medium",
  disabled = false,
  style = {},
  ...props
}) => {
  const baseStyle = {
    padding: size === "small" ? "8px 16px" : "12px 24px",
    fontSize: size === "small" ? "12px" : "14px",
    fontWeight: "500",
    border: "none",
    borderRadius: "6px",
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "background-color 0.2s",
    opacity: disabled ? 0.6 : 1,
    ...style
  };
  const variantStyles = {
    primary: {
      backgroundColor: "#007bff",
      color: "white"
    },
    secondary: {
      backgroundColor: "#6c757d",
      color: "white"
    },
    outline: {
      backgroundColor: "transparent",
      color: "#007bff",
      border: "1px solid #007bff"
    }
  };
  const hoverStyles = {
    primary: "#0056b3",
    secondary: "#545b62",
    outline: "#007bff"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      onClick,
      disabled,
      style: {
        ...baseStyle,
        ...variantStyles[variant]
      },
      onMouseOver: (e) => {
        if (!disabled) {
          e.target.style.backgroundColor = variant === "outline" ? "#007bff" : hoverStyles[variant];
          if (variant === "outline") e.target.style.color = "white";
        }
      },
      onMouseOut: (e) => {
        if (!disabled) {
          e.target.style.backgroundColor = variantStyles[variant].backgroundColor;
          e.target.style.color = variantStyles[variant].color;
        }
      },
      ...props,
      children
    }
  );
};

export { Button as default };
