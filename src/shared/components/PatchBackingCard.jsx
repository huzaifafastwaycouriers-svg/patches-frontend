export const PatchBackingCard = ({ data }) => {
  return (
    <div className="w-full h-full flex flex-col overflow-hidden rounded-[24px] border border-white/10 bg-white shadow-xl">
      {/* Image */}
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden">
        <img
          src={data?.image}
          alt={data?.title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col px-8 py-8">
        {/* Category */}
        <div className="mb-6 flex items-center gap-3">
          <span className="h-3 w-3 shrink-0 rounded-full bg-red-600" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-black">
            {data?.tagline || data?.category}
            {/* //tagline is important */}
          </span>
        </div>

        {/* Heading */}
        <h3 className="mb-5 text-base font-extrabold uppercase tracking-wide text-black">
          {data?.title}
        </h3>

        {/* Description */}
        <p className="max-w-[420px] text-[17px] leading-8 text-black">
          {data?.shortDescription || data?.description}
          {/* //short decrtiption is important */}
        </p>

        {/* Divider */}
        {/* <div className="my-7 h-px w-full shrink-0 bg-white/10" />

        <div className="mt-auto flex items-center justify-between gap-3">
          <span className="text-base text-gray-400">Application</span>

          <span className="text-right text-sm font-semibold text-gray-300">
            {data?.feature}
          </span>
        </div> */}
      </div>
    </div>
  );
};
