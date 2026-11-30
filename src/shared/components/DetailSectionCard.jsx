export default function DetailSectionCard({ data, isApplication = false }) {
  return (
    <div className="max-w-[280px] max-w-md rounded-2xl border border-[#222a36] bg-[#12161f] p-7 shadow-xl">
      {/* Header with Red Dot and Title */}
      {isApplication && (
        <div className="text-[#EF4444] text-[12px]">01 // {data.tagline}</div>
      )}
      <div className="flex items-center gap-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#f43f5e] shadow-[0_0_8px_rgba(244,63,94,0.6)]" />
        <h3 className="text-lg md:text-xl font-bold tracking-tight text-white">
          {data.title}
        </h3>
      </div>

      {/* Description Text */}
      <p className="mt-2 text-[12px] md:text-[15px] leading-relaxed text-[#94a3b8]">
        {data.shortDescription || data.description}
      </p>
      {isApplication && (
        <div className="mt-8 border-t border-gray-100 pt-4 text-[#9CA3AF] text-base">
          {data.feature}
        </div>
      )}
    </div>
  );
}
