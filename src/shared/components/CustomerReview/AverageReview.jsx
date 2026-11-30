const ratingData = [
  { stars: 5, count: 39 },
  { stars: 4, count: 4 },
  { stars: 3, count: 0 },
  { stars: 2, count: 2 },
  { stars: 1, count: 1 },
];

const totalReviews = 46;
const averageRating = 4.7;

export default function AverageReview() {
  return (
    <section className="w-full py-10">
      <div className="mx-auto max-w-[650px] px-4">
        {/* Heading */}
        <h2 className="mb-16 text-center text-[18px] font-semibold text-black">
          Customer Reviews
        </h2>

        <div className="flex items-center justify-center gap-8">
          {/* Overall Rating */}
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2">
              <span className="text-[42px] font-light leading-none text-black">
                {averageRating}
              </span>

              <div className="flex items-center gap-[2px]">
                {[1, 2, 3, 4].map((star) => (
                  <span
                    key={star}
                    className="text-[22px] leading-none text-[#fdbb05]"
                  >
                    ★
                  </span>
                ))}

                {/* Half star */}
                <span className="relative text-[22px] leading-none text-gray-200">
                  ★
                  <span
                    className="absolute left-0 top-0 overflow-hidden text-[#fdbb05]"
                    style={{ width: "50%" }}
                  >
                    ★
                  </span>
                </span>
              </div>
            </div>

            <p className="mt-1 text-[13px] text-black">
              Based on {totalReviews} reviews
            </p>
          </div>

          {/* Divider */}
          <div className="h-[110px] w-px bg-gray-300" />

          {/* Rating Breakdown */}
          <div className="flex flex-col gap-[6px]">
            {ratingData.map((item) => {
              const percentage =
                totalReviews > 0 ? (item.count / totalReviews) * 100 : 0;

              return (
                <div
                  key={item.stars}
                  className="flex items-center gap-2 text-[13px]"
                >
                  {/* Number */}
                  <span className="w-3 text-right text-black">
                    {item.stars}
                  </span>

                  {/* Star */}
                  <span className="text-[16px] leading-none text-[#fdbb05]">
                    ★
                  </span>

                  {/* Progress bar */}
                  <div className="h-[5px] w-[126px] overflow-hidden rounded-full bg-gray-200">
                    <div
                      className="h-full rounded-full bg-black"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  {/* Count */}
                  <span className="ml-2 w-4 text-black">{item.count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
