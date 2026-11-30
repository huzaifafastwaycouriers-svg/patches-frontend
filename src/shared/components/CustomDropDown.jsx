"use client";

import { useId, useState, useRef, useEffect } from "react";

export function CustomDropDown({
  label,
  hint,
  error,
  success,
  options = [],
  size = "md",
  variant = "default",
  className = "",
  id,
  disabled,
  required,
  searchable = false,
  multiple = false,
  value,
  onChange,
  ...props
}) {
  const generatedId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedValues, setSelectedValues] = useState(multiple ? [] : "");
  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  // Sync external value prop with internal state
  useEffect(() => {
    if (value !== undefined) {
      setSelectedValues(value);
    }
  }, [value, multiple]);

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

  const selectId = id ?? generatedId;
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
    (sizeMap[size] ?? sizeMap.md) +
    " " +
    stateRing +
    " " +
    (disabled ? "opacity-50 cursor-not-allowed" : "");

  // Filter options based on search term
  const filteredOptions = searchTerm
    ? options.filter((option) => {
        const label = option.label || option;
        return label.toLowerCase().includes(searchTerm.toLowerCase());
      })
    : options;

  const handleOptionClick = (optionValue) => {
    let newValue;

    if (multiple) {
      newValue = Array.isArray(selectedValues) ? [...selectedValues] : [];
      const index = newValue.indexOf(optionValue);
      if (index > -1) {
        newValue.splice(index, 1);
      } else {
        newValue.push(optionValue);
      }
    } else {
      newValue = optionValue;
      setIsOpen(false);
    }

    setSelectedValues(newValue);
    if (onChange) {
      onChange({
        target: { name: props.name, value: newValue },
      });
    }
  };

  const handleRemoveTag = (optionValue, e) => {
    e.stopPropagation();
    const newValue = selectedValues.filter((val) => val !== optionValue);
    setSelectedValues(newValue);
    if (onChange) {
      onChange({
        target: { name: props.name, value: newValue },
      });
    }
  };

  const getSelectedLabel = () => {
    if (multiple) {
      if (!Array.isArray(selectedValues) || selectedValues.length === 0) {
        return "Select options";
      }
      return `${selectedValues.length} selected`;
    } else {
      const selected = options.find(
        (opt) => (opt.value || opt) === selectedValues,
      );
      return selected ? selected.label || selected : "Select an option";
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && searchable && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen, searchable]);

  const isSelected = (optionValue) => {
    if (multiple) {
      return (
        Array.isArray(selectedValues) && selectedValues.includes(optionValue)
      );
    }
    return selectedValues === optionValue;
  };

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <label
          htmlFor={selectId}
          className="text-sm font-medium text-gray-700"
        >
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <div
        className="relative"
        ref={dropdownRef}
      >
        {/* Dropdown Button / Input Display */}
        <button
          type="button"
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          className={`${baseInput} flex items-center justify-between text-left ${
            disabled ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          <div className="flex flex-wrap gap-2 flex-1">
            {multiple &&
            Array.isArray(selectedValues) &&
            selectedValues.length > 0 ? (
              selectedValues.map((val) => (
                <span
                  key={val}
                  className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded flex items-center gap-1"
                >
                  {options.find((opt) => (opt.value || opt) === val)?.label ||
                    val}
                  <span
                    role="button"
                    tabIndex={0}
                    onClick={(e) => handleRemoveTag(val, e)}
                    onKeyDown={(e) =>
                      e.key === "Enter" && handleRemoveTag(val, e)
                    }
                    className="hover:text-blue-900 cursor-pointer"
                  >
                    ✕
                  </span>
                </span>
              ))
            ) : (
              <span className="text-gray-700">{getSelectedLabel()}</span>
            )}
          </div>
          <svg
            className={`w-5 h-5 text-gray-500 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute z-50 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg">
            {/* Search Input */}
            {searchable && (
              <div className="p-2 border-b border-gray-200">
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search options..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
            )}

            {/* Options List */}
            <div className="max-h-64 overflow-y-auto">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((option, index) => {
                  const optionValue = option.value || option;
                  const optionLabel = option.label || option;
                  const selected = isSelected(optionValue);

                  return (
                    <div
                      key={index}
                      onClick={() => handleOptionClick(optionValue)}
                      className={`px-4 py-2 cursor-pointer transition-colors ${
                        selected
                          ? "bg-blue-100 text-blue-900 font-medium"
                          : "hover:bg-gray-100 text-gray-900"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {multiple && (
                          <input
                            type="checkbox"
                            checked={selected}
                            readOnly
                            className="w-4 h-4 cursor-pointer"
                          />
                        )}
                        <span>{optionLabel}</span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="px-4 py-2 text-gray-500 text-center">
                  No options found
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {hint && <p className="text-xs text-gray-500">{hint}</p>}
      {error && <p className="text-xs text-red-500">{error}</p>}
      {success && <p className="text-xs text-emerald-500">{success}</p>}
    </div>
  );
}
