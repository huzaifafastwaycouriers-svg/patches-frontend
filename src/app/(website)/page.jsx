"use client";
import { api } from "@/src/lib/api";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import "react-accessible-accordion/dist/fancy-example.css";
import { INSTRUCTION_FOR_PRESSING, PATCH_TYPES_DATA } from "../../data/data";
import { HOME_PAGE_DATA } from "../../data/home-page-data";
import DifferenceDetailCard from "../../shared/components/DifferenceDetailCard";
import FAQComponent from "../../shared/components/FAQComponent";
import FooterHero from "../../shared/components/FooterHero";
import IconTitleDesc from "../../shared/components/IconTitleDesc";
import MadeFor from "../../shared/components/MadeFor";
import { PatchBackingCard } from "../../shared/components/PatchBackingCard";
import PatchStyle from "../../shared/components/PatchStyle";
import TagHeadPara from "../../shared/components/TagHeadPara";
import Testimonials from "../../shared/components/Testimonial/Testimonials";
import TextImageBtn from "../../shared/components/TextImageBtn";
import toast from "react-hot-toast";

export default function page() {
  const data = HOME_PAGE_DATA;
  const patchTypesData = PATCH_TYPES_DATA;

  const [_data, _setData] = useState();

  const [galleryImage, setGalleryImage] = useState();

  const [productCat, setProductCat] = useState(null);
  console.log("🚀 ~ page ~ productCat:", productCat);

  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const instructionForPatching = INSTRUCTION_FOR_PRESSING;

  const getPageData = async () => {
    setLoading(true);
    try {
      const respose = await api.get("api/v1/cms/home-page");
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
      const response = await api.get(`/api/v1/admin/galleries`);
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
  const getPatchTypes = async () => {
    setLoading(true);

    try {
      const response = await api.get("/api/v1/patch-types");
      const data = response?.data?.data || response?.data || [];
      const _patch = data.map((item) => {
        return {
          id: item._id,
          title: item.title,
          description: item.description,
          image: item.coverImage,
          url: item?.url,
        };
      });
      setProductCat(_patch);
    } catch (error) {
      console.error("Error fetching patch types:", error);
      toast.error("Error fetching patch types");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPatchTypes();
    getPageData();
    getGalleryImages();
  }, []);

  return !_data ? (
    <div>No page data</div>
  ) : (
    <div>
      {/* hero Section */}
      <div className="max-w-[1440px] mx-auto px-10 mt-10">
        <TextImageBtn data={_data.hero} />
      </div>
      {/* trust bar */}
      <div className="mt-10 border-t border-b border-[#E2E8F0]">
        <div className="max-w-[1440px] mx-auto p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 ">
          {data.trustBar.map((item, i) => {
            return (
              <IconTitleDesc
                key={i}
                data={item}
                isBorder={false}
              />
            );
          })}
        </div>
      </div>
      {/* patch style */}
      <div className="mt-12 max-w-[1440px] mx-auto px-4 lg:px-6">
        <TagHeadPara
          title={_data.catalogue.title}
          tag={_data.catalogue.tagline}
          para={_data.catalogue.shortDescription}
        />
        <div className="grid lg:grid-cols-3 md:grid-col-2 sm:grid-cols-2 grid-cols-1 gap-4">
          {productCat &&
            productCat.map((category) => {
              return (
                <PatchStyle
                  key={category.id}
                  data={category}
                />
              );
            })}
        </div>
      </div>
      {/* build around details */}
      <div className="mt-12 max-w-[1440px] mx-auto px-4 lg:px-6 p-10 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="w-full  h-[400px] md:h-[500px] relative">
          <Image
            src={_data.quality.image}
            alt="hero section image"
            fill
            className="object-cover"
          />
        </div>
        <div className="self-center">
          {" "}
          <TagHeadPara
            onLeft
            title={_data.quality.title}
            tag={_data.quality.tagline}
            para={_data.quality.shortDescription}
          />
          <div className="grid gap-y-4 md:grid-cols-2 grid-cols-1 gap-2">
            {_data.quality.items?.map((difference, i) => {
              return (
                <IconTitleDesc
                  key={i}
                  data={difference}
                  isPlain
                />
              );
            })}
          </div>
        </div>
      </div>
      {/* difference in details */}
      <div
      // className="bg-[#FF7F50]"
      >
        <div className="mt-12 max-w-[1440px] mx-auto px-4 lg:px-6  p-10">
          <TagHeadPara
            // isDark
            title={_data.physicalsample.title}
            // tag={_data.physicalsample.tagline}
            // para={_data.physicalsample.shortDescription}
          />
          <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4">
            {_data.physicalsample.items?.map((difference, i) => {
              return (
                <DifferenceDetailCard
                  key={i}
                  data={difference}
                />
              );
            })}
          </div>
        </div>
      </div>
      {/* patch backing */}
      <div className="mt-12 max-w-[1440px] mx-auto px-4 lg:px-6 p-10">
        <TagHeadPara
          tag={_data.backingtype.tagline}
          title={_data.backingtype.title}
          para={_data.backingtype.shortDescription}
        />
        <div className="max-w-[1440px] mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 mt-8 justify-items-center items-stretch">
          {_data.backingtype.items?.map((item, i) => {
            return (
              <div
                key={i}
                className="w-full h-full"
              >
                <PatchBackingCard data={item} />
              </div>
            );
          })}
        </div>
      </div>
      {/* process to get started */}
      <div className="mt-12 mb-12 max-w-[1440px] mx-auto px-4 lg:px-6">
        <TagHeadPara
          title={_data.process.title}
          tag={_data.process.tagline}
          para={_data.process.shortDescription}
        />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 justify-items-center">
          {_data.process.items?.map((item, i) => {
            return (
              <article
                className="max-w-[300px]"
                key={i}
              >
                {/* Image */}
                <div className="relative aspect-[1.08/1] overflow-hidden rounded-[28px] bg-[#f2eff6]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>

                {/* Content */}
                <div className="px-6 pt-10">
                  <h3 className="text-[17px] font-semibold leading-[1.3] text-black">
                    {item?.title}
                  </h3>

                  <p className="mt-3 text-[14px] leading-[1.45] text-neutral-600">
                    {item?.shortDescription}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      {/* clinet sector */}
      <div className="mt-12 mb-12 max-w-[1440px] mx-auto px-4 lg:px-6">
        <TagHeadPara
          title={_data.madefor.title}
          tag={_data.madefor.tagline}
          para={_data.madefor.shortDescription}
        />
        <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-2">
          {_data.madefor?.items?.map((_data, i) => {
            return (
              <MadeFor
                key={i}
                data={_data}
              />
            );
          })}
        </div>
      </div>
      {/* --------------pressing instructions----------------------------------------------------- */}
      <div className="mt-12 mb-12 max-w-[1440px] mx-auto lg:px-6 px-4">
        <TagHeadPara
          title={"How to patch Instructions"}
          // tag={"Instructions"}
          para={"How to patch on Hats, Garments or peel and Stick"}
        />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 justify-items-center">
          {instructionForPatching.map((instruction, i) => {
            return (
              <div
                key={i}
                className="cursor-pointer"
                onClick={() =>
                  router.push(`/pressing-instruction/${instruction.url}`)
                }
              >
                <div>
                  <Image
                    src={instruction.imgUrl}
                    width={300}
                    height={300}
                    className="border rounded-2xl w-[280] h-[280px] md:w-[300px] md:h-[300px] object-cover"
                    alt={instruction.alt}
                  />
                </div>
                <div className="text-base text-center md:text-xl font-medium mt-4">
                  {instruction.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* gallery */}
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

      {/* review */}
      <div>
        <Testimonials />
      </div>

      {/* ---------------------FAQ------------------------------ */}
      <div className="mt-12 mb-12 max-w-[1440px] mx-auto px-4 lg:px-6">
        <TagHeadPara
          title={_data.faqs.title}
          tag={_data.faqs.tagline}
          para={_data.faqs.shortDescription}
        />
        <div>
          <FAQComponent data={_data.faqs.items.splice(0, 5)} />
        </div>
      </div>

      {/* generic footer */}
      <div className="bg-[#11151B] mt-20">
        <div className="max-w-[1440px] mx-auto px-10 py-20">
          <FooterHero data={data.footerHero} />
        </div>
      </div>

      <div className="relative h-[650px] w-full">
        <Image
          src="/images/global.jfif"
          fill
          alt="Global"
          unoptimized
          className="object-cover"
        />
      </div>

      {/* -------------------------------------------------- */}
      {/* <div className="mt-12 mb-12 max-w-[1440px] mx-auto px-4 lg:px-6">
        <TagHeadPara
          title={data.requirements.title}
          tag={data.requirements.tagline}
          para={data.requirements.shortDescription}
        />
        <div className="grid gap-4 lg:grid-cols-7 md:grid-col-3 grid-cols-1 gap-y-2">
          {data.requirements.list?.map((req, i) => {
            return (
              <RequirementBox
                key={i}
                data={req}
                step={i + 1}
              />
            );
          })}
        </div>
      </div> */}

      {/* <div className="flex justify-center items-center mt-8 mb-8">
        <TabsDisplay categories={tabsData} />
      </div> */}

      {/* <div className="flex flex-wrap gap-4 justify-center items-center">
        {displayCardData?.map((item, i) => {
          return (
            <DisplayCard
              title={item?.title}
              key={i}
              image={item?.img_url}
              username={item?.username}
              isPro={item?.isPro}
              likes={item?.likes}
              views={item?.views}
              url="/"
            />
          );
        })}
      </div> */}
      {/* ------------------- */}
      {/* <div>
        <TagHeadPara
          tag={"hello"}
          title={"Build for team that Demands Best."}
          para={"hello"}
        />
        <div className="mt-12 mb-12 max-w-[1440px] mx-auto px-4 lg:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 justify-items-center">
          {whoForCardData?.map((item, i) => {
            return (
              <div key={i}>
                <WhoForCard data={item} />
              </div>
            );
          })}
        </div>
      </div> */}
      {/* --------------Why choose us----------------------------------------------------- */}
      {/* <div className="mt-12 mb-12 max-w-[1440px] mx-auto lg:px-6 px-4">
        <div className="text-xl md:text-2xl xl:text-4xl font-semibold text-black text-center">
          Reasons to switch on{" "}
          <span className="bg-gradient-to-r from-pink-500 to-fuchsia-500 bg-clip-text text-transparent italic">
            us.
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
          {chooseUsData?.map((item, i) => (
            <ChooseUsCard
              key={item.id || i}
              title={item.title}
              description={item.description}
              icon={item.icon}
            />
          ))}
        </div>
      </div> */}

      {/* <div className="mt-12 mb-12 max-w-[1440px] mx-auto lg:px-6 px-4 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="border border-gray-300 rounded-lg p-6 flex flex-col justify-center">
          {useCaseData?.map((item, i) => (
            <div
              className="mb-6 last:mb-0"
              key={i}
            >
              <TextWithDefintion
                title={item.title}
                para={item.para}
              />
            </div>
          ))}
        </div>

        <div className="border border-gray-300 rounded-lg p-6">
          <Image
            src="/images/useCaseOfPatches.png"
            width={1200}
            height={600}
            alt="use case of custom patches"
            className="w-full h-auto"
          />
        </div>
      </div> */}
    </div>
  );
}
