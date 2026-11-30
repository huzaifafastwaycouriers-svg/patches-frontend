import Image from "next/image";

export default function WhoForCard({ data }) {
  return (
    <div
      style={{ backgroundColor: data?.bgColor }}
      className="flex h-full w-full flex-col overflow-hidden rounded-xl text-white shadow-xl"
    >
      {/* Top Image Section */}
      <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden">
        <Image
          src={data.image}
          alt={data?.title}
          fill
          sizes="(max-width: 768px) 100vw, 280px"
          className="object-cover"
          priority
        />
      </div>

      {/* Content Section */}
      <div className="flex flex-1 flex-col gap-3.5 p-6 pt-5">
        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="h-[2px] w-full rounded-full bg-white/25" />
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold leading-tight tracking-tight text-white">
          {data?.title}
        </h3>

        {/* Description */}
        <p className="text-sm font-normal leading-relaxed text-slate-300">
          {data?.description}
        </p>
      </div>
    </div>
  );
}
