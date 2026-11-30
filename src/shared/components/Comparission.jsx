"use client";

import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from "react-compare-slider";

export default function Comparison() {
  return (
    <div className="relative mx-auto w-full max-w-[590px] rounded-2xl bg-white p-3 shadow-sm">
      {/* Labels */}
      <div className="absolute left-3 top-3 z-20 rounded bg-green-600 px-3 py-1.5 text-sm font-semibold text-white">
        Your Design
      </div>

      <div className="absolute right-3 top-3 z-20 rounded bg-green-600 px-3 py-1.5 text-sm font-semibold text-white">
        Your Patch
      </div>

      <ReactCompareSlider
        className="p-10"
        itemOne={
          <ReactCompareSliderImage
            src="/images/before.png"
            alt="Your Design"
          />
        }
        itemTwo={
          <ReactCompareSliderImage
            src="/images/after.png"
            alt="Your Patch"
          />
        }
      />
    </div>
  );
}
