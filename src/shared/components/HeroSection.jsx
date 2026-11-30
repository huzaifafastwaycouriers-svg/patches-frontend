import { Sparkles } from "lucide-react";
import { MdOutlineWorkspacePremium } from "react-icons/md";
import { TbTruckDelivery } from "react-icons/tb";
import { MdMoneyOffCsred } from "react-icons/md";
import Image from "next/image";

export default function Hero() {
  const GlowBox = ({ title, icon: Icon }) => {
    return (
      <div className="mt-8 ">
        <div className="flex items-center justify-center">
          <div className="" />

          <div className="flex items-center gap-3">
            <div className="flex items-center leading-none gap-2 uppercase">
              {Icon && <Icon className="w-3 h-3 md:h-4 md:w-4 text-white" />}
              <span className="text-[10px] md:text-[12px] font-semibold text-white">
                {title}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-r from-black to-[#474646] px-6 lg:px-8 py-12">
      <div className="mx-auto max-w-[1440px] rounded-3xl bg-gradient-to-r  px-12 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
          {/* Left */}
          <div>
            <span className="rounded-full border border-white px-4 py-1 text-[8px] md:text-base text-white">
              10 piece minimum with free shipping
            </span>

            <h1 className="mt-3 text-lg md:text-4xl font-bold text-white">
              PREMIUM CUSTOM PATCHES
            </h1>

            <div className="max-w-[750px]">
              <p className="mt-2 text-base md:text-lg text-[#9C9B9A]">
                Create high-quality custom patches for your brand, team, or
                event.
              </p>

              <p className="mt-1 text-sm md:text-base text-[#7D7E7E]">
                Create embroidered, woven, PVC, chenille and leather patches
                with industry-leading craftsmanship, premium materials and fast
                production.
              </p>
            </div>

            <div className="sm:mt-6 flex flex-col justify-start items-start sm:gap-6 sm:flex-row">
              {[
                { title: "Premium Quality", icon: MdOutlineWorkspacePremium },
                { title: "Fast Delivery", icon: TbTruckDelivery },
                { title: "Free Artwork", icon: MdMoneyOffCsred },
              ].map((item, i) => (
                <GlowBox
                  key={i}
                  title={item.title}
                  icon={item.icon}
                />
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="flex justify-center">
            <Image
              src="/images/heroImage.png"
              alt="hero section"
              width={600}
              height={700}
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
