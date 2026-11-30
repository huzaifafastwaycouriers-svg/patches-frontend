"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaEye } from "react-icons/fa";

export default function page() {
  const router = useRouter();

  const pages = [
    // category subcategories and faqs ka kaam ninja patches se related tha
    // {
    //   name: "Category",
    //   slug: "category",
    // },
    // {
    //   name: "FAQ",
    //   slug: "faq",
    // },
    {
      name: "Patch Type",
      slug: "patch-type",
    },
    {
      name: "Coverage",
      slug: "coverage",
    },

    {
      name: "Backing Type",
      slug: "backing",
    },
    {
      name: "Border Type",
      slug: "border",
    },
    {
      name: "Contact Us",
      slug: "contact-us",
    },

    {
      name: "Blog",
      slug: "blog",
    },
    {
      name: "Pages",
      slug: "pages",
    },
    // temporary hidden
    {
      name: "Pricing Chart",
      slug: "pricing-chart",
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold font-raleway">
        Content Management System
      </h2>

      <div className="flex flex-col gap-4 mt-4 ">
        {pages.map((page) => (
          <div
            key={page.slug}
            className="flex ps-[10%] pr-[30%] justify-between items-center border-2 border-gray-300 rounded-md py-4"
          >
            <div>{page.name}</div>
            <div
              onClick={() => router.push(`/dashboard/cms/${page.slug}`)}
              className="cursor-pointer"
            >
              <FaEye />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
