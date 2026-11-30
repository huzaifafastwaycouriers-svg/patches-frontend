"use client";
import React from "react";
import CustomButton from "./CustomButton";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function FooterHero({ data }) {
  const router = useRouter();
  return (
    <div className="flex flex-col gap-6 max-w-[800px] items-center mx-auto">
      <h3 className="text-xl md:text-3xl lg:text-5xl font-bold md:font-semibold lg:font-extrabold   text-white text-center">
        {data?.title}
      </h3>
      <p className="text-[12px] md:text-[15px] lg:text-[18px] text-[#E2E8F0] text-center">
        {data?.shortDescription}
      </p>
      <div className="flex flex-wrap gap-2 justify-center w-full">
        <CustomButton
          icon={<ArrowRight size={16} />}
          iconPosition="right"
          className="border-none"
          onClick={() => {
            router.push("/free-qoute");
          }}
        >
          Get a free qoute
        </CustomButton>
        <CustomButton
          variant="outline"
          className="text-white border-white hover:bg-white hover:!text-black"
          onClick={() => {
            router.push("/pricing-calculator");
          }}
        >
          Calculate approximate price
        </CustomButton>
      </div>
    </div>
  );
}
