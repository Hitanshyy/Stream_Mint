import React from "react";
import { Slot } from "@radix-ui/react-slot";
import clsx from "clsx";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "primary" | "hero" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
  className?: string;
}

const variantStyles = {
  default: "bg-gray-800 text-white hover:bg-gray-700",
  primary: "bg-blue-600 text-white hover:bg-blue-700",
  hero: "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:brightness-110",
  secondary: "bg-gray-600 text-white hover:bg-gray-500",
  outline: "border border-gray-500 text-gray-500 hover:bg-gray-100",
};

const sizeStyles = {
  sm: "px-3 py-1 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
  const {
    variant = "default",
    size = "md",
    asChild = false,
    className,
    children,
    ...rest
  } = props;

  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={clsx(
        "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      ref={ref}
      {...rest}
    >
      {children}
    </Comp>
  );
});

Button.displayName = "Button";

export { Button };
