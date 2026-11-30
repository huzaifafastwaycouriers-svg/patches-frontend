"use client";

import React from "react";

type ButtonVariant =
  | "solid"
  | "outline"
  | "ghost"
  | "inverted"
  | "rounded"
  | "view"
  | "delete";

type ButtonSize = "sm" | "md" | "lg" | "xl";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  loading?: boolean;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  solid: "bg-[#DC2626] text-white border-2 hover:bg-white hover:text-black",
  outline:
    "bg-transparent text-black border-2 border-gray-200 hover:bg-black hover:text-white",
  ghost: "bg-transparent text-black  border-transparent hover:text-gray-600",
  inverted:
    "bg-white text-black border-2 border-white hover:bg-black hover:text-white hover:border-black",
  rounded:
    "rounded-full bg-gray-900 text-white transition-colors hover:bg-gray-800",
  view: "bg-blue-500 text-white hover:bg-white hover:text-black border-2 border-blue-500",
  delete:
    "bg-red-500 text-white hover:bg-white hover:text-black border-2 border-red-500",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-1.5 text-xs tracking-[0.15em]",
  md: "px-5 py-2.5 text-[15px] font-semibold",
  lg: "px-8 py-3.5 text-base tracking-[0.2em]",
  xl: "px-12 py-5 text-lg tracking-[0.22em]",
};

export default function CustomButton({
  variant = "solid",
  size = "md",
  icon,
  iconPosition = "left",
  loading = false,
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      aria-busy={loading}
      className={[
        "inline-flex items-center justify-center rounded-xl",
        "select-none hover:cursor-pointer",
        "transition-all duration-200 ease-in-out",
        "focus-visible:outline-2 focus-visible:outline-offset-2 ",
        "disabled:opacity-40 disabled:cursor-not-allowed",
        variantClasses[variant],
        sizeClasses[size],
        className,
      ].join(" ")}
      {...props}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}

      {icon && iconPosition === "left" && !loading && (
        <span className="shrink-0">{icon}</span>
      )}

      {children}

      {icon && iconPosition === "right" && !loading && (
        <span className="shrink-0">{icon}</span>
      )}
    </button>
  );
}
