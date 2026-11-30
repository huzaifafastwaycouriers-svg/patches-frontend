import React from "react";
import TextImageBtn from "../../../shared/components/TextImageBtn";
import { HOW_IT_WORKS_DATA } from "../../../data/how-it-works-page-data";
import StartFinishCard from "../../../shared/components/StartFinishCard";
import TagHeadPara from "../../../shared/components/TagHeadPara";
import IconTitleDesc from "../../../shared/components/IconTitleDesc";
import Image from "next/image";
import FooterHero from "../../../shared/components/FooterHero";

export default function page() {
  const data = HOW_IT_WORKS_DATA;
  return (
    <div className="mt-10">
      {/* herosection */}
      <div className="max-w-[1440px] mx-auto px-10">
        <TextImageBtn data={data.heroSection} />
      </div>
      {/* simpe process start to finish */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={data.startFinishSteps.title}
          tag={data.startFinishSteps.tagline}
          para={data.startFinishSteps.shortDescription}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-10">
          {data.startFinishSteps.processSteps.map((item, index) => {
            return (
              <div>
                <StartFinishCard
                  key={item.id ?? index}
                  id={item.id}
                  title={item.title}
                  description={item.description}
                  footer={item.footer}
                  icon={item.icon}
                />
              </div>
            );
          })}
        </div>
      </div>
      {/* what we need from customer */}
      <div className="max-w-[1440px] mx-auto px-10 mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <TagHeadPara
            onLeft
            title={data.fromCustomers.title}
            tag={data.fromCustomers.tagline}
            para={data.fromCustomers.shortDescription}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {data.fromCustomers.list.map((item, index) => {
              return (
                <div>
                  <IconTitleDesc
                    key={index}
                    data={item}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {/* artwork sepcification */}
      <div className="max-w-[1440px] mx-auto px-10 mt-10">
        <TagHeadPara
          title={data.artworkSpecification.title}
          tag={data.artworkSpecification.tagline}
          para={data.artworkSpecification.shortDescription}
        />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mt-10">
          {data.artworkSpecification.specifications.map((item, index) => {
            return (
              <IconTitleDesc
                key={index}
                data={item}
                isCol
              />
            );
          })}
        </div>
      </div>
      {/* everything confirmed before verification */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={data.verification.title}
          tag={data.verification.tagline}
          para={data.verification.shortDescription}
        />
        <div className="bg-[#F9FAFB] border border-[#E5E7EB] p-10">
          <div className="grid grid-col-1 md:grid-cols-3 lg:grid-col-4 gap-10 mt-10 ">
            {data.verification.list.map((item, index) => {
              return (
                <IconTitleDesc
                  key={index}
                  data={item}
                />
              );
            })}
          </div>
          <div className="text-center text-[#6B7280] text-[12px] border-t border-[#E5E7EB] mt-10">
            {data.verification.footerNote}
          </div>
        </div>
      </div>
      {/* final manufacturing stage  */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={data.finalStage.title}
          tag={data.finalStage.tagline}
          para={data.finalStage.shortDescription}
        />
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="w-full h-[350px] relative">
            <Image
              src={data.finalStage.image}
              alt="hero"
              fill
              className="object-cover"
            />
          </div>
          <div className="grid grid-col-1 gap-2">
            {data.finalStage.list.map((item, index) => {
              return (
                <IconTitleDesc
                  key={index}
                  data={item}
                />
              );
            })}
          </div>
        </div>
      </div>
      {/* need help */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={data.needHelp.title}
          tag={data.needHelp.tagline}
          para={data.needHelp.shortDescription}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
          {data.needHelp.data.map((item, index) => {
            return (
              <IconTitleDesc
                key={index}
                data={item}
                isCol
                isBtn
              />
            );
          })}
        </div>
      </div>
      {/* footer */}
      <div className="bg-[#11151B] mt-20">
        <div className="max-w-[1440px] mx-auto px-10 py-20">
          <FooterHero data={data.footerHero} />
        </div>
      </div>
    </div>
  );
}
