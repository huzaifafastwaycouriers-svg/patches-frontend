export default function RealWorldIntegrationCard({ data, optionNumber }) {
  return (
    <div className="flex flex-col items-start rounded-2xl border border-gray-100 bg-slate-50/60 p-6 shadow-xs transition duration-200 hover:shadow-sm">
      {/* Badge / Number */}
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-black text-xs font-semibold text-white">
        {`0${optionNumber}`}
      </span>

      {/* Title */}
      <h3 className="mt-2 text-[14px] md:text-base font-bold tracking-tight text-gray-900">
        {data.title}
      </h3>

      {/* Description */}
      <p className="mt-2 text-xs leading-relaxed text-gray-500">
        {data.shortDescription || data.description}
      </p>
    </div>
  );
}
