"use client";
import Image from "next/image";
import BackingOptionCard from "../../../../shared/components/BackingOptionCard";
import DetailSectionCard from "../../../../shared/components/DetailSectionCard";
import OptionCard from "../../../../shared/components/OptionCard";
import ProcessCard from "../../../../shared/components/ProcessCard";
import RealWorldIntegrationCard from "../../../../shared/components/RealWorldIntCard";
import TagHeadPara from "../../../../shared/components/TagHeadPara";
import TextImageBtn from "../../../../shared/components/TextImageBtn";

import { EMBROIDERED_PAGE_DATA } from "../../../../data/embriodered-page-data";
import FAQComponent from "../../../../shared/components/FAQComponent";
import FooterHero from "../../../../shared/components/FooterHero";
import IconTitleDesc from "../../../../shared/components/IconTitleDesc";
import SizeCard from "../../../../shared/components/SizeCard";
import { usePatchTypePage } from "@/src/lib/usePatchTypePage";

export default function page() {
  const data = EMBROIDERED_PAGE_DATA;
  const { pageData, galleryImages, loadError } =
    usePatchTypePage("embroidered");

  if (loadError) {
    return <div className="mt-10 text-center">Unable to load page content.</div>;
  }

  if (!pageData) {
    return <div>loading...</div>;
  }

  return (
    <div className="mt-10">
      {/* herosection */}
      <div className="max-w-[1440px] mx-auto px-10">
        <TextImageBtn data={pageData.hero} />
      </div>

      {/* comparison */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={pageData.comparision.title}
          tag={pageData.comparision.tagline}
          para={pageData.comparision.shortDescription}
        />
        <div className="grid md:grid-cols-2 gap-10 mt-10">
          {pageData.comparision.items.map((item, index) => {
            return (
              <OptionCard
                key={index}
                data={item}
                optionNumber={index + 1}
              />
            );
          })}
        </div>
      </div>
      {/* product education */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20 grid grid-cols-1 lg:grid-cols-2">
        <TagHeadPara
          title={data.productEducation.title}
          tag={data.productEducation.tagline}
          para={data.productEducation.shortDescription}
          onLeft
        />
        <div className="grid  grid-cols-2 md:grid-cols-4">
          {data.productEducation.list.map((item, index) => {
            return (
              <div className="max-w-[160px] p-3 border-[#E5E7EB]  bg-[#F9FAFB]">
                <div
                  key={index}
                  className="w-full relative h-[132px]"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                  />
                </div>
                <div className="font-bold text-[12px] text-center">
                  {item.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Why Choose this */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20 mb-20">
        <TagHeadPara
          title={pageData.whychoose.title}
          tag={pageData.whychoose.tagline}
          para={pageData.whychoose.shortDescription}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {pageData.whychoose.items.map((item, index) => {
            return (
              <BackingOptionCard
                key={index}
                data={item}
                isWhyChooseUs={true}
              />
            );
          })}
        </div>
      </div>
      {/* detailed design */}
      <div className="bg-black py-20">
        <div className="max-w-[1440px] mx-auto px-10 mt-10">
          <TagHeadPara
            title={pageData.possibilities.title}
            tag={pageData.possibilities.tagline}
            para={pageData.possibilities.shortDescription}
            isDark={true}
          />
          <div className="relative max-w-[1420px] w-full h-[400px] md:h-[510px]">
            <Image
              src={pageData.possibilities.image}
              alt="Detail Section"
              fill
              className="object-cover rounded-2xl"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {pageData.possibilities.items.map((item, index) => {
              return <DetailSectionCard key={index} data={item} />;
            })}
          </div>
        </div>
      </div>
      {/* size specification */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={data.sizingSpecification.title}
          tag={data.sizingSpecification.tagline}
          para={data.sizingSpecification.shortDescription}
        />
        <div className="grid  grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-10 mt-10">
          {data.sizingSpecification.specs.map((item, index) => {
            return (
              <IconTitleDesc
                isPlain
                key={index}
                data={item}
              />
            );
          })}
        </div>
        <div className="grid md:grid-cols-3 grid-cols-1  gap-10 mt-10">
          {data.sizingSpecification.sizes.map((item, index) => {
            return (
              <SizeCard
                key={index}
                item={item}
              />
            );
          })}
        </div>
      </div>
      {/* use case */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={pageData.application.title}
          tag={pageData.application.tagline}
          para={pageData.application.shortDescription}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {pageData.application.items.map((item, index) => {
            return (
              <RealWorldIntegrationCard
                key={index}
                data={item}
                optionNumber={index + 1}
              />
            );
          })}
        </div>
      </div>
      {/* process  */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={pageData.process.title}
          tag={pageData.process.tagline}
          para={pageData.process.shortDescription}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {pageData.process.items.map((item, index) => {
            return (
              <ProcessCard
                key={index}
                data={item}
                step={index + 1}
              />
            );
          })}
        </div>
      </div>
      {/* backing option */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={pageData.backing.title}
          tag={pageData.backing.tagline}
          para={pageData.backing.shortDescription}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {pageData.backing.items.map((item, index) => {
            return (
              <BackingOptionCard
                key={index}
                data={item}
              />
            );
          })}
        </div>
      </div>

      {/* Gallery Section */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={"Custom Patches Work Gallery"}
          tag={"Delivered Orders"}
          para={"A curated showcase highlighting genuine Mask"}
          onLeft={true}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mt-10">
          {galleryImages.slice(0, 8).map((image) => (
            <div
              className="w-full h-[300px] relative"
              key={image._id || image.id || image.image}
            >
              <Image
                src={image.image}
                alt={image.title || "Embroidered patch gallery"}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* faq */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={pageData.faqs.title}
          tag={pageData.faqs.tagline}
          para={pageData.faqs.shortDescription}
        />
        <div>
          <FAQComponent data={pageData.faqs.items} />
        </div>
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
