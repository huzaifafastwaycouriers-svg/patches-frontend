export default function SpecCardsGrid({ data }) {
  return (
    <div className="border border-gray-300 rounded-xl p-4 bg-slate-50/60">
      {/* Header: Tag + Spec Code */}
      <div className="flex datas-center justify-between">
        <span className="rounded bg-[#1a1e24] px-2.5 py-1 text-[11px] font-semibold tracking-wider text-neutral-300">
          {data.category}
        </span>
        <span className="font-mono text-xs tracking-wider text-[#b83b26]">
          {data.specCode}
        </span>
      </div>

      {/* Title */}
      <h3 className="mt-5 text-xl font-bold tracking-tight text-black">
        {data.title}
      </h3>

      {/* Description */}
      <p className="mt-3 text-sm leading-relaxed text-[#525866]">
        {data.description}
      </p>

      {/* Divider */}
      <div className="my-5 border-t border-[#1e232a]" />

      {/* Key-Value Specs */}
      <dl className="space-y-4 text-xs">
        <div>
          <dt className="font-semibold uppercase tracking-wider text-[#525964]">
            Recommended Sizing:
          </dt>
          <dd className="mt-1 leading-normal text-gray-500">
            {data.specs.recommendedSizing}
          </dd>
        </div>

        <div>
          <dt className="font-semibold uppercase tracking-wider text-[#525964]">
            Backing Channel:
          </dt>
          <dd className="mt-1 leading-normal text-gray-500">
            {data.specs.backingChannel}
          </dd>
        </div>

        <div>
          <dt className="font-semibold uppercase tracking-wider text-[#525964]">
            Optimal Material:
          </dt>
          <dd className="mt-1 leading-normal text-gray-500">
            {data.specs.optimalMaterial}
          </dd>
        </div>
      </dl>
    </div>
  );
}
