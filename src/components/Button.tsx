import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
  size: "small" | "large";
  type?: "button" | "submit";
  variant: "primary" | "secondary" | "danger";
};

const Button = ({
  children,
  onClick,
  disabled = false,
  className = "",
  size = "small",
  type = "submit",
  variant = "primary",
  ...props
}: Props) => {
  // * Base classes that all buttons will have
  const baseClasses =
    "block font-bold rounded-3xl transition-colors focus:outline-none active:scale-105";

  // * Variant classes
  const variantClasses = {
    primary:
      "bg-MAIN_PURPLE text-WHITE hover:bg-MAIN_PURPLE_HOVER focus:ring-MAIN_PURPLE_HOVER",
    secondary:
      "bg-MAIN_PURPLE dark:bg-WHITE bg-opacity-10  text-MAIN_PURPLE hover:bg-opacity-45 dark:hover:bg-WHITE focus:ring-gray-500",
    danger: "bg-RED text-WHITE hover:bg-RED_HOVER focus:ring-RED_HOVER",
  };

  // * Size classes
  const sizeClasses = {
    small: "px-[70px] pt-[8px] pb-[9px] text-sm",
    large: "w-full pt-[9px] pb-[10px] text-base",
  };

  // * Disabled state
  const disabledClasses = "opacity-60 cursor-not-allowed";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${disabled ? disabledClasses : ""}
        ${className} 
      `}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
