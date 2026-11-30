import React from "react";
import TextImageBtn from "../../../shared/components/TextImageBtn";
import { APPLICATION_PAGE_DATA } from "../../../data/application-page-data";
import TagHeadPara from "../../../shared/components/TagHeadPara";
import BackingOptionCard from "../../../shared/components/BackingOptionCard";
import DetailSectionCard from "../../../shared/components/DetailSectionCard";
import SpecCardsGrid from "../../../shared/components/SpecsCard";
import PricingCard from "../../../shared/components/PricingCard";
import RightPatchCard from "../../../shared/components/RightPatchCard";
import FooterHero from "../../../shared/components/FooterHero";
import IconTitleDesc from "../../../shared/components/IconTitleDesc";

export default function page() {
  const data = APPLICATION_PAGE_DATA;
  return (
    <div>
      {/* herosection */}
      <div className="max-w-[1440px] mx-auto px-10 mt-10">
        <TextImageBtn
          data={data.heroSection}
          col
        />
      </div>
      {/* Application section */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={data.applicationSection.title}
          tag={data.applicationSection.tagline}
          para={data.applicationSection.shortDescription}
        />
        <div className="grid grid-cols-1  md:grid-cols-3 gap-3">
          {data.applicationSection.application.map((item, index) => {
            return (
              <DetailSectionCard
                key={index}
                data={item}
                isApplication
              />
            );
          })}
        </div>
      </div>

      {/* versatile use case  */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={data.useCase.title}
          tag={data.useCase.tagline}
          para={data.useCase.shortDescription}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {data.useCase.list.map((item, index) => {
            return (
              <SpecCardsGrid
                key={index}
                data={item}
              />
            );
          })}
        </div>
      </div>

      {/* pricing tiers */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={data.pricing.title}
          tag={data.pricing.tagline}
          para={data.pricing.shortDescription}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {data.pricing.list.map((item, index) => {
            return (
              <PricingCard
                key={index}
                data={item}
              />
            );
          })}
        </div>
      </div>

      {/* choose right patch */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={data.chooseRightPatch.title}
          tag={data.chooseRightPatch.tagline}
          para={data.chooseRightPatch.shortDescription}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {data.chooseRightPatch.list.map((item, index) => {
            return (
              <RightPatchCard
                key={index}
                data={item}
              />
            );
          })}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={data.customisation.title}
          tag={data.customisation.tagline}
          para={data.customisation.shortDescription}
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {data.customisation.list.map((item, index) => {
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

      {/* application gallery */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={"Application Gallery"}
          tag={"REAL-WORLD DEPLOYMENTS"}
          para={
            "See real-world custom patch applications across apparel, headwear, tactical gear, and branded uniforms."
          }
          onLeft={true}
        />
      </div>

      {/* generic footer */}
      <div className="bg-[#11151B] mt-20">
        <div className="max-w-[1440px] mx-auto px-10 py-20">
          <FooterHero data={data.footerHero} />
        </div>
      </div>
    </div>
  );
}
