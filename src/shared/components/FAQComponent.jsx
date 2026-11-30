"use client";
import React from "react";
import {
  Accordion,
  AccordionItem,
  AccordionItemButton,
  AccordionItemHeading,
  AccordionItemPanel,
  AccordionItemState,
} from "react-accessible-accordion";
import { GoTriangleDown, GoTriangleUp } from "react-icons/go";
export default function FAQComponent({ data }) {
  return (
    <Accordion
      allowMultipleExpanded
      allowZeroExpanded
      className="border-0 rounded-lg "
    >
      {data.map((item, idx) => (
        <AccordionItem
          key={idx}
          className="border border-[#E5E5E5] bg-white rounded-xl mb-2 px-4"
        >
          <AccordionItemHeading className="cursor-pointer">
            <AccordionItemButton className="py-4 flex justify-between items-center">
              <span className="text-[#111315] font-bold text-[14px] md:text-[18px]">
                {item.q}
              </span>
              <AccordionItemState>
                {({ expanded }) => (
                  <span
                    className="ml-4 text-xl text-gray-600"
                    aria-hidden
                  >
                    {expanded ? <GoTriangleDown /> : <GoTriangleUp />}
                  </span>
                )}
              </AccordionItemState>
            </AccordionItemButton>
          </AccordionItemHeading>
          <AccordionItemPanel className="py-4 text-[#525252] text-[12px] md:text-[14px] font-normal">
            {item.a}
          </AccordionItemPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
