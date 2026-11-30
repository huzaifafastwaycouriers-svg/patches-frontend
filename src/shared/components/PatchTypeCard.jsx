"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";

export default function PatchSlider({
  items = [],
  onSelect,
  mobileDropdown = false,
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const handleSelect = (index) => {
    setSelectedIndex(index);
    onSelect?.(items[index]);
    emblaApi?.scrollTo(index);
    setDropdownOpen(false);
  };

  useEffect(() => {
    if (!emblaApi) return;

    emblaApi.on("select", () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    });
  }, [emblaApi]);

  return (
    <>
      {/* ================= MOBILE DROPDOWN ================= */}

      {mobileDropdown && (
        <div className="md:hidden relative mb-6">
          <button
            type="button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex w-full items-center justify-between rounded-lg border bg-white px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <Image
                src={items[selectedIndex].image}
                alt={items[selectedIndex].title}
                width={55}
                height={55}
                className="rounded-md object-cover"
              />

              <div className="text-left">
                <h3 className="font-semibold">{items[selectedIndex].title}</h3>

                <p className="text-sm text-gray-500">
                  {items[selectedIndex].price}
                </p>
              </div>
            </div>

            <ChevronDown
              className={`transition ${dropdownOpen ? "rotate-180" : ""}`}
            />
          </button>

          {dropdownOpen && (
            <div className="absolute left-0 top-full mt-2 w-full rounded-lg border bg-white shadow-xl z-50">
              {items.map((item, index) => (
                <button
                  type="button"
                  key={index}
                  onClick={() => handleSelect(index)}
                  className={`flex w-full items-center gap-3 p-3 text-left transition hover:bg-gray-50 ${
                    selectedIndex === index && "bg-orange-50"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={50}
                    height={50}
                    className="rounded-md"
                  />

                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.price}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================= SLIDER ================= */}

      <div
        className={`${mobileDropdown ? "hidden md:block" : "block"} relative`}
      >
        <div
          className="overflow-hidden"
          ref={emblaRef}
        >
          <div className="flex gap-5">
            {items.map((item, index) => (
              <div
                key={index}
                className="min-w-[230px] sm:min-w-[240px] md:min-w-[220px] lg:min-w-[240px] flex-shrink-0"
              >
                <button
                  type="button"
                  onClick={() => handleSelect(index)}
                  className={`group w-full overflow-hidden rounded bg-white transition-all duration-300
                  
                  ${
                    selectedIndex === index
                      ? "border-2 border-orange-500 shadow-md"
                      : "border border-gray-200 hover:border-orange-300"
                  }`}
                >
                  <div className="relative h-44 w-full bg-gray-100">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="space-y-2 p-4 text-center">
                    <h3 className="text-sm font-bold uppercase tracking-wide">
                      {item.title}
                    </h3>

                    <p className="text-sm text-gray-500">{item.price}</p>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Left Arrow */}

        <button
          type="button"
          onClick={scrollPrev}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 flex h-11 w-11 items-center justify-center rounded-full border bg-white shadow hover:bg-orange-500 hover:text-white transition"
        >
          <ChevronLeft size={22} />
        </button>

        {/* Right Arrow */}

        <button
          type="button"
          onClick={scrollNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 flex h-11 w-11 items-center justify-center rounded-full border bg-white shadow hover:bg-orange-500 hover:text-white transition"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </>
  );
}
