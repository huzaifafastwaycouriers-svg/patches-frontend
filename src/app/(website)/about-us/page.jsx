"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import CustomButton from "../../../shared/components/CustomButton";

export default function page() {
  const router = useRouter();
  return (
    <div>
      {" "}
      <section className="bg-black text-white">
        <div className="mx-auto max-w-[1440px] lg:px-6 px-4 py-16">
          <h1 className="text-xl md:text-4xl font-bold md:text-5xl">
            About Go Custom Patches
          </h1>

          <p className="mt-2 md:mt-5 max-w-[1440px] text-sm md:text-lg leading-4 md:leading-8 text-gray-300">
            Custom Patch Manufacturing for Brands, Businesses and Organizations
          </p>
        </div>
      </section>
      <div className="max-w-[1440px] mx-auto px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 my-10 gap-20">
          {[
            { title: "Established", shortDescription: "2016" },
            { title: "Completed Projects", shortDescription: "7,000+" },
            { title: "Major Brands", shortDescription: "Major Brands" },
          ].map((item, i) => {
            return (
              <div
                key={i}
                className="border border-gray-200 p-4 text-center"
              >
                <h3 className="font-semibold text-lg lg:text-2xl">
                  {item.title}
                </h3>
                <p>{item.shortDescription}</p>
              </div>
            );
          })}
        </div>
        {/* main content */}
        <div>
          <div className="text-[#DC2626] text-[12px] font-bold my-3">
            YOUR PATCH, YOUR STORY
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div>
              <section>
                <h3
                  className={`text-left text-lg md:text-2xl lg:text-4xl font-bold text-[#020617]`}
                >
                  YOUR PATCH, YOUR STORY
                </h3>
                <p
                  className={`text-[12px] md:text-[14px] lg:text-base text-left text-[#475569]`}
                >
                  Since 2016, Go Custom Patches has worked on custom patch
                  projects for brands, businesses and organizations. With a
                  workforce of more than 100 people and over 7,000 completed
                  projects, we bring together production capabilities and a
                  range of patch styles to support different customer
                  requirements.
                </p>

                <p
                  className={`text-[12px] md:text-[14px] lg:text-base text-left text-[#475569]`}
                >
                  From embroidered and woven patches to PVC, leather, printed
                  and chenille designs, we help customers explore options based
                  on their artwork, intended application and order
                  specifications.
                </p>
              </section>
              <section>
                <h3
                  className={`text-left text-lg md:text-2xl lg:text-4xl font-bold text-[#020617] mt-5 `}
                >
                  Our Mission
                </h3>
                <p
                  className={`text-[12px] md:text-[14px] lg:text-base text-left text-[#475569] `}
                >
                  To help customers turn their ideas into custom patches through
                  clear communication, suitable product options and a
                  straightforward ordering process.
                </p>
              </section>
              <section>
                <h3
                  className={`text-left text-lg md:text-2xl lg:text-4xl font-bold text-[#020617] mt-5`}
                >
                  Our Vision
                </h3>
                <p
                  className={`text-[12px] md:text-[14px] lg:text-base text-left text-[#475569]`}
                >
                  To build lasting relationships with brands and organizations
                  by making custom patch manufacturing accessible, reliable and
                  responsive to their needs.
                </p>
              </section>
            </div>
            <div className="w-full h-[400px] relative">
              <Image
                src={"/images/about-us/img_1.jpeg"}
                fill
                alt="about-us-img_1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 mt-10 gap-20">
            <div className="w-full h-[400px] relative">
              <Image
                src={"/images/about-us/img_2.jpeg"}
                fill
                alt="about-us-img_2"
              />
            </div>
            <div>
              <div className="text-[#DC2626] text-[12px] font-bold my -3">
                WHY CHOOSE US
              </div>
              <section>
                <h3
                  className={`text-left text-lg md:text-2xl lg:text-4xl font-bold text-[#020617]`}
                >
                  Production Experience You Can Build On
                </h3>
                <p
                  className={`text-[12px] md:text-[14px] lg:text-base text-left text-[#475569]`}
                >
                  Custom patch projects can vary in design, construction,
                  quantity and intended use. Our own production operation and
                  workforce of more than 100 people support the work involved in
                  producing patches for different requirements.
                </p>

                <p
                  className={`text-[12px] md:text-[14px] lg:text-base text-left text-[#475569]`}
                >
                  We have completed more than 7,000 projects and worked with 40
                  major brands. Our experience spans government-to-business
                  (B2G), business-to-business (B2B) and business-to-consumer
                  (B2C) work.
                </p>
              </section>
              <section>
                <h3
                  className={`text-left text-lg md:text-2xl lg:text-4xl font-bold text-[#020617] mt-5`}
                >
                  A Clear Process from Enquiry to Order
                </h3>
                <p
                  className={`text-[12px] md:text-[14px] lg:text-base text-left text-[#475569] `}
                >
                  We start by understanding your artwork and requirements,
                  discussing suitable patch options, and confirming the
                  specifications before an order proceeds.
                </p>
              </section>
            </div>
          </div>
        </div>

        <div className="text-[#DC2626] text-[12px] font-bold mt-10 mb-3">
          GO CUSTOM PATCHES AT A GLANCE
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 my-10 gap-10">
          {[
            { title: "100+", shortDescription: "Workers" },
            { title: "40", shortDescription: "Major Brands" },
            { title: "10+", shortDescription: "Years Since 2016" },
            { title: "7,000+", shortDescription: "Completed Projects" },
          ].map((item, i) => {
            return (
              <div
                key={i}
                className="border border-gray-200 p-4 text-center"
              >
                <h3 className="font-semibold text-lg lg:text-2xl">
                  {item.title}
                </h3>
                <p>{item.shortDescription}</p>
              </div>
            );
          })}
        </div>
      </div>
      <div className="bg-[#11151B] mt-20">
        <div className="max-w-[1440px] mx-auto px-10 py-20">
          <div className="flex flex-col gap-6 max-w-[800px] items-center mx-auto">
            <h3 className="text-xl md:text-3xl lg:text-5xl font-bold md:font-semibold lg:font-extrabold   text-white text-center">
              Have a Custom Patch Project in Mind?
            </h3>
            <p className="text-[12px] md:text-[15px] lg:text-[18px] text-[#E2E8F0] text-center">
              Tell us about your design, quantity and requirements. Contact Go
              Custom Patches to discuss your project and request a quote.
            </p>
            <div className="flex flex-wrap gap-2 justify-center w-full">
              <CustomButton
                variant="outline"
                className="text-white border-white hover:bg-white hover:!text-black"
                onClick={() => {
                  router.push("/contact-us");
                }}
              >
                Contact-us
              </CustomButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
