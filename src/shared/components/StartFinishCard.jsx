const StartFinishCard = ({ id, title, description, footer, icon: Icon }) => {
  return (
    <div className="group w-full rounded-xl border border-[#E5E7EB]  p-4 transition-all duration-300">
      {/* Top */}
      <div className="flex items-start justify-between">
        {/* Number */}
        <span className="text-[20px] lg:text-[30px] font-extrabold leading-none italic tracking-wide text-[#DC2626] ">
          {String(id).padStart(2, "0")}
        </span>

        {/* Icon */}
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#FEE2E2] bg-[#FEE2E2]">
          <Icon className="text-[20px] text-[#ff4149]" />
        </div>
      </div>

      {/* Content */}
      <div className="mt-3">
        <h3 className="text-[15px] lg:text-[18px] font-bold text-[#111827]">
          {title}
        </h3>

        <p className="mt-2 min-h-[36px] text-[12px] lg:text-[14px] leading-[1.6] text-[#4B5563]">
          {description}
        </p>
      </div>

      {/* Divider */}
      <div className="my-3 border-t border-[#F3F4F6]" />

      {/* Footer */}
      <div className="flex items-center gap-1.5">
        <span className="text-[9px] text-[#DC2626]">✓</span>

        <span className="text-[11px] leading-tight text-[#6B7280]">
          {footer}
        </span>
      </div>
    </div>
  );
};

export default StartFinishCard;
