import React from "react";

export default function RequirementBox({ data, step }) {
  return (
    <div className="border border-[#E2E8F0] px-4 pt-4 pb-8 rounded-2xl flex flex-col gap-1 items-center">
      <div className="text-[#94A3B8] text-[12px] font-bold">{step}</div>
      <h3 className="text-[#0F172A] text-[14px] font-bold">{data.title}</h3>
      <p className="text-[11px] text-[#64748B]">{data.shortDescription}</p>
    </div>
  );
}
