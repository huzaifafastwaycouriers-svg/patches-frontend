import Image from "next/image";
import React from "react";

export default function TypeCard({ data }) {
  return (
    <div>
      <div className="w-full h-[250px] relative">
        <Image
          src={data.image}
          alt={data.title}
          fill
          className="rounded-t-xl "
        />
      </div>
      <div className="w-full rounded-b-2xl bg-[#13161c] border border-white/5 p-6 shadow-2xl transition hover:border-white/10">
        {/* Title with Dot */}
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
          <h3 className=" text-lg md:text-xl font-bold tracking-tight text-white">
            {data.title}
          </h3>
        </div>

        {/* Subtitle */}
        <p className="mt-2 md:mt-4 text-xs font-bold uppercase tracking-wider text-amber-500">
          {data.subtitle}
        </p>

        {/* Description */}
        <p className="mt-2 md:mt-3  text-[12px] md:text-sm leading-relaxed text-zinc-400">
          {data.description}
        </p>

        {/* Subtle Divider */}
        <div className="my-5 h-px w-full bg-zinc-800/80" />

        {/* Bullet Points */}
        <ul className="space-y-2 text-xs text-zinc-400">
          {data.points.map((bullet, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2"
            >
              <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
              <span className="leading-relaxed">{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
