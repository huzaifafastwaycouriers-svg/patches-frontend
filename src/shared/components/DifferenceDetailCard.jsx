import Image from "next/image";
import React from "react";

export default function DifferenceDetailCard({ data }) {
  return (
    <div className="flex h-full max-w-[385px] flex-col">
      <div className="w-full h-[224px] relative">
        <Image
          src={data.image}
          fill
          className="object-contain rounded-t-2xl"
          alt={data?.alt || "Difference"}
        />
      </div>

      <div className="flex-1 bg-black p-2 rounded-b-lg flex flex-col justify-bet">
        <h3 className="text-[#FFFFFF] text-[14px] font-bold">{data?.title}</h3>
        <p className="text-white text-xs mt-2">{data?.shortDescription}</p>
      </div>
    </div>
  );
}
