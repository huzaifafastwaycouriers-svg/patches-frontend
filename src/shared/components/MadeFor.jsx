import React from "react";

export default function MadeFor({ data }) {
  const getInitials = (title) => {
    const ignoredWords = ["and", "&", "or"];

    return title
      .split(/\s+/)
      .filter((word) => !ignoredWords.includes(word.toLowerCase()))
      .map((word) => word[0].toUpperCase())
      .join("");
  };
  return (
    <div className="max-w-[390px] p-5 flex flex-col gap-2 border rounded-xl border-[#E2E8F0] bg-[#F8FAFC]">
      <div className="w-10 h-10 flex justify-center items-center text-[14px] text-[#DC2626] rounded-full bg-[#FEF2F2]">
        {getInitials(data.title)}
      </div>
      <h3 className="text-base font-bold text-[#0F172A]">
        {data.title || "title"}
      </h3>
      <p className="text-[#475569] text-[12px]">
        {data.shortDescription || "short description"}
      </p>
    </div>
  );
}
