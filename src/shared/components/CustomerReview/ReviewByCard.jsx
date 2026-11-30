"use client";

import { useState } from "react";

const reviews = [
  {
    name: "Denise L.",
    date: "09/20/26",
    title: "Our patches turned out better",
    comment:
      "Our patches turned out better than expected! The quality was superb and the detail was amazing!",
    verified: true,
  },
  {
    name: "Michael R.",
    date: "09/18/26",
    title: "Excellent quality",
    comment:
      "The patches look fantastic and the stitching is very clean. We are extremely happy with how they turned out.",
    verified: true,
  },
  {
    name: "Sarah M.",
    date: "09/16/26",
    title: "Exactly what we wanted",
    comment:
      "The colors came out perfectly and the patch quality is even better than the sample we had in mind.",
    verified: true,
  },
  {
    name: "James T.",
    date: "09/14/26",
    title: "Great attention to detail",
    comment:
      "Really impressed with the level of detail. Everything from the design to the final stitching was excellent.",
    verified: true,
  },
  {
    name: "Amanda K.",
    date: "09/12/26",
    title: "Highly recommend",
    comment:
      "Amazing service and beautiful patches. The quality is great and they arrived exactly as expected.",
    verified: true,
  },
  {
    name: "Chris B.",
    date: "09/10/26",
    title: "Perfect for our team",
    comment:
      "We ordered patches for our team and everyone loved them. They look professional and feel very durable.",
    verified: true,
  },
  {
    name: "Jessica W.",
    date: "09/08/26",
    title: "Beautiful embroidery",
    comment:
      "The embroidery is super clean and the colors are vibrant. Very happy with the final result.",
    verified: true,
  },
  {
    name: "Robert H.",
    date: "09/06/26",
    title: "Fast and professional",
    comment:
      "The whole process was simple and professional. The finished patches look exactly like our artwork.",
    verified: true,
  },
  {
    name: "Emily S.",
    date: "09/04/26",
    title: "Amazing patches",
    comment:
      "These patches exceeded our expectations. The stitching is strong and the design looks incredible.",
    verified: true,
  },
  {
    name: "Daniel P.",
    date: "09/02/26",
    title: "Great value",
    comment:
      "The quality for the price is excellent. We will definitely be ordering more patches in the future.",
    verified: true,
  },
  {
    name: "Laura J.",
    date: "08/30/26",
    title: "Very happy with our order",
    comment:
      "Everything came out beautifully. The patches look great on our jackets and bags.",
    verified: true,
  },
  {
    name: "Kevin D.",
    date: "08/28/26",
    title: "Better than expected",
    comment:
      "I was honestly surprised by the quality. The small details in our logo came out really well.",
    verified: true,
  },
  {
    name: "Rachel N.",
    date: "08/25/26",
    title: "Fantastic work",
    comment:
      "Fantastic work from start to finish. The patches are high quality and exactly what we needed.",
    verified: true,
  },
  {
    name: "Brian C.",
    date: "08/22/26",
    title: "Will order again",
    comment:
      "Great quality, clean stitching, and the patches look amazing. We will definitely come back for another order.",
    verified: true,
  },
  {
    name: "Olivia F.",
    date: "08/20/26",
    title: "Absolutely love them",
    comment:
      "We absolutely love our patches! The colors, stitching, and overall finish are excellent.",
    verified: true,
  },
];

export default function ReviewByCard() {
  const [visibleReviews, setVisibleReviews] = useState(5);

  const showMore = () => {
    setVisibleReviews((prev) => Math.min(prev + 5, reviews.length));
  };

  const showLess = () => {
    setVisibleReviews(5);
  };

  return (
    <div className="w-full">
      {/* Reviews */}
      {reviews.slice(0, visibleReviews).map((review, index) => (
        <div
          key={index}
          className="w-full border-b border-gray-200 py-6"
        >
          <div className="flex items-start gap-4">
            {/* User Avatar */}
            <div className="relative shrink-0">
              <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#dce1ee]">
                <div className="flex flex-col items-center">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#9da8c0]" />
                  <div className="mt-0.5 h-3.5 w-5 rounded-t-full bg-[#9da8c0]" />
                </div>
              </div>

              {/* Verified Badge */}
              {review.verified && (
                <div className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-black">
                  <span className="text-[9px] leading-none text-white">✓</span>
                </div>
              )}
            </div>

            {/* Name + Verified */}
            <div className="w-[130px] shrink-0">
              <p className="text-[14px] leading-5 text-black">{review.name}</p>

              {review.verified && (
                <p className="text-[12px] leading-4 text-black">
                  Verified Buyer
                </p>
              )}
            </div>

            {/* Review Content */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                {/* Stars */}
                <div className="flex gap-[1px]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className="text-[21px] leading-none text-[#fdbb05]"
                    >
                      ★
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="text-[16px] font-semibold text-black">
                  {review.title}
                </h3>
              </div>

              {/* Comment */}
              <p className="mt-3 max-w-[560px] text-[15px] leading-[20px] text-black">
                {review.comment}
              </p>
            </div>

            {/* Date */}
            <div className="shrink-0">
              <span className="text-[14px] text-black">{review.date}</span>
            </div>
          </div>
        </div>
      ))}

      {/* Show More / Show Less */}
      <div className="flex justify-center pt-8">
        {visibleReviews < reviews.length ? (
          <button
            onClick={showMore}
            className="rounded-md border border-black px-8 py-3 text-sm font-semibold text-black transition hover:bg-black hover:text-white"
          >
            Show More
          </button>
        ) : (
          <button
            onClick={showLess}
            className="rounded-md border border-black px-8 py-3 text-sm font-semibold text-black transition hover:bg-black hover:text-white"
          >
            Show Less
          </button>
        )}
      </div>
    </div>
  );
}
