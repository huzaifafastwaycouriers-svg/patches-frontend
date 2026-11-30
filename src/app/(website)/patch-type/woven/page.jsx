"use client";
import TextImageBtn from "../../../../shared/components/TextImageBtn";
import { WOVEN_PAGE_DATA } from "../../../../data/woven-page-data";
import TagHeadPara from "../../../../shared/components/TagHeadPara";
import OptionCard from "../../../../shared/components/OptionCard";
import BackingOptionCard from "../../../../shared/components/BackingOptionCard";
import DetailSectionCard from "../../../../shared/components/DetailSectionCard";
import Image from "next/image";
import RealWorldIntegrationCard from "../../../../shared/components/RealWorldIntCard";
import ProcessCard from "../../../../shared/components/ProcessCard";
import IconTitleDesc from "../../../../shared/components/IconTitleDesc";
import { api } from "@/src/lib/api";

import FAQComponent from "../../../../shared/components/FAQComponent";
import FooterHero from "../../../../shared/components/FooterHero";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function page() {
  const data = WOVEN_PAGE_DATA;
  const [_data, _setData] = useState();
  const [galleryImage, setGalleryImage] = useState([]);

  const [loading, setLoading] = useState(false);

  const getPageData = async () => {
    setLoading(true);
    try {
      const respose = await api.get("api/v1/cms/woven");
      const formatedData = Object.fromEntries(
        respose?.data?.map((item) => [item.sectionType, item.data]),
      );
      _setData(formatedData);
    } catch (err) {
      // toast.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getGalleryImages = async () => {
    // setLoading((prev) => ({ ...prev, fetching: true }));
    setLoading(true);

    try {
      const response = await api.get(
        `/api/v1/admin/galleries?slug=woven-patch-9690`,
      );
      const responseData = response.data?.data;

      setGalleryImage(responseData);
    } catch (error) {
      console.error("Error fetching gallery images:", error);
      toast.error("Unable to load gallery images");
      setGalleryImage([]);
    } finally {
      // setLoading((prev) => ({ ...prev, fetching: false }));
      setLoading(false);
    }
  };
  useEffect(() => {
    getPageData();
    getGalleryImages();
  }, []);
  return !_data ? (
    <div>loading...</div>
  ) : (
    <div className="mt-10">
      {/* herosection */}
      <div className="max-w-[1440px] mx-auto px-10">
        <TextImageBtn data={_data.hero} />
      </div>
      {/* label configuration */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20 mb-20">
        <TagHeadPara
          title={_data.labelconfiguration.title}
          tag={_data.labelconfiguration.tagline}
          para={_data.labelconfiguration.shortDescription}
        />
        <div className="grid grid-cols-1 md:grid-cols-3  gap-6 mt-10">
          {_data.labelconfiguration.items.map((item, index) => {
            return (
              <BackingOptionCard
                key={index}
                data={item}
                isWhyChooseUs
              />
            );
          })}
        </div>
      </div>
      {/* comparison */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={_data.comparision.title}
          tag={_data.comparision.tagline}
          para={_data.comparision.shortDescription}
        />
        <div className="grid md:grid-cols-2 gap-10 mt-10">
          {_data.comparision.items.map((item, index) => {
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
      {/* Why Choose this */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20 mb-20">
        <TagHeadPara
          title={_data.whychoose.title}
          tag={_data.whychoose.tagline}
          para={_data.whychoose.shortDescription}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {_data.whychoose.items.map((item, index) => {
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
            title={_data.possibilities.title}
            tag={_data.possibilities.tagline}
            para={_data.possibilities.shortDescription}
            isDark={true}
          />
          <div className="relative max-w-[1420px] w-full h-[400px] md:h-[510px]">
            <Image
              src={_data.possibilities.image}
              alt="Detail Section"
              fill
              className="object-cover rounded-2xl"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {_data.possibilities.items.map((item, index) => {
              return <DetailSectionCard data={item} />;
            })}
          </div>
        </div>
      </div>
      {/* use case */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={_data.application.title}
          tag={_data.application.tagline}
          para={_data.application.shortDescription}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {_data.application.items.map((item, index) => {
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
          title={_data.process.title}
          tag={_data.process.tagline}
          para={_data.process.shortDescription}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {_data.process.items.map((item, index) => {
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
          title={_data.backing.title}
          tag={_data.backing.tagline}
          para={_data.backing.shortDescription}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {_data.backing.items.map((item, index) => {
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {galleryImage?.map((image, i) => {
            if (i < 8) {
              return (
                <div
                  className="w-full h-[300px] relative"
                  key={image._id}
                >
                  <Image
                    src={image.image}
                    alt={image.title}
                    fill
                    className="object-contain"
                  />
                </div>
              );
            }
          })}
        </div>
      </div>

      {/* faq */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={_data.faqs.title}
          tag={_data.faqs.tagLine}
          para={_data.faqs.shortDescription}
        />
        <div>
          <FAQComponent data={_data.faqs.items} />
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
