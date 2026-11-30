export default function ProcessCard({ data, step }) {
  return (
    <div className="rounded-2xl border border-white/5 bg-[#0f141c] p-6 text-left shadow-lg">
      {/* Step Tag */}
      <span className="font-mono text-xs font-semibold tracking-wider text-rose-500 uppercase">
        {step}
      </span>

      {/* Title */}
      <h3 className="mt-2 text-base md:text-lg font-bold tracking-tight text-white">
        {data.title}
      </h3>

      {/* Description */}
      <p className="mt-2 text-sm leading-relaxed text-slate-400">
        {data.shortDescription || data.description}
      </p>
    </div>
  );
}
