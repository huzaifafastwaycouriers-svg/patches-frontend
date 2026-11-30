"use client";

import { useState } from "react";

export default function DimensionSlider({
  label = "Width (Inches)",
  min = 1.0,
  max = 10.0,
  step = 0.25,
  initialValue = 3.0,
  onChange,
}) {
  const [value, setValue] = useState(initialValue);

  const handleDecrease = () => {
    setValue((prev) => {
      const next = Math.max(min, Number((prev - step).toFixed(2)));
      onChange?.(next);
      return next;
    });
  };

  const handleIncrease = () => {
    setValue((prev) => {
      const next = Math.min(max, Number((prev + step).toFixed(2)));
      onChange?.(next);
      return next;
    });
  };

  const handleSliderChange = (e) => {
    const next = parseFloat(e.target.value);
    setValue(next);
    onChange?.(next);
  };

  return (
    <div className="w-full max-w-sm rounded-lg border border-gray-200 bg-[#f4f4f4] p-4 font-sans shadow-sm">
      {/* Header: Label & Value */}
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-semibold text-gray-800">{label}</span>
        <span className="text-sm font-bold text-red-600">
          {value.toFixed(2)}&quot;
        </span>
      </div>

      {/* Control row: [-] [=== Slider track ===] [+] */}
      <div className="flex items-center gap-3">
        {/* Decrement Button */}
        <button
          type="button"
          onClick={handleDecrease}
          disabled={value <= min}
          aria-label="Decrease width"
          className="flex h-7 w-7 items-center justify-center rounded border border-gray-300 bg-white text-gray-600 shadow-xs transition hover:bg-gray-50 active:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <span className="text-base font-medium leading-none select-none">
            −
          </span>
        </button>

        {/* Range Slider Track */}
        <div className="relative flex-1 flex items-center">
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={handleSliderChange}
            className="w-full h-4 appearance-none rounded-sm bg-white border border-gray-200 cursor-pointer 
              focus:outline-none
              [&::-webkit-slider-thumb]:appearance-none 
              [&::-webkit-slider-thumb]:h-4 
              [&::-webkit-slider-thumb]:w-4 
              [&::-webkit-slider-thumb]:rounded-sm 
              [&::-webkit-slider-thumb]:bg-gray-400 
              [&::-webkit-slider-thumb]:hover:bg-gray-500
              [&::-webkit-slider-thumb]:transition-colors
              [&::-moz-range-thumb]:h-4 
              [&::-moz-range-thumb]:w-4 
              [&::-moz-range-thumb]:border-0 
              [&::-moz-range-thumb]:rounded-sm 
              [&::-moz-range-thumb]:bg-gray-400"
          />
        </div>

        {/* Increment Button */}
        <button
          type="button"
          onClick={handleIncrease}
          disabled={value >= max}
          aria-label="Increase width"
          className="flex h-7 w-7 items-center justify-center rounded border border-gray-300 bg-white text-gray-600 shadow-xs transition hover:bg-gray-50 active:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <span className="text-base font-medium leading-none select-none">
            +
          </span>
        </button>
      </div>
    </div>
  );
}
