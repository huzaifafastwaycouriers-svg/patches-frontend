"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/src/lib/api";
import BackingOptionCard from "../../../../shared/components/BackingOptionCard";
import DetailSectionCard from "../../../../shared/components/DetailSectionCard";
import FAQComponent from "../../../../shared/components/FAQComponent";
import FooterHero from "../../../../shared/components/FooterHero";
import OptionCard from "../../../../shared/components/OptionCard";
import ProcessCard from "../../../../shared/components/ProcessCard";
import RealWorldIntegrationCard from "../../../../shared/components/RealWorldIntCard";
import TagHeadPara from "../../../../shared/components/TagHeadPara";
import TextImageBtn from "../../../../shared/components/TextImageBtn";
import TypeCard from "../../../../shared/components/TypeCard";
import { LEATHER_PAGE_DATA } from "../../../../data/leather-page-data";

export default function page() {
  const data = LEATHER_PAGE_DATA;
  const [pageData, setPageData] = useState();
  const [galleryImages, setGalleryImages] = useState([]);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const getPageData = async () => {
      try {
        const response = await api.get("/api/v1/cms/leather");
        const formattedData = Object.fromEntries(
          response?.data?.map((item) => [item.sectionType, item.data]) ?? [],
        );
        setPageData(formattedData);
      } catch (error) {
        console.error("Error fetching leather page data:", error);
        toast.error("Unable to load leather page content");
        setLoadError(true);
      }
    };

    const getGalleryImages = async () => {
      try {
        const patchTypesResponse = await api.get("/api/v1/patch-types");
        const patchTypeData =
          patchTypesResponse?.data?.data || patchTypesResponse?.data || [];
        const patchTypes = Array.isArray(patchTypeData) ? patchTypeData : [];
        const leatherPatchType = patchTypes.find((patchType) =>
          `${patchType.slug} ${patchType.title}`.toLowerCase().includes("leather"),
        );

        if (!leatherPatchType?.slug) {
          throw new Error("Leather patch type is unavailable");
        }

        const response = await api.get(
          `/api/v1/admin/galleries?slug=${encodeURIComponent(
            leatherPatchType.slug,
          )}`,
        );
        setGalleryImages(response.data?.data || []);
      } catch (error) {
        console.error("Error fetching leather gallery images:", error);
        toast.error("Unable to load gallery images");
        setGalleryImages([]);
      }
    };

    getPageData();
    getGalleryImages();
  }, []);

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
          {pageData.comparision.items.map((item, index) => (
            <OptionCard
              key={index}
              data={item}
              optionNumber={index + 1}
            />
          ))}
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
          {pageData.whychoose.items.map((item, index) => (
            <BackingOptionCard
              key={index}
              data={item}
              isWhyChooseUs
            />
          ))}
        </div>
      </div>
      {/* detailed design */}
      <div className="bg-black py-20">
        <div className="max-w-[1440px] mx-auto px-10 mt-10">
          <TagHeadPara
            title={pageData.possibilities.title}
            tag={pageData.possibilities.tagline}
            para={pageData.possibilities.shortDescription}
            isDark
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
            {pageData.possibilities.items.map((item, index) => (
              <DetailSectionCard
                key={index}
                data={item}
              />
            ))}
          </div>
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
          {pageData.application.items.map((item, index) => (
            <RealWorldIntegrationCard
              key={index}
              data={item}
              optionNumber={index + 1}
            />
          ))}
        </div>
      </div>
      {/* process */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={pageData.process.title}
          tag={pageData.process.tagline}
          para={pageData.process.shortDescription}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {pageData.process.items.map((item, index) => (
            <ProcessCard
              key={index}
              data={item}
              step={index + 1}
            />
          ))}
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
          {pageData.backing.items.map((item, index) => (
            <BackingOptionCard
              key={index}
              data={item}
            />
          ))}
        </div>
      </div>

      {/* Gallery Section */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={"Custom Patches Work Gallery"}
          tag={"Delivered Orders"}
          para={"A curated showcase of genuine leather patch orders."}
          onLeft
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mt-10">
          {galleryImages.slice(0, 8).map((image) => (
            <div
              className="w-full h-[300px] relative"
              key={image._id || image.id || image.image}
            >
              <Image
                src={image.image}
                alt={image.title || "Leather patch gallery"}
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
        <FAQComponent data={pageData.faqs.items} />
      </div>

      {/* Leather-specific finishes */}
      <div className="max-w-[1440px] mx-auto px-10 mt-20">
        <TagHeadPara
          title={data.useCaseSection.title}
          tag={data.useCaseSection.tagline}
          para={data.useCaseSection.shortDescription}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {data.leatherTypes.map((item) => (
            <TypeCard
              key={item.id}
              data={item}
            />
          ))}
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
