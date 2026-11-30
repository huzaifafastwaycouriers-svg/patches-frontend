"use client";
import React from "react";
import CustomButton from "../components/CustomButton";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function TextImageBtn({ data, col = false }) {
  const router = useRouter();
  return (
    <div className={`flex  ${col ? "flex-col" : "justify-between flex-wrap"}`}>
      <div
        className={`flex flex-col ${col ? "gap-5" : "gap-3"} ${col ? "max-w-[800px]" : "w-full md:max-w-[550px]"}`}
      >
        <h3
          className={`text-xl md:text-3xl lg:text-5xl ${col ? "" : "text-left"} font-extrabold text-[#111315]`}
        >
          {data?.title}
        </h3>
        <p className="text-[12px] md:text-[15px] lg:text-[18px] text-[#525252]">
          {data.shortDescription}
        </p>
        <div
          className={`${col ? "" : "justify-start"}  flex flex-wrap gap-2 mb-10`}
        >
          <CustomButton
            icon={<ArrowRight size={16} />}
            iconPosition="right"
            onClick={() => {
              router.push("/free-qoute");
            }}
          >
            Get a free qoute
          </CustomButton>
          <CustomButton
            variant="outline"
            onClick={() => {
              router.push("/pricing-calculator");
            }}
          >
            Calculate approximate price
          </CustomButton>
        </div>
      </div>
      <div
        className={
          col
            ? "relative w-full h-[400px] md:h-[600px] max-h-[600px] rounded-2xl"
            : "max-w-[600px] w-full h-[400px] relative rounded-2xl overflow-hidden"
        }
      >
        <Image
          src={data.image}
          alt={data.alt || data.image}
          fill
          sizes="(max-w-600px) 100vw, 600px"
          className="object-cover"
        />
      </div>
    </div>
  );
}
