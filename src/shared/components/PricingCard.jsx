import React from "react";
import { CgArrowTopRight } from "react-icons/cg";

export default function PricingCard({ data }) {
  return (
    <div
      key={data.id}
      className={`relative flex flex-col justify-between rounded-2xl p-8 transition-all duration-200 ${
        data.isPopular
          ? "border-2 border-red-500 bg-white shadow-xl shadow-red-500/10"
          : "border border-slate-200 bg-white shadow-sm hover:border-slate-300 hover:shadow-md"
      }`}
    >
      {/* Most Popular Floating Pill */}
      {data.popularBadge && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span className="rounded-full bg-red-600 px-3.5 py-1 text-[11px] font-bold tracking-wider text-white shadow-sm">
            {data.popularBadge}
          </span>
        </div>
      )}

      <div>
        {/* data Number Badge */}
        <p className="font-mono text-xs font-semibold tracking-widest uppercase text-red-600">
          {data.badge}
        </p>

        {/* Title */}
        <h3 className="mt-2 text-xl md:mt-4 md:text-2xl font-bold tracking-tight text-slate-900">
          {data.title}
        </h3>

        {/* Subtitle */}
        <p className="mt-1 md:mt-2 text-[12px] md:text-sm font-medium text-red-600">
          {data.subtitle}
        </p>

        {/* Long description */}
        <p className="mt-2 md:mt-4 text-[12px] md:text-sm leading-relaxed text-slate-600">
          {data.description}
        </p>

        {/* Divider */}
        <div className="my-2 md:my-6 border-t border-slate-100" />

        {/* Features List */}
        <ul className="space-y-4">
          {data.features.map((feature, idx) => (
            <li
              key={idx}
              className="text-[12px] md:text-[16px] flex items-center gap-2.5 text-sm leading-snug text-slate-700"
            >
              <CgArrowTopRight color="red" />

              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom CTA Button */}
      <div className="mt-8 pt-2">
        <button
          type="button"
          className={`w-full rounded-xl py-3.5 px-4 text-xs font-bold tracking-wider uppercase transition-all duration-150 ${
            data.isPopular
              ? "bg-red-600 text-white shadow-md shadow-red-500/30 hover:bg-red-700 active:scale-[0.99]"
              : "bg-slate-100 text-slate-800 hover:bg-slate-200 active:scale-[0.99]"
          }`}
        >
          {data.ctaText}
        </button>
      </div>
    </div>
  );
}
