"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, CloudUpload, Play } from "lucide-react";
import SingleImageUploader from "./SingleImageUploader";

export default function ProductCard({
  title,
  shortDesc,
  images = [],
  artwork,
  onArtworkChange,
}) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, []);

  const handleArtworkChange = (file) => {
    onArtworkChange?.(file);
  };

  return (
    // <div>hello</div>
    <article className="w-full max-w-[1320px] bg-white text-[#111827]">
      <div className="grid gap-8 lg:grid-cols-[minmax(360px,1fr)_minmax(440px,1.45fr)]">
        <section className="min-w-0">
          <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-[#f0eff4]">
            {images[activeImage] ? (
              <img
                src={images[activeImage]}
                alt={"Product preview"}
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="text-sm text-zinc-400">Product preview</span>
            )}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    setActiveImage(
                      (activeImage - 1 + images.length) % images.length,
                    )
                  }
                  className="absolute left-4 rounded-full bg-white p-2 shadow-sm transition hover:bg-zinc-100"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() =>
                    setActiveImage((activeImage + 1) % images.length)
                  }
                  className="absolute right-4 rounded-full bg-white p-2 shadow-sm transition hover:bg-zinc-100"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          {images.length > 0 && (
            <div className="mt-3 flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {images.map((image, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`View image ${index + 1}`}
                  onClick={() => setActiveImage(index)}
                  className={`h-[78px] w-[78px] shrink-0 overflow-hidden rounded-md border bg-[#f5f4f7] p-0.5 transition ${activeImage === index ? "border-zinc-400" : "border-transparent hover:border-zinc-300"}`}
                >
                  <img
                    src={image}
                    alt=""
                    className="h-full w-full rounded-[3px] object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="min-w-0">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {title || ""}
          </h1>
          {/* <div className="mt-2 flex flex-wrap items-center gap-3 text-sm font-semibold">
            <span>
              {price
                ? `$${price} each at 100 pieces`
                : "$3.35 each at 100 pieces"}
            </span>
            <span className="h-5 w-px bg-zinc-300" />
            <span
              className="text-amber-500"
              aria-label="5 star rating"
            >
              ★★★★★
            </span>
            <span>{product.reviews || 545} Reviews</span>
          </div> */}
          <p className="mt-4 border-t border-zinc-200 pt-4 text-sm leading-5 text-zinc-700">
            {shortDesc || ""}
          </p>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-y border-zinc-300 py-4 text-sm">
            <strong>10-Piece Minimum</strong>
            <strong className="text-emerald-600">with Free Shipping</strong>
            <span>No Art or Set Up Fees</span>
            <span>Upgrade to 5 Day Rush with 25+ pcs</span>
          </div>

          <div className="mt-5 overflow-hidden rounded-xl border border-emerald-200">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-5 py-4">
              <h2 className="font-bold">Upload Your Artwork</h2>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-xs font-semibold text-emerald-800">
                <CloudUpload size={15} /> Upload
              </span>
            </div>
            <div className="p-5">
              <SingleImageUploader
                value={artwork}
                label=""
                onChange={handleArtworkChange}
              />
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
