import React from "react";

export default function BackingOptionCard({ data, isWhyChooseUs = false }) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-gray-200/90 bg-white p-6 shadow-sm transition hover:shadow-md">
      {/* Top Content */}
      <div>
        {/* Tag / Number */}
        {isWhyChooseUs ? (
          <span className="font-mono text-xs font-semibold tracking-wider text-gray-400 uppercase bg-[#FEF2F2] p-3 rounded-lg">
            {"01"}
          </span>
        ) : (
          <span className="font-mono text-xs font-semibold tracking-wider text-gray-400 uppercase">
            {data.optionNumber}
          </span>
        )}

        {/* Title */}
        <h3 className="mt-4 text-lg md:text-xl font-bold tracking-tight text-gray-900">
          {data.title}
        </h3>

        {/* Description */}
        <p className="mt-1 md:mt-2 text-[12px] md:text-sm leading-relaxed text-gray-500">
          {data?.shortDescription || data.description}
        </p>
      </div>

      {/* Divider & Footer */}
      {/* <div className="mt-8 border-t border-gray-100 pt-4">
        <p className="text-xs text-gray-400 leading-normal">
          {isWhyChooseUs ? (
            <span className="text-gray-500 font-medium">{data.footer} </span>
          ) : (
            <span className="text-gray-500 font-medium">Best for: </span>
          )}
          {data.bestFor}
        </p>
      </div> */}
    </div>
  );
}
