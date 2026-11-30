"use client";
import {
  Accordion,
  AccordionItem,
  AccordionItemButton,
  AccordionItemHeading,
  AccordionItemPanel,
  AccordionItemState,
} from "react-accessible-accordion";
import parse from "html-react-parser";

export default function CustomAccordian({ data }) {
  return (
    <Accordion
      allowMultipleExpanded
      allowZeroExpanded
      className="border-0 rounded-lg"
    >
      {data?.map((item, idx) => (
        <AccordionItem key={idx}>
          <AccordionItemHeading className="cursor-pointer">
            <AccordionItemButton className="py-4  flex justify-between items-center">
              <span className=" text-[#111] font-semibold text-base">
                {parse(item.q)}
              </span>
              <AccordionItemState>
                {({ expanded }) => (
                  <span
                    className="ml-4 text-xl text-gray-600"
                    aria-hidden
                  >
                    {expanded ? "−" : "+"}
                  </span>
                )}
              </AccordionItemState>
            </AccordionItemButton>
          </AccordionItemHeading>
          <AccordionItemPanel className="py-4 text-[#444] border-b-[#444] text-[15px] font-normal">
            {parse(item.a)}
          </AccordionItemPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
