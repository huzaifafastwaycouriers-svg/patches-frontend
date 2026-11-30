"use client";

import { useId } from "react";

export function CustomInput({
  label,
  hint,
  error,
  success,
  leftIcon,
  rightIcon,
  onRightIconClick,
  size = "md",
  variant = "default",
  className = "",
  id,
  disabled,
  required,
  ...props
}) {
  const generatedId = useId();
  const variantMap = {
    default:
      "bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-50 hover:border-gray-400",
    ghost:
      "bg-transparent border-b-2 border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-0 hover:border-gray-400",
    filled:
      "bg-gray-100 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-50 hover:bg-gray-50",
  };

  const sizeMap = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-5 py-3 text-lg",
  };

  const inputId = id ?? generatedId;
  const hasError = Boolean(error);
  const hasSuccess = Boolean(success) && !hasError;

  const stateRing = hasError
    ? "border-red-400 focus:border-red-500 focus:ring-red-100 hover:border-red-400"
    : hasSuccess
      ? "border-emerald-400 focus:border-emerald-500 focus:ring-emerald-100 hover:border-emerald-400"
      : "";

  const baseInput =
    "w-full rounded-lg outline-none transition-all duration-150 font-[system-ui] " +
    (variantMap[variant] ?? variantMap.default) +
    " " +
    sizeMap[size];

  const paddingLeft = leftIcon
    ? size === "sm"
      ? "pl-8"
      : size === "lg"
        ? "pl-12"
        : "pl-10"
    : "";
  const paddingRight = rightIcon
    ? size === "sm"
      ? "pr-8"
      : size === "lg"
        ? "pr-12"
        : "pr-10"
    : "";

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-zinc-700 select-none"
        >
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        {/* Left Icon */}
        {leftIcon && (
          <span
            className={`pointer-events-none absolute left-3 text-zinc-400 ${
              size === "lg" ? "text-base" : "text-sm"
            }`}
          >
            {leftIcon}
          </span>
        )}

        <input
          id={inputId}
          disabled={disabled}
          required={required}
          className={[
            baseInput,
            stateRing,
            paddingLeft,
            paddingRight,
            disabled ? " text-zinc-500 cursor-not-allowed" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        />

        {/* Right Icon */}
        {rightIcon && (
          <span
            onClick={!disabled ? onRightIconClick : undefined}
            className={`absolute right-3 text-zinc-400 ${
              onRightIconClick && !disabled
                ? "cursor-pointer hover:text-zinc-600 transition-colors"
                : "pointer-events-none"
            } ${size === "lg" ? "text-base" : "text-sm"}`}
          >
            {rightIcon}
          </span>
        )}
      </div>

      {/* Helper / Error / Success text */}
      {(error || success || hint) && (
        <p
          className={`text-xs ${
            hasError
              ? "text-red-500"
              : hasSuccess
                ? "text-emerald-600"
                : "text-zinc-400"
          }`}
        >
          {error ?? success ?? hint}
        </p>
      )}
    </div>
  );
}
