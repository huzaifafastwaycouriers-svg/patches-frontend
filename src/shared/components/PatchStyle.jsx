import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";
import { FaLongArrowAltRight } from "react-icons/fa";

export default function PatchStyle({ data }) {
  const router = useRouter();
  return (
    <div className="max-w-[385px] p-5 border-[#E2E8F0] bg-[#F8FAFC] border flex flex-col justify-between">
      <div className="w-full h-[340px] relative">
        <Image
          src={data?.image}
          fill
          className="w-[345px] h-[240px] object-cover"
          alt={data?.alt}
        />
      </div>
      <div className="mt-3">
        <h3 className="text-[#0F172A] text-lg font-bold">{data.title}</h3>
        <p className="text-[#64748B] text-xs mt-4">{data.description}</p>
      </div>
      <div
        onClick={() => router.push(`/patch-type/${data.url}`)}
        className="mt-6 flex items-center text-lg text-[#DC2626] font-bold cursor-pointer"
      >
        Learn More <FaLongArrowAltRight className="ml-1 mt-0.5" />
      </div>
    </div>
  );
}
