import React from "react";
import CustomButton from "./CustomButton";

export default function IconTitleDesc({
  data,
  isCol = false,
  isBtn = false,
  isPlain = false,
  isBorder = true,
}) {
  const Icon = data?.iconComponent;

  return (
    <div
      className={`flex ${isCol ? "flex-col bg-white gap-5" : "bg-[#F9FAFB]"} gap-2 ${isBorder ? "border border-[#E5E7EB]" : ""} p-5 rounded-md`}
    >
      {!isPlain && (
        <span className="w-6 h-5 rounded-md bg-[#FEE2E2] border border-[#FEE2E2] text-[9px] text-[#DC2626] flex justify-center items-center">
          {Icon ? <Icon className="text-[14px]" /> : "✓"}
        </span>
      )}
      <div>
        <h3 className="text-[#111827] text-[14px] font-semibold">
          {data.title}
        </h3>
        <p className="text-[#4B5563] text-[12px]">
          {data.shortDescription || data.description}
          {/* //shortDescription is correct */}
        </p>
      </div>
      {isBtn && (
        <div>
          <CustomButton>{data.btnText}</CustomButton>
        </div>
      )}
    </div>
  );
}
