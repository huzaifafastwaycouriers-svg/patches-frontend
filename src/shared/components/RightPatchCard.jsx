import React from "react";

export default function RightPatchCard({ data }) {
  return (
    <div className="border border-gray-300 p-4 rounded-2xl">
      {/* Header row: Prompt question + Arrow action */}
      <div className="flex items-start justify-between gap-4">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          {data.question}
        </span>

        {/* Circular arrow button */}
        <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-slate-100 text-red-600 transition-all duration-200 group-hover:translate-x-0.5 group-hover:bg-red-50">
          <svg
            className="h-3.5 w-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2.5"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
            />
          </svg>
        </span>
      </div>

      {/* Title */}
      <h3 className="mt-2 text-lg md:text-xl font-bold tracking-tight text-slate-900 transition-colors duration-150 group-hover:text-red-600">
        {data.title}
      </h3>

      {/* Description */}
      <p className="mt-2 md:mt-3 text-xs leading-relaxed text-slate-600">
        {data.description}
      </p>
    </div>
  );
}
