import React, { useState } from "react";

export default function SelectCard({
  data,
  selectedId,
  setSelectedId = () => {},
}) {
  const isSelected = selectedId === data.id;

  return (
    <button
      key={data.id}
      type="button"
      onClick={() => setSelectedId(data.id)}
      className={`group relative flex flex-col text-left rounded-lg p-2.5 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
        isSelected
          ? "border-2 border-red-500 shadow-sm"
          : "border border-gray-200 hover:border-gray-300"
      }`}
    >
      {/* Image Container */}
      <div className="w-full h-44 bg-neutral-100 rounded overflow-hidden flex datas-center justify-center">
        <img
          src={data.imageUrl}
          alt={data.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Card Footer / Details */}
      <div className="flex datas-center justify-between pt-3 pb-1 px-1.5 w-full">
        <div className="pr-2">
          <h3 className="text-sm font-semibold text-gray-900">{data.title}</h3>
          <p className="text-xs text-gray-500 mt-0.5">{data.subtitle}</p>
        </div>

        {/* Selection Indicator Checkmark */}
        <div
          className={`flex-shrink-0 w-5 h-5 rounded-full border flex datas-center justify-center transition-colors ${
            isSelected
              ? "bg-red-500 border-red-500 text-white"
              : "border-gray-300 bg-white"
          }`}
        >
          {isSelected && (
            <svg
              className="w-3 h-3 fill-current stroke-current stroke-1"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </div>
      </div>
    </button>
  );
}
