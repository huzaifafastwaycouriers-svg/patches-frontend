import React from "react";

export default function TagHeadPara({
  tag,
  title,
  para,
  isDark = false,
  onLeft = false,
}) {
  return (
    <div
      className={`flex flex-col gap-3 ${onLeft ? "items-start" : "items-center"} mb-10`}
    >
      <span className="text-[#DC2626] text-[12px] font-bold">{tag || ""}</span>
      <h3
        className={`${onLeft ? "text-left" : "text-center"}  text-lg md:text-2xl lg:text-4xl font-bold ${isDark ? "text-white" : "text-[#020617]"}`}
      >
        {title || ""}
      </h3>
      <p
        className={`text-[12px] md:text-[14px] lg:text-base ${onLeft ? "text-left" : "text-center"} ${isDark ? "text-[#94a3b8]" : "text-[#475569]"}`}
      >
        {para || ""}
      </p>
    </div>
  );
}
